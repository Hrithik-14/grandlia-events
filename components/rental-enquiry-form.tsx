"use client";

import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import type { RentalEnquiryInput } from "@/content/types";
import { site, whatsappHref } from "@/content/site";
import { formatPhone, type RentalEnquiryErrors, rentalEnquiryMessage, rentalEventTypes, validateRentalEnquiry } from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { control, Field, Section, select } from "./enquiry-form";
import { ArrowRight, WhatsApp } from "./icons";
import { PhoneField } from "./phone-field";

const today = () => new Date().toLocaleDateString("en-CA"); // local YYYY-MM-DD
// The phone comes from the international phone field (E.164), not from the formatted text in its input.
const read = (form: HTMLFormElement, phone = "") => ({ ...Object.fromEntries(new FormData(form)), phone }) as unknown as RentalEnquiryInput;

/**
 * Grandlia Rentals request: one form, then a review screen that hands the details to WhatsApp. Nothing is stored.
 * Any link on the page carrying data-rental-category (and optionally data-rental-item) preselects that
 * category and notes the piece before the browser scrolls here; without JavaScript the link still scrolls.
 */
export function RentalEnquiryForm({ categories }: { categories: { slug: string; title: string }[] }) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<RentalEnquiryErrors>({});
  const [phone, setPhone] = useState<string>();
  const [review, setReview] = useState<RentalEnquiryInput | null>(null);
  const pendingFocus = useRef<string | null>(null);
  const slugs = categories.map((c) => c.slug);

  useEffect(() => {
    const name = pendingFocus.current;
    pendingFocus.current = null;
    if (name) form.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  }, [errors]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLElement>("[data-rental-category]");
      const f = form.current;
      if (!link || !f) return;
      const category = f.elements.namedItem("category") as HTMLSelectElement;
      const items = f.elements.namedItem("items") as HTMLTextAreaElement;
      category.value = link.dataset.rentalCategory ?? "";
      const piece = link.dataset.rentalItem;
      if (piece && !items.value.includes(piece)) items.value = items.value.trim() ? `${items.value.trim()}\n${piece}` : piece;
      setReview(null);
      setErrors((prev) => ({ ...prev, category: undefined, ...(piece && { items: undefined }) }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const field = (name: keyof RentalEnquiryInput) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = read(e.currentTarget, phone);
    const found = validateRentalEnquiry(d, today(), slugs);
    pendingFocus.current = Object.keys(found)[0] ?? null;
    setErrors(found);
    if (!pendingFocus.current) setReview(d);
  }

  // Once a field has shown an error, re-check it as the visitor corrects it.
  function onChange(e: FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name as keyof RentalEnquiryInput;
    if (!errors[name] || name === "phone") return; // the phone is re-checked by its own field, below
    const found = validateRentalEnquiry(read(e.currentTarget, phone), today(), slugs);
    setErrors((prev) => ({ ...prev, [name]: found[name] }));
  }

  const categoryTitle = review ? (categories.find((c) => c.slug === review.category)?.title ?? "Not sure yet") : "";

  return (
    <>
      <form ref={form} noValidate onSubmit={onSubmit} onChange={onChange} hidden={!!review} className="space-y-14">
        <p className="flex gap-4 border-l-2 border-bronze/60 bg-sand/50 px-5 py-4 text-sm leading-relaxed text-stone">
          <WhatsApp className="mt-0.5 size-4 shrink-0 text-bronze" />
          <span>
            <strong className="font-medium text-ink">How rental requests work for now:</strong> after you review your details, we
            prepare a WhatsApp message for you to send to Grandlia. Nothing is submitted or stored on this website.
          </span>
        </p>

        <Section n="01" title="Your event" hidden={false} intro="Who you are, and when and where the pieces are needed.">
          <Field id={id} name="name" label="Full name" error={errors.name}>
            <input {...field("name")} type="text" autoComplete="name" required className={control} />
          </Field>
          <Field id={id} name="phone" label="Phone number" hint="Choose your country, then your number" error={errors.phone}>
            <PhoneField
              {...field("phone")}
              value={phone}
              onChange={(v) => {
                setPhone(v);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: validateRentalEnquiry(read(form.current!, v), today(), slugs).phone }));
              }}
            />
          </Field>
          <Field id={id} name="eventType" label="Event type" error={errors.eventType}>
            <select {...field("eventType")} required defaultValue="" className={select}>
              <option value="" disabled>
                Select an occasion
              </option>
              {rentalEventTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
          <Field id={id} name="date" label="Event date" error={errors.date}>
            <input
              {...field("date")}
              type="date"
              required
              ref={(el) => {
                if (el) el.min = today();
              }}
              className={cn(control, "[color-scheme:light]")}
            />
          </Field>
          <Field id={id} name="location" label="Event location" error={errors.location} className="md:col-span-2">
            <input {...field("location")} type="text" required placeholder="Venue, city" className={control} />
          </Field>
        </Section>

        <Section n="02" title="What you need" hidden={false} intro="The collection, the pieces, and anything we should know.">
          <Field id={id} name="category" label="Rental category" error={errors.category} className="md:col-span-2">
            <select {...field("category")} required defaultValue="" className={select}>
              <option value="" disabled>
                Select a category
              </option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
              <option value="unsure">Not sure yet, please advise</option>
            </select>
          </Field>
          <Field id={id} name="items" label="Items or requirements" error={errors.items} className="md:col-span-2">
            <textarea
              {...field("items")}
              rows={4}
              required
              maxLength={1000}
              placeholder="For example: a floral arch stage, a couple sofa and warm string lights for the entrance"
              className={cn(control, "resize-y")}
            />
          </Field>
          <Field id={id} name="message" label="Additional message" optional error={errors.message} className="md:col-span-2">
            <textarea
              {...field("message")}
              rows={3}
              maxLength={2000}
              placeholder="Guest numbers, timings, colours, access to the venue…"
              className={cn(control, "resize-y")}
            />
          </Field>
        </Section>

        <div className="flex flex-col-reverse gap-5 border-t border-ink/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xs text-sm leading-relaxed text-stone">Your details are used only to prepare your message to Grandlia.</p>
          <button type="submit" className="btn btn-ink rounded-full">
            Review Your Request <ArrowRight className="size-4" />
          </button>
        </div>
      </form>

      {review && (
        <div className="border border-ink/15 bg-ivory p-8 md:p-12">
          <p className="eyebrow text-bronze">Your rental request is ready</p>
          <h3 ref={(el) => el?.focus()} tabIndex={-1} className="display mt-5 text-title-md focus:outline-none">
            Thank you, {review.name.trim().split(/\s+/)[0]}.
          </h3>
          <p className="mt-5 max-w-xl leading-relaxed text-stone">
            Nothing has been sent yet. Tap below to open WhatsApp with your details ready to send; the Grandlia team will reply
            personally.
          </p>
          <dl className="mt-10 grid gap-x-10 gap-y-5 border-t border-ink/10 pt-8 sm:grid-cols-2">
            {(
              [
                ["Event", review.eventType],
                ["Date", review.date],
                ["Location", review.location],
                ["Rental category", categoryTitle],
                ["Contact", formatPhone(review.phone)],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <dt className="eyebrow text-bronze">{label}</dt>
                <dd className="mt-1 font-serif text-xl break-words">{value}</dd>
              </div>
            ))}
            <div className="sm:col-span-2">
              <dt className="eyebrow text-bronze">Items or requirements</dt>
              <dd className="mt-1 leading-relaxed whitespace-pre-line text-stone">{review.items.trim()}</dd>
            </div>
            {review.message.trim() && (
              <div className="sm:col-span-2">
                <dt className="eyebrow text-bronze">Additional message</dt>
                <dd className="mt-1 leading-relaxed whitespace-pre-line text-stone">{review.message.trim()}</dd>
              </div>
            )}
          </dl>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={whatsappHref(rentalEnquiryMessage(review, categoryTitle))} target="_blank" rel="noopener noreferrer" className="btn btn-ink rounded-full">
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
