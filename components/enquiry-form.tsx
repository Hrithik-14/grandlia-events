"use client";

import { type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import type { EnquiryInput } from "@/content/types";
import { site, whatsappHref } from "@/content/site";
import { type EnquiryErrors, enquiryMessage, formatPhone, validateEnquiry } from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { ArrowRight, WhatsApp } from "./icons";
import { PhoneField } from "./phone-field";

export const control =
  "mt-2 block w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-lg text-ink transition-colors placeholder:text-stone/60 focus:border-bronze focus:outline-none aria-invalid:border-[#9b2c2c]";
export const select = cn(control, "select-chevron pr-8");

const order = ["name", "phone", "service", "details"] as const;

/**
 * The Contact page form ("Plan Your Event"): name, an international phone number and the occasion (one of Grandlia's
 * services, or "Other" with a short description), then a review screen that hands the details to WhatsApp. Nothing is
 * stored. `defaultService` preselects the occasion (service pages link here with ?service=).
 */
export function EnquiryForm({ services, defaultService }: { services: { slug: string; title: string }[]; defaultService?: string }) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [phone, setPhone] = useState<string>();
  const [service, setService] = useState(services.some((s) => s.slug === defaultService) ? defaultService! : "");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [review, setReview] = useState<EnquiryInput | null>(null);
  const pendingFocus = useRef<string | null>(null);
  const slugs = services.map((s) => s.slug);

  useEffect(() => {
    const name = pendingFocus.current;
    pendingFocus.current = null;
    if (name) document.getElementById(`${id}-${name}`)?.focus();
  }, [id, errors, review]);

  const read = (): EnquiryInput => {
    const f = new FormData(form.current!);
    return { name: String(f.get("name") ?? ""), phone: phone ?? "", service, details: String(f.get("details") ?? "") };
  };

  const field = (name: keyof EnquiryInput) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });

  // Once a field has shown an error, re-check it as the visitor corrects it.
  const recheck = (name: keyof EnquiryInput, d: EnquiryInput) => {
    if (!errors[name] && !(name === "service" && errors.details)) return;
    const found = validateEnquiry(d, slugs);
    setErrors((prev) => ({ ...prev, [name]: found[name], ...(name === "service" && { details: found.details }) }));
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = read();
    const found = validateEnquiry(d, slugs);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) pendingFocus.current = first;
    else setReview(d);
  }

  const serviceTitle = services.find((s) => s.slug === review?.service)?.title ?? "";

  return (
    <>
      <form
        ref={form}
        noValidate
        onSubmit={onSubmit}
        onChange={(e: FormEvent<HTMLFormElement>) => {
          const name = (e.target as HTMLInputElement).name as keyof EnquiryInput;
          if (name === "name" || name === "details") recheck(name, read());
        }}
        hidden={!!review}
        className="space-y-10"
      >
        <div className="grid gap-10 md:grid-cols-2 md:gap-x-8">
          <Field id={id} name="name" label="Full name" error={errors.name}>
            <input {...field("name")} type="text" autoComplete="name" maxLength={80} required className={control} />
          </Field>
          <Field id={id} name="phone" label="Phone number" hint="Choose your country, then your number" error={errors.phone}>
            <PhoneField
              {...field("phone")}
              value={phone}
              onChange={(v) => {
                setPhone(v);
                recheck("phone", { ...read(), phone: v ?? "" });
              }}
            />
          </Field>
        </div>
        <Field id={id} name="service" label="Event type" error={errors.service}>
          <select
            {...field("service")}
            required
            value={service}
            onChange={(e) => {
              setService(e.target.value);
              recheck("service", { ...read(), service: e.target.value });
            }}
            className={select}
          >
            <option value="" disabled>
              Choose the occasion
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="other">Other</option>
          </select>
        </Field>
        {service === "other" && (
          <Field id={id} name="details" label="Tell us about your event" error={errors.details} className="animate-fade">
            <input {...field("details")} type="text" maxLength={300} required placeholder="For example, a silver jubilee dinner" className={control} />
          </Field>
        )}

        <div className="flex flex-col gap-8 border-t border-ink/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex max-w-md gap-4 border-l-2 border-bronze/60 bg-sand/50 px-5 py-4 text-sm leading-relaxed text-stone">
            <WhatsApp className="mt-0.5 size-4 shrink-0 text-bronze" />
            <span>
              <strong className="font-medium text-ink">Prepared for WhatsApp, never stored.</strong> Next, you review your details and send
              them to the Grandlia team on WhatsApp yourself. Nothing is submitted or stored on this website.
            </span>
          </p>
          <button type="submit" className="btn btn-ink w-full shrink-0 rounded-full sm:w-auto">
            Continue <ArrowRight className="size-4" />
          </button>
        </div>
      </form>

      {review && (
        <div className="animate-fade border border-ink/15 bg-ivory p-8 md:p-12">
          <p className="eyebrow text-bronze">Your message is ready</p>
          <h3 ref={(el) => el?.focus()} tabIndex={-1} className="display mt-5 text-title-md focus:outline-none">
            Thank you, {review.name.trim().split(/\s+/)[0]}.
          </h3>
          <p className="mt-5 max-w-xl leading-relaxed text-stone">
            Nothing has been sent yet. Open WhatsApp to send these details to the Grandlia team; they will reply to you personally. Nothing
            is stored on this website.
          </p>
          <dl className="mt-10 grid gap-x-10 gap-y-5 border-t border-ink/10 pt-8 sm:grid-cols-2">
            {(
              [
                ["Name", review.name.trim()],
                ["Phone", formatPhone(review.phone)],
                ["Event", review.service === "other" ? review.details.trim() : serviceTitle],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className={label === "Event" ? "sm:col-span-2" : undefined}>
                <dt className="eyebrow text-bronze">{label}</dt>
                <dd className="mt-1 font-serif text-xl break-words">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={whatsappHref(enquiryMessage(review, serviceTitle))} target="_blank" rel="noopener noreferrer" className="btn btn-ink rounded-full">
              <WhatsApp className="size-4" /> Send on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                pendingFocus.current = "name";
                setReview(null);
              }}
              className="btn btn-line-ink rounded-full"
            >
              Edit details
            </button>
          </div>
          <p className="mt-8 text-sm text-stone">
            Prefer to talk? Call{" "}
            {site.phones.map((p, i) => (
              <span key={p.href}>
                {i > 0 && " or "}
                <a href={p.href} className="link-line text-ink">
                  {p.display}
                </a>
              </span>
            ))}
            .
          </p>
        </div>
      )}
    </>
  );
}

export function Section({ n, title, intro, hidden, children }: { n: string; title: string; intro: string; hidden: boolean; children: ReactNode }) {
  return (
    <fieldset hidden={hidden} className="grid animate-fade gap-x-10 gap-y-10 md:grid-cols-2">
      <legend className="mb-10 w-full border-b border-ink/10 pb-5">
        <span className="flex items-baseline gap-4">
          <span className="font-sans text-xs tracking-[0.24em] text-bronze">{n}</span>
          <span className="display text-title-sm text-ink">{title}</span>
        </span>
        <span className="mt-2 block pl-9 text-sm text-stone">{intro}</span>
      </legend>
      {children}
    </fieldset>
  );
}

export function Field({
  id,
  name,
  label,
  hint,
  optional,
  error,
  className,
  children,
}: {
  id: string;
  name: string;
  label: string;
  hint?: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={`${id}-${name}`} className="eyebrow text-bronze">
        {label}
        {optional && <span className="ml-2 tracking-normal text-stone normal-case">(optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-${name}-error`} className="mt-2 text-sm text-[#9b2c2c]">
          {error}
        </p>
      ) : (
        hint && <p className="mt-2 text-xs text-stone">{hint}</p>
      )}
    </div>
  );
}
