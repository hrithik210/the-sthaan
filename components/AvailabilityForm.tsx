"use client";

import { useState } from "react";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function AvailabilityForm() {
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState("2");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!checkin || !checkout) {
      setError("Please pick both dates.");
      return;
    }
    // ISO date strings (YYYY-MM-DD) sort correctly as strings, no Date() parsing needed.
    if (checkout <= checkin) {
      setError("Check-out must be after check-in.");
      return;
    }
    const guestCount = Number(guests);
    if (!guestCount || guestCount < 1) {
      setError("Add at least one guest.");
      return;
    }

    setError(null);
    const message = `Hi! I'd like to check availability at The Sthaan from ${checkin} to ${checkout} for ${guests} guest(s).`;
    const url = `https://wa.me/919459662435?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const fieldClass =
    "rounded-lg border border-field-border bg-cream-panel px-4 py-2.5 text-ink outline-none focus:border-ochre-strong";

  return (
    <section id="availability" className="mx-auto max-w-2xl px-6 py-16 sm:px-10 md:py-24">
      <h2 className="text-center font-display text-3xl text-ink md:text-4xl">
        Check Availability
      </h2>
      <p className="mt-3 text-center text-muted">
        Pick your dates and we&apos;ll reply on WhatsApp.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="checkin" className="text-sm font-medium text-ink">
              Check-in
            </label>
            <input
              id="checkin"
              type="date"
              required
              min={todayISO()}
              value={checkin}
              onChange={(e) => {
                setCheckin(e.target.value);
                setError(null);
              }}
              className={fieldClass}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="checkout" className="text-sm font-medium text-ink">
              Check-out
            </label>
            <input
              id="checkout"
              type="date"
              required
              min={checkin || todayISO()}
              value={checkout}
              onChange={(e) => {
                setCheckout(e.target.value);
                setError(null);
              }}
              className={fieldClass}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:max-w-[10rem]">
          <label htmlFor="guests" className="text-sm font-medium text-ink">
            Guests
          </label>
          <input
            id="guests"
            type="number"
            min={1}
            step={1}
            required
            value={guests}
            onChange={(e) => {
              setGuests(e.target.value);
              setError(null);
            }}
            className={fieldClass}
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-2 inline-flex items-center justify-center rounded-full bg-ochre px-6 py-3 text-sm font-medium text-ink transition-transform hover:bg-ochre-strong active:scale-[0.98]"
        >
          Check Availability on WhatsApp
        </button>
      </form>
    </section>
  );
}
