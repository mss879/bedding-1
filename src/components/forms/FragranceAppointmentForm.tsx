"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { submitInquiry } from "@/lib/actions";
import { site, whatsappLink } from "@/lib/site";
import { FRAGRANCE_EXPERIENCES, type FragranceExperience } from "@/lib/fragrance-experiences";

const BOOK_EVENT = "enivrant:book-experience";

const labelClass = "mb-1.5 block text-[0.82rem] font-medium text-ink";

/**
 * "Request an appointment" under a service: scrolls to the form below and
 * chooses that service in it.
 */
export function BookExperienceLink({
  experience,
  className,
  children,
}: {
  experience: FragranceExperience;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#appointment"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(BOOK_EVENT, { detail: experience }))}
    >
      {children}
    </a>
  );
}

/**
 * An appointment request for one of the fragrance services. Like the trade
 * inquiry, it is saved, then handed to WhatsApp with everything filled in —
 * a sitting is arranged in conversation, not checked out.
 */
export function FragranceAppointmentForm() {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const selectRef = useRef<HTMLSelectElement>(null);

  // Arriving from the menu (/fragrance-experiences#workshops) or from a
  // service's own button chooses that service. The select stays uncontrolled,
  // so this never fights the shopper's own choice afterwards.
  useEffect(() => {
    const choose = (key: string) => {
      if (selectRef.current && key in FRAGRANCE_EXPERIENCES) selectRef.current.value = key;
    };
    choose(window.location.hash.slice(1));
    const onBook = (e: Event) => choose(String((e as CustomEvent).detail));
    window.addEventListener(BOOK_EVENT, onBook);
    return () => window.removeEventListener(BOOK_EVENT, onBook);
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const key = String(form.get("experience") ?? "") as FragranceExperience;
    const experience = FRAGRANCE_EXPERIENCES[key] ?? "A fragrance appointment";
    const name = String(form.get("name") ?? "");
    const phone = String(form.get("phone") ?? "");
    const email = String(form.get("email") ?? "");
    const date = String(form.get("date") ?? "");
    const guests = String(form.get("guests") ?? "");
    const note = String(form.get("message") ?? "");

    const details = [
      `Experience: ${experience}`,
      `Preferred date: ${date || "—"}`,
      ...(key === "workshops" ? [`Guests: ${guests || "—"}`] : []),
    ];
    setError(null);
    startTransition(async () => {
      const result = await submitInquiry({
        type: "contact",
        name,
        email,
        phone,
        message: [...details, "", note].join("\n").trim(),
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      const lines = [
        `Hello ${site.name}! I'd like to book ${experience}.`,
        ``,
        ...details.slice(1),
        ...(note ? [``, note] : []),
        ``,
        `— ${name}`,
      ];
      window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
      setSent(true);
    });
  }

  if (sent) {
    return (
      <div className="card-lift p-8 text-center md:p-10">
        <p className="font-display text-3xl">Request sent — see you on WhatsApp.</p>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
          We&apos;ve opened WhatsApp with your request filled in, and will reply personally to agree
          a date. If it didn&apos;t open, message us directly at {site.phone}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card-lift space-y-5 p-6 md:p-8">
      <div>
        <h2 className="font-display text-2xl">Request an appointment</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
          Tell us which experience and when suits — we&apos;ll confirm the rest with you.
        </p>
      </div>
      <div>
        <label htmlFor="fa-experience" className={labelClass}>
          Experience *
        </label>
        <select
          ref={selectRef}
          id="fa-experience"
          name="experience"
          required
          defaultValue="bespoke"
          className="field"
        >
          {Object.entries(FRAGRANCE_EXPERIENCES).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fa-name" className={labelClass}>
            Your name *
          </label>
          <input id="fa-name" name="name" required autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor="fa-phone" className={labelClass}>
            Phone / WhatsApp *
          </label>
          <input id="fa-phone" name="phone" required type="tel" autoComplete="tel" className="field" />
        </div>
        <div>
          <label htmlFor="fa-email" className={labelClass}>
            Email
          </label>
          <input id="fa-email" name="email" type="email" autoComplete="email" className="field" />
        </div>
        <div>
          <label htmlFor="fa-date" className={labelClass}>
            Preferred date
          </label>
          <input id="fa-date" name="date" placeholder="e.g. a Saturday in December" className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="fa-guests" className={labelClass}>
          Guests <span className="font-normal text-ink-soft">(workshops)</span>
        </label>
        <input id="fa-guests" name="guests" inputMode="numeric" placeholder="e.g. 6" className="field" />
      </div>
      <div>
        <label htmlFor="fa-message" className={labelClass}>
          A little about you, or who it is for *
        </label>
        <textarea
          id="fa-message"
          name="message"
          required
          rows={4}
          placeholder="Scents you love, scents you can't bear, the occasion…"
          className="field"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn btn-solid w-full disabled:opacity-60">
        {pending ? "Sending…" : "Send & continue on WhatsApp"}
      </button>
      <p className="text-xs leading-relaxed text-ink-soft">
        Submitting opens WhatsApp with your request filled in. Nothing is booked or charged until
        we have agreed the details with you.
      </p>
    </form>
  );
}
