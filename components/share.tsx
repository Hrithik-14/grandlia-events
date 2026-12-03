"use client";

import { useState } from "react";
import { Mail, WhatsApp } from "./icons";

/** Share a page: plain links to WhatsApp, LinkedIn, X and email, plus copy-link. No third-party scripts. */
export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const item = "inline-flex min-h-11 items-center gap-2 text-[0.6875rem] font-medium tracking-[0.2em] text-stone uppercase transition-colors hover:text-ink";
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
      <span className="eyebrow text-bronze">Share</span>
      <a href={`https://wa.me/?text=${t}%20${u}`} {...external} className={item} aria-label="Share on WhatsApp (opens in a new tab)">
        <WhatsApp className="size-4" /> WhatsApp
      </a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} {...external} className={item} aria-label="Share on LinkedIn (opens in a new tab)">
        LinkedIn
      </a>
      <a href={`https://twitter.com/intent/tweet?text=${t}&url=${u}`} {...external} className={`${item} min-w-6 justify-center`} aria-label="Share on X (opens in a new tab)">
        X
      </a>
      <a href={`mailto:?subject=${t}&body=${u}`} className={item} aria-label="Share by email">
        <Mail className="size-4" /> Email
      </a>
      <button
        type="button"
        className={item}
        onClick={() =>
          navigator.clipboard?.writeText(url).then(
            () => setCopied(true),
            () => setCopied(false),
          )
        }
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
