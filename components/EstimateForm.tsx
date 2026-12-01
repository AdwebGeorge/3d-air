"use client";

import { useId, useState } from "react";
import { services, site } from "@/lib/site";

/** Visual only. Nothing is sent anywhere: submitting shows a demo notice. */
export default function EstimateForm({ defaultService, compact = false }: { defaultService?: string; compact?: boolean }) {
  const id = useId();
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-2xl border border-white/12 bg-ink-800/90 p-5 shadow-[0_30px_80px_-40px_rgb(2_110_183/0.9)] sm:p-7"
    >
      <p className="display text-4xl text-white">Get a free estimate</p>
      <p className="mt-2 text-mist">Tell us what's going on and we'll call you back.</p>

      <div className={`mt-5 grid gap-3 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className="block" htmlFor={`${id}-name`}>
          <span className="mb-1.5 block text-sm font-semibold text-paper">Name</span>
          <input id={`${id}-name`} name="name" autoComplete="name" required className="field" />
        </label>
        <label className="block" htmlFor={`${id}-phone`}>
          <span className="mb-1.5 block text-sm font-semibold text-paper">Phone</span>
          <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" required className="field" />
        </label>
        <label className="block" htmlFor={`${id}-zip`}>
          <span className="mb-1.5 block text-sm font-semibold text-paper">ZIP code</span>
          <input id={`${id}-zip`} name="zip" inputMode="numeric" autoComplete="postal-code" placeholder="77578" className="field" />
        </label>
        <label className="block" htmlFor={`${id}-service`}>
          <span className="mb-1.5 block text-sm font-semibold text-paper">What do you need?</span>
          <select id={`${id}-service`} name="service" defaultValue={defaultService ?? services[0].name} className="field">
            {services.map((s) => (
              <option key={s.key}>{s.name}</option>
            ))}
            <option>Commercial or industrial</option>
            <option>Not sure</option>
          </select>
        </label>
        <label className={`block ${compact ? "" : "sm:col-span-2"}`} htmlFor={`${id}-notes`}>
          <span className="mb-1.5 block text-sm font-semibold text-paper">
            What's happening? <span className="font-normal text-mist">(optional)</span>
          </span>
          <textarea id={`${id}-notes`} name="notes" rows={compact ? 2 : 3} className="field" />
        </label>
      </div>

      <button type="submit" className="btn btn-heat mt-5 w-full">
        Request my estimate
      </button>

      <p className="mt-4 text-center text-sm text-mist" role="status" aria-live="polite">
        {sent ? (
          <span className="text-sun">Demo form: nothing was sent. This gets wired up in the real build.</span>
        ) : (
          <>
            Rather talk? Call{" "}
            <a href={site.phoneHref} className="font-semibold text-ember underline underline-offset-4">
              {site.phone}
            </a>
          </>
        )}
      </p>
    </form>
  );
}
