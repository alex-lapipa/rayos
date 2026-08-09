/**
 * Practical information and RSVP as a pair of architectural signage
 * plates — clean rules and mono labels, the way a building directory
 * reads, not a taped-up flyer or a torn ticket stub.
 */
import { useState, type FormEvent } from "react";
import { CONFIG } from "@/config";
import { useLang } from "@/context/LanguageContext";
import { useInView } from "@/hooks/useInView";
import { supabase } from "@/lib/supabaseClient";

type SubmitStatus = "idle" | "submitting" | "ok" | "error";

export function Registry() {
  const { t } = useLang();
  const { ref, inView } = useInView<HTMLDivElement>();
  const [wantsSlot, setWantsSlot] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    if (!name) return;

    setStatus("submitting");

    const { error } = await supabase.from("rsvps").insert({
      name,
      attendance: String(data.get("attendance") ?? "yes"),
      guests: Number(data.get("guests") ?? 0) || 0,
      dietary: String(data.get("dietary") ?? "").trim() || null,
      contact: String(data.get("contact") ?? "").trim() || null,
      wants_music_slot: wantsSlot,
      music_detail: wantsSlot ? String(data.get("musicDetail") ?? "").trim() || null : null,
    });

    if (error) {
      setStatus("error");
      return;
    }
    form.reset();
    setWantsSlot(false);
    setStatus("ok");
  }

  const infoRows: Array<{ label: string; value: string }> = [
    { label: t.info.venue, value: CONFIG.venue.name ?? t.info.tbd },
    { label: t.info.address, value: CONFIG.venue.address ?? t.info.tbd },
    { label: t.info.transport, value: CONFIG.transport ?? t.info.tbd },
    { label: t.info.accessibility, value: CONFIG.accessibility ?? t.info.tbd },
    { label: t.info.contact, value: CONFIG.contact.email ?? CONFIG.contact.phone ?? t.info.tbd },
    { label: t.info.deadline, value: CONFIG.rsvpDeadlineDisplay ?? t.info.tbd },
  ];

  return (
    <section
      id="registry"
      aria-labelledby="registry-heading"
      className="relative border-t border-ink/10 bg-paper-deep px-[5vw] py-20 sm:py-28"
    >
      <div
        ref={ref}
        className={`reveal grid gap-10 sm:grid-cols-2 sm:gap-0 ${inView ? "is-visible" : ""}`}
      >
        <div className="border border-ink/20 sm:border-r-0">
          <div className="flex items-baseline gap-4 border-b border-ink/20 px-5 py-4">
            <span className="font-mono text-xs tracking-[0.2em] text-ink/45">{t.info.index}</span>
            <h2 id="registry-heading" className="font-display text-2xl sm:text-3xl">
              {t.info.title}
            </h2>
          </div>
          <dl>
            {infoRows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-1 border-b border-ink/10 px-5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <dt className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink/50">
                  {row.label}
                </dt>
                <dd className="break-words font-display text-base sm:text-right">{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="px-5 py-4 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink/40">
            {t.info.mapPlaceholder}
          </p>
        </div>

        <div className="border border-ink/20">
          <div className="flex items-baseline gap-4 border-b border-ink/20 px-5 py-4">
            <span className="font-mono text-xs tracking-[0.2em] text-ink/45">{t.rsvp.index}</span>
            <h2 className="font-display text-2xl sm:text-3xl">{t.rsvp.title}</h2>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5 px-5 py-6">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="rsvp-name"
                className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink/55"
              >
                {t.rsvp.name}
              </label>
              <input
                id="rsvp-name"
                name="name"
                type="text"
                required
                placeholder={t.rsvp.namePlaceholder}
                className="border border-ink/25 bg-transparent px-3 py-2 font-sans text-sm placeholder:text-ink/35 focus-visible:outline-none"
              />
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink/55">
                {t.rsvp.attendance}
              </legend>
              <div className="flex flex-wrap gap-4">
                {(Object.entries(t.rsvp.attendanceOptions) as [string, string][]).map(
                  ([key, label]) => (
                    <label key={key} className="flex items-center gap-2 font-sans text-sm">
                      <input
                        type="radio"
                        name="attendance"
                        value={key}
                        defaultChecked={key === "yes"}
                        className="h-4 w-4 accent-ink"
                      />
                      {label}
                    </label>
                  )
                )}
              </div>
            </fieldset>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="rsvp-guests"
                className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink/55"
              >
                {t.rsvp.guests}
              </label>
              <input
                id="rsvp-guests"
                name="guests"
                type="number"
                min={0}
                defaultValue={0}
                className="w-24 border border-ink/25 bg-transparent px-3 py-2 font-sans text-sm focus-visible:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="rsvp-dietary"
                className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink/55"
              >
                {t.rsvp.dietary}
              </label>
              <input
                id="rsvp-dietary"
                name="dietary"
                type="text"
                placeholder={t.rsvp.dietaryPlaceholder}
                className="border border-ink/25 bg-transparent px-3 py-2 font-sans text-sm placeholder:text-ink/35 focus-visible:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="rsvp-contact"
                className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink/55"
              >
                {t.rsvp.contactLabel}
              </label>
              <input
                id="rsvp-contact"
                name="contact"
                type="text"
                placeholder={t.rsvp.contactPlaceholder}
                className="border border-ink/25 bg-transparent px-3 py-2 font-sans text-sm placeholder:text-ink/35 focus-visible:outline-none"
              />
            </div>

            <label className="flex items-center gap-2 font-sans text-sm">
              <input
                type="checkbox"
                checked={wantsSlot}
                onChange={(e) => setWantsSlot(e.target.checked)}
                className="h-4 w-4 accent-ink"
              />
              {t.rsvp.musicSlot}
            </label>

            {wantsSlot && (
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="rsvp-music-detail"
                  className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink/55"
                >
                  {t.rsvp.musicDetail}
                </label>
                <input
                  id="rsvp-music-detail"
                  name="musicDetail"
                  type="text"
                  placeholder={t.rsvp.musicDetailPlaceholder}
                  className="border border-ink/25 bg-transparent px-3 py-2 font-sans text-sm placeholder:text-ink/35 focus-visible:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-2 self-start border border-ink bg-ink px-6 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-paper transition-colors hover:bg-transparent hover:text-ink disabled:cursor-wait disabled:opacity-60"
            >
              {status === "submitting" ? t.rsvp.submitting : t.rsvp.submit}
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`min-h-[1.25rem] font-mono text-xs uppercase tracking-[0.1em] ${
                status === "error" ? "text-terracotta" : "text-bottle"
              }`}
            >
              {status === "ok" ? t.rsvp.statusOk : status === "error" ? t.rsvp.statusError : ""}
            </p>

            <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-ink/40">
              {t.rsvp.privacyNote}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
