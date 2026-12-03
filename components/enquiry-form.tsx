"use client";

import { type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import type { EnquiryInput } from "@/content/types";
import { site, whatsappHref } from "@/content/site";
import {
  budgetOptions,
  type EnquiryErrors,
  enquiryMessage,
  enquirySteps,
  firstErrorStep,
  guestOptions,
  stepErrors,
  validateEnquiry,
} from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, WhatsApp } from "./icons";

const today = () => new Date().toLocaleDateString("en-CA"); // local YYYY-MM-DD
const read = (form: HTMLFormElement) => Object.fromEntries(new FormData(form)) as unknown as EnquiryInput;
const last = enquirySteps.length - 1;

export const control =
  "mt-2 block w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-lg text-ink transition-colors placeholder:text-stone/60 focus:border-bronze focus:outline-none aria-invalid:border-[#9b2c2c]";
export const select = cn(control, "select-chevron pr-8");

/**
 * The Contact page form: a three-step consultation (About you → Your occasion → Your vision), then a review screen
 * that hands the details to WhatsApp. All fields live in one form (hidden steps keep their values); nothing is stored.
 */
export function EnquiryForm({ services, defaultService }: { services: { slug: string; title: string }[]; defaultService?: string }) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [review, setReview] = useState<EnquiryInput | null>(null);
  // What to focus once the step or errors have rendered: a field name, or the step heading.
  const pendingFocus = useRef<string | null>(null);

  useEffect(() => {
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;
    const el = target === "heading" ? form.current?.querySelector<HTMLElement>("[data-step-heading]") : form.current?.querySelector<HTMLElement>(`[name="${target}"]`);
    el?.focus();
  }, [step, errors]);

  const field = (name: keyof EnquiryInput) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });

  const goTo = (n: number) => {
    pendingFocus.current = "heading";
    setStep(n);
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateEnquiry(read(e.currentTarget), today());
    if (step < last) {
      const here = stepErrors(found, step);
      const first = Object.keys(here)[0];
      if (first) pendingFocus.current = first;
      setErrors(here);
      if (!first) goTo(step + 1);
      return;
    }
    setErrors(found);
    const bad = firstErrorStep(found);
    if (bad >= 0) {
      pendingFocus.current = Object.keys(stepErrors(found, bad))[0];
      setStep(bad);
      return;
    }
    setReview(read(e.currentTarget));
  }

  // Once a field has shown an error, re-check it as the visitor corrects it.
  function onChange(e: FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name as keyof EnquiryInput;
    if (!errors[name]) return;
    const found = validateEnquiry(read(e.currentTarget), today());
    setErrors((prev) => ({ ...prev, [name]: found[name] }));
  }

  const serviceTitle = review ? (services.find((s) => s.slug === review.service)?.title ?? review.service) : "";

  return (
    <>
      <form ref={form} noValidate onSubmit={onSubmit} onChange={onChange} hidden={!!review} className="space-y-12">
        <p className="flex gap-4 border-l-2 border-bronze/60 bg-sand/50 px-5 py-4 text-sm leading-relaxed text-stone">
          <WhatsApp className="mt-0.5 size-4 shrink-0 text-bronze" />
          <span>
            <strong className="font-medium text-ink">How this works for now:</strong> after you review your details, we prepare a
            WhatsApp message for you to send to the Grandlia team. Nothing is submitted or stored on this website.
          </span>
        </p>

        {/* Progress: completed steps can be revisited; later steps unlock as each one is completed. */}
        <nav aria-label="Form progress">
          <ol className="grid grid-cols-3 gap-3">
            {enquirySteps.map((s, i) => (
              <li key={s.title}>
                <button
                  type="button"
                  disabled={i >= step}
                  onClick={() => goTo(i)}
                  aria-current={i === step ? "step" : undefined}
                  className="group w-full text-left disabled:cursor-default"
                >
                  <span className={cn("block h-0.5 transition-colors duration-700", i <= step ? "bg-bronze" : "bg-ink/15")} />
                  <span
                    className={cn(
                      "mt-3 flex items-baseline gap-2 text-[0.625rem] font-medium tracking-[0.2em] uppercase transition-colors",
                      i === step ? "text-ink" : i < step ? "text-bronze group-hover:text-ink" : "text-stone",
                    )}
                  >
                    <span className="font-serif text-sm tracking-normal italic">{String(i + 1).padStart(2, "0")}</span>
                    <span className="max-sm:sr-only">{s.title}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <p data-step-heading tabIndex={-1} aria-live="polite" className="sr-only">
          Step {step + 1} of {enquirySteps.length}: {enquirySteps[step].title}
        </p>

        <Section n="01" title="About you" hidden={step !== 0} intro="So we know who to reply to.">
          <Field id={id} name="name" label="Full name" error={errors.name}>
            <input {...field("name")} type="text" autoComplete="name" required className={control} />
          </Field>
          <Field id={id} name="email" label="Email" error={errors.email}>
            <input {...field("email")} type="email" autoComplete="email" inputMode="email" required className={control} />
          </Field>
          <Field id={id} name="phone" label="Phone number" hint="With country code if outside India" error={errors.phone}>
            <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" required placeholder="+91" className={control} />
          </Field>
        </Section>

        <Section n="02" title="Your occasion" hidden={step !== 1} intro="The essentials of what you are planning.">
          <Field id={id} name="service" label="Event category" error={errors.service}>
            <select {...field("service")} required defaultValue={services.some((s) => s.slug === defaultService) ? defaultService : ""} className={select}>
              <option value="" disabled>
                Select an occasion
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
          </Field>
          <Field id={id} name="location" label="Event location" error={errors.location}>
            <input {...field("location")} type="text" required placeholder="City, country or venue" className={control} />
          </Field>
          <Field id={id} name="date" label="Event date" optional error={errors.date}>
            <input
              {...field("date")}
              type="date"
              ref={(el) => {
                if (el) el.min = today();
              }}
              className={cn(control, "[color-scheme:light]")}
            />
          </Field>
          <Field id={id} name="guests" label="Number of guests" error={errors.guests}>
            <select {...field("guests")} required defaultValue="" className={select}>
              <option value="" disabled>
                Select a range
              </option>
              {guestOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field id={id} name="budget" label="Budget range" error={errors.budget}>
            <select {...field("budget")} required defaultValue="" className={select}>
              <option value="" disabled>
                Select a range
              </option>
              {budgetOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
        </Section>

        <Section n="03" title="Your vision" hidden={step !== 2} intro="Anything that will help us imagine it with you.">
          <Field id={id} name="message" label="Tell us more" optional error={errors.message} className="md:col-span-2">
            <textarea
              {...field("message")}
              rows={6}
              maxLength={2000}
              placeholder="The story behind the occasion, the mood you imagine, traditions to honour, guests to look after…"
              className={cn(control, "resize-y")}
            />
          </Field>
        </Section>

        <div className="flex flex-col-reverse gap-5 border-t border-ink/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <button type="button" onClick={() => goTo(step - 1)} className="btn btn-line-ink rounded-full">
              <ArrowLeft className="size-4" /> Back
            </button>
          ) : (
            <p className="max-w-xs text-sm leading-relaxed text-stone">Your details are used only to prepare your message to Grandlia.</p>
          )}
          <button type="submit" className="btn btn-ink rounded-full">
            {step < last ? (
              <>
                Continue <ArrowRight className="size-4" />
              </>
            ) : (
              <>
                Review Your Details <ArrowRight className="size-4" />
              </>
            )}
          </button>
        </div>
      </form>

      {review && (
        <div className="border border-ink/15 bg-ivory p-8 md:p-12">
          <p className="eyebrow text-bronze">Your message is ready</p>
          <h2 ref={(el) => el?.focus()} tabIndex={-1} className="display mt-5 text-title-md focus:outline-none">
            Thank you, {review.name.trim().split(/\s+/)[0]}.
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-stone">
            Nothing has been sent yet. Tap below to open WhatsApp with your details ready to send; the Grandlia team will reply
            personally. Direct online submission will be added when Grandlia&rsquo;s online system goes live.
          </p>
          <dl className="mt-10 grid gap-x-10 gap-y-5 border-t border-ink/10 pt-8 sm:grid-cols-2">
            {(
              [
                ["Event", serviceTitle],
                ["Location", review.location],
                ["Preferred date", review.date || "Flexible"],
                ["Guests", review.guests],
                ["Budget", review.budget],
                ["Contact", `${review.phone} · ${review.email}`],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <dt className="eyebrow text-bronze">{label}</dt>
                <dd className="mt-1 font-serif text-xl break-words">{value}</dd>
              </div>
            ))}
            {review.message.trim() && (
              <div className="sm:col-span-2">
                <dt className="eyebrow text-bronze">Your vision</dt>
                <dd className="mt-1 leading-relaxed whitespace-pre-line text-stone">{review.message.trim()}</dd>
              </div>
            )}
          </dl>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={whatsappHref(enquiryMessage(review, serviceTitle))} target="_blank" rel="noopener noreferrer" className="btn btn-ink rounded-full">
              <WhatsApp className="size-4" /> Send on WhatsApp
            </a>
            <button type="button" onClick={() => setReview(null)} className="btn btn-line-ink rounded-full">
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
