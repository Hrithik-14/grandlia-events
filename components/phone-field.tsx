"use client";

import { type KeyboardEvent, type ToggleEvent, useId, useMemo, useRef, useState } from "react";
import PhoneInput, { type Country, getCountryCallingCode } from "react-phone-number-input/max";
import { cn } from "@/lib/utils";
import { ChevronDown } from "./icons";

type Option = { value?: Country; label: string; divider?: boolean };
type SelectProps = {
  value?: Country;
  options: Option[];
  onChange(value?: Country): void;
  onFocus?(): void;
  onBlur?(): void;
  disabled?: boolean;
  "aria-label"?: string;
};

/** The markets Grandlia is most often asked from, first in the list; every other country follows alphabetically. */
const priority = ["IN", "AE", "SA", "GB", "US", "|", "..."] as const;
/** What visitors type that the English country name does not contain. */
const aliases: Partial<Record<Country, string>> = { AE: "uae emirates dubai", GB: "uk britain england", US: "usa america", SA: "ksa" };
const plain = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Self-hosted flag (public/flags, from country-flag-icons, MIT), loaded only when it scrolls into the list. */
function Flag({ country }: { country: Country }) {
  // eslint-disable-next-line @next/next/no-img-element -- a 24px SVG: next/image has nothing to optimise
  return <img src={`/flags/${country}.svg`} alt="" width={24} height={16} loading="lazy" className="h-4 w-6 shrink-0 object-cover ring-1 ring-ink/10" />;
}

/**
 * Country picker for react-phone-number-input: a button showing the flag and dial code that opens a searchable list
 * (by name, common abbreviation or dial code) in a native popover, which brings Escape, outside-click dismissal and focus
 * return. Arrow keys, Home and End move through the list; Enter or Space chooses; typing returns to the search; Tab closes.
 */
