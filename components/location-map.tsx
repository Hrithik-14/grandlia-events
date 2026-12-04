"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin } from "./icons";

/* The few parts of the Maps JavaScript API used here (no @types package needed). */
type LatLng = { lat: number; lng: number };
type Overlay = {
  getPanes(): { overlayMouseTarget: HTMLElement } | null;
  getProjection(): { fromLatLngToDivPixel(at: unknown): { x: number; y: number } | null };
  setMap(map: unknown): void;
};
type MapsApi = {
  importLibrary(name: "maps"): Promise<{ Map: new (el: HTMLElement, options: object) => unknown; OverlayView: new () => Overlay }>;
  importLibrary(name: "core"): Promise<{ LatLng: new (lat: number, lng: number) => unknown }>;
};
declare global {
  interface Window {
    google?: { maps: MapsApi };
    /** Called by Google when the key is rejected (invalid, wrong referrer, API not enabled, billing). */
    gm_authFailure?: () => void;
    __grandliaMapsReady?: () => void;
  }
}

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
// A browser key is "AIza" + 35 characters; anything else is not worth a request.
const usableKey = !!apiKey && /^AIza[\w-]{35}$/.test(apiKey);

let loading: Promise<MapsApi> | undefined;
function loadMaps(key: string) {
  return (loading ??= new Promise<MapsApi>((resolve, reject) => {
    window.__grandliaMapsReady = () => resolve(window.google!.maps);
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&loading=async&callback=__grandliaMapsReady`;
    script.async = true;
    script.onerror = () => {
      loading = undefined;
      script.remove();
      reject(new Error("Google Maps could not be loaded"));
    };
    document.head.append(script);
  }));
}

/* Ink, charcoal and champagne: the map reads as part of the page, with the town names in gold. */
const styles = [
  { elementType: "geometry", stylers: [{ color: "#171614" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8f887c" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#101010" }] },
  { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#3a342b" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#dcc497" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "landscape.natural", elementType: "geometry", stylers: [{ color: "#1b1a17" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#2b2824" }] },
  { featureType: "road.arterial", elementType: "geometry", stylers: [{ color: "#3a352d" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#6b5a3c" }] },
  { featureType: "road.highway", elementType: "labels.text.fill", stylers: [{ color: "#c6a66b" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0e1416" }] },
];

const pin =
  '<svg viewBox="0 0 32 44" width="32" height="44" aria-hidden="true"><path d="M16 1C7.7 1 1 7.6 1 15.8 1 27 16 43 16 43s15-16 15-27.2C31 7.6 24.3 1 16 1Z" fill="#c6a66b" stroke="#080808" stroke-opacity=".35"/><circle cx="16" cy="16" r="5.5" fill="#080808"/></svg>';

/**
 * The business location on a Google map, loaded only as it nears the screen (no Google request before then). Without a
 * usable key, or when Google rejects the key or the script is blocked, the frame shows the place and a Google Maps link instead.
 */
export function LocationMap({ center, label, mapsHref }: { center: LatLng; label: string; mapsHref: string }) {
  const el = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(!usableKey);
  const { lat, lng } = center;

  useEffect(() => {
    const node = el.current;
    if (!usableKey || !node) return;
    let live = true;
    window.gm_authFailure = () => live && setFailed(true);
    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        try {
          const maps = await loadMaps(apiKey!);
          const [{ Map, OverlayView }, { LatLng }] = await Promise.all([maps.importLibrary("maps"), maps.importLibrary("core")]);
          if (!live) return;
          const map = new Map(node, {
            center: { lat, lng },
            zoom: 13,
            styles,
            backgroundColor: "#151515",
            disableDefaultUI: true,
            zoomControl: true,
            fullscreenControl: true,
            clickableIcons: false,
            gestureHandling: "cooperative",
          });
          // A champagne pin drawn as a map overlay (Google's own markers need a cloud Map ID, which would also replace these styles).
          const at = new LatLng(lat, lng);
          class Pin extends OverlayView {
            div = Object.assign(document.createElement("div"), { className: "map-pin", innerHTML: pin });
            onAdd() {
              this.getPanes()?.overlayMouseTarget.append(this.div);
            }
            draw() {
              const p = this.getProjection().fromLatLngToDivPixel(at);
              if (p) Object.assign(this.div.style, { left: `${p.x}px`, top: `${p.y}px` });
            }
            onRemove() {
              this.div.remove();
            }
          }
          new Pin().setMap(map);
        } catch {
          if (live) setFailed(true);
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(node);
    return () => {
      live = false;
      io.disconnect();
    };
  }, [lat, lng]);

  if (failed)
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(70%_70%_at_50%_45%,rgb(198_166_107/0.14),transparent_70%)] p-8 text-center">
        <span className="flex size-14 items-center justify-center rounded-full border border-gold/45 text-gold">
          <MapPin className="size-6" />
        </span>
        <p className="display mt-6 text-title-xs">{label}</p>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist">The map preview is unavailable here. Open the location in Google Maps for the map and directions.</p>
        <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="link-line link-cta mt-6 text-gold">
          Open in Google Maps <ArrowUpRight className="size-4" />
        </a>
      </div>
    );

  return <div ref={el} role="region" aria-label={`Map: ${label}`} className="absolute inset-0" />;
}
