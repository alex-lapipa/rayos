/**
 * Not a conventional hero — no card, no centred stack, no CTA
 * button. A monumental typographic composition: the name at
 * dramatic scale, the number as an oversized ghost field behind it,
 * the date and kicker held in small mono type at the extreme edges
 * of the frame so the negative space between them does the work.
 */
import { useLang } from "@/context/LanguageContext";
import { CONFIG } from "@/config";

export function Opening() {
  const { t } = useLang();

  return (
    <section
      aria-label={t.opening.kicker}
      className="relative flex min-h-[100vh] flex-col justify-between overflow-hidden bg-paper px-[5vw] pb-10 pt-24 sm:pt-16"
    >
      <div className="flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink/55 sm:text-xs">
        <span>{t.opening.kicker}</span>
        <span>{CONFIG.eventDateDisplay}</span>
      </div>

      <div className="relative flex flex-1 items-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[-0.05em] top-1/2 -translate-y-1/2 select-none font-display font-light leading-none text-signal/70"
          style={{ fontSize: "clamp(9rem, 46vw, 30rem)" }}
        >
          50
        </span>
        <h1
          className="relative z-10 select-none break-words font-display leading-[0.86] text-ink"
          style={{ fontSize: "clamp(3.2rem, 15vw, 11rem)" }}
        >
          {CONFIG.name}
        </h1>
      </div>

      <div className="flex items-end justify-between gap-6">
        <p className="max-w-[11rem] font-mono text-[0.65rem] leading-snug text-ink/50 sm:max-w-xs">
          {CONFIG.legalNameNote}
        </p>
        <div className="flex flex-col items-end gap-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink/55">
          <span aria-hidden="true" className="h-8 w-px animate-pulse bg-ink/40" />
          <span>{t.opening.scrollCue}</span>
        </div>
      </div>
    </section>
  );
}