function CountrySelect({ value, options, onChange, onFocus, onBlur, disabled, "aria-label": label = "Country" }: SelectProps) {
  const id = useId();
  const anchor = `--country-${id.replace(/[^\w-]/g, "")}`;
  const pop = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const countries = useMemo(
    () =>
      options.flatMap((o, i) => (o.value && !o.divider ? [{ code: o.value, name: o.label, dial: getCountryCallingCode(o.value), first: !!options[i - 1]?.divider }] : [])),
    [options],
  );
  const q = plain(query.trim()).replace(/^\+/, "");
  const shown = q ? countries.filter((c) => plain(c.name).includes(q) || aliases[c.code]?.includes(q) || c.dial.startsWith(q)) : countries;
  const current = countries.find((c) => c.code === value);

  const items = () => [...(pop.current?.querySelectorAll<HTMLElement>("[role=option]") ?? [])];
  const choose = (code: Country) => {
    pop.current?.hidePopover();
    onChange(code); // the phone field then moves focus to the number
  };

  function onToggle(e: ToggleEvent<HTMLDivElement>) {
    const isOpen = e.newState === "open";
    setOpen(isOpen);
    if (!isOpen) return setQuery("");
    const selected = pop.current?.querySelector<HTMLElement>("[aria-selected=true]");
    selected?.scrollIntoView({ block: "center" });
    // With a mouse or keyboard, type to search at once; on touch screens leave the keyboard closed until search is tapped.
    (matchMedia("(pointer: fine)").matches ? search.current : selected)?.focus();
  }

  function onSearchKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      items()[0]?.focus();
    } else if (e.key === "Enter") {
      e.preventDefault(); // never submit the form from here
      if (shown[0]) choose(shown[0].code);
    }
  }

  function onOptionKey(e: KeyboardEvent<HTMLLIElement>, code: Country) {
    const all = items();
    const i = all.indexOf(e.currentTarget);
    const go = (el?: HTMLElement) => {
      e.preventDefault();
      el?.focus();
    };
    if (e.key === "ArrowDown") go(all[i + 1]);
    else if (e.key === "ArrowUp") go(i === 0 ? search.current! : all[i - 1]);
    else if (e.key === "Home") go(all[0]);
    else if (e.key === "End") go(all.at(-1));
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(code);
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) search.current?.focus();
  }

  return (
    <>
      <button
        type="button"
        popoverTarget={`${id}-list`}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={current ? `${label}: ${current.name}, +${current.dial}` : label}
        onFocus={onFocus}
        onBlur={onBlur}
        style={{ anchorName: anchor }}
        className="flex shrink-0 items-center gap-2.5 border-r border-ink/15 py-3 pr-3.5 text-lg text-ink transition-colors hover:text-bronze"
      >
        {current && <Flag country={current.code} />}
        <span className="tabular-nums">+{current?.dial}</span>
        <ChevronDown className="size-3.5 text-bronze" />
      </button>

      <div
        ref={pop}
        id={`${id}-list`}
        popover="auto"
        onToggle={onToggle}
        // Tab closes the list; focus returns to the button, so Tab lands on the number and Shift+Tab before the field.
        onKeyDown={(e) => e.key === "Tab" && e.currentTarget.hidePopover()}
        style={{ positionAnchor: anchor }}
        className="country-pop border border-ink/10 bg-ivory p-0 text-ink shadow-[0_24px_60px_-20px_rgb(8_8_8/0.45)]"
      >
        {/* type="text", not "search": a search field spends the first Escape on clearing itself instead of closing the list. */}
        <input
          ref={search}
          type="text"
          enterKeyHint="search"
          spellCheck={false}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onSearchKey}
          aria-label="Search countries"
          aria-controls={`${id}-options`}
          placeholder="Search country or dial code"
          autoComplete="off"
          className="w-full shrink-0 border-0 border-b border-ink/10 bg-transparent px-5 py-4 text-base text-ink placeholder:text-stone/70 focus:outline-none"
        />
        <p aria-live="polite" className="sr-only">
          {q ? `${shown.length} ${shown.length === 1 ? "country" : "countries"}` : ""}
        </p>
        <ul id={`${id}-options`} role="listbox" aria-label="Countries" className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-1.5">
          {shown.map((c) => (
            <li
              key={c.code}
              role="option"
              aria-selected={c.code === value}
              tabIndex={-1}
              onClick={() => choose(c.code)}
              onKeyDown={(e) => onOptionKey(e, c.code)}
              className={cn(
                "flex cursor-pointer items-center gap-3.5 px-5 py-2.5 text-[0.9375rem] transition-colors outline-none hover:bg-sand/60 focus:bg-sand focus:shadow-[inset_2px_0_0_var(--color-bronze)] aria-selected:text-bronze",
                !q && c.first && "mt-1.5 border-t border-ink/10 pt-4",
              )}
            >
              <Flag country={c.code} />
              <span className="min-w-0 flex-1 truncate">{c.name}</span>
              <span className="text-stone tabular-nums">+{c.dial}</span>
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p className="px-5 pt-2 pb-5 text-sm text-stone">No country matches &ldquo;{query.trim()}&rdquo;.</p>}
      </div>
    </>
  );
}

/**
 * International phone number: country picker (India first) and a number field that formats as the visitor types and
 * holds no more digits than the country allows. `value` is E.164 ("+919876543210"), or undefined while empty.
 */
export function PhoneField({
  value,
  onChange,
  ...input
}: {
  value?: string;
  onChange(value?: string): void;
  id: string;
  name: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}) {
  return (
    <PhoneInput
      {...input}
      value={value}
      onChange={onChange}
      defaultCountry="IN"
      addInternationalOption={false}
      countryOptionsOrder={[...priority]}
      countrySelectComponent={CountrySelect}
      limitMaxLength
      autoComplete="tel"
      className="mt-2 flex items-stretch border-b border-ink/25 transition-colors focus-within:border-bronze has-[[aria-invalid=true]]:border-[#9b2c2c]"
      numberInputProps={{ className: "min-w-0 flex-1 bg-transparent py-3 pl-4 text-lg text-ink outline-none placeholder:text-stone/60" }}
    />
  );
}
