/**
 * The schedule as a single proportional bar — each segment's length
 * is its literal share of the day, not a decorative timeline. On
 * desktop the bar runs horizontally (share → width); on mobile it's
 * reinterpreted as a vertical bar (share → height) rather than the
 * same horizontal bar simply squeezed narrower. flex-basis drives
 * both, so switching flex-direction at the breakpoint is the whole
 * mechanism — no separate mobile layout to keep in sync.
 */
import { CONFIG, ACCENT_CYCLE } from "@/config";
import { ACCENT_BG_SOLID } from "@/lib/accents";
import { useLang } from "@/context/LanguageContext";
import { useInView } from "@/hooks/useInView";

const ECLIPSE_KEYS = ["partialStart", "totalStart", "maximum", "totalEnd", "partialEnd"] as const;

export function DayPlan() {
  const { t } = useLang();
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section
      id="dayplan"
      aria-labelledby="dayplan-heading"
      className="relative border-t border-ink/10 bg-ink px-[5vw] py-20 text-paper sm:py-28"
    >
      <div className="mb-10 flex items-baseline gap-4 sm:mb-14">
        <span className="font-mono text-xs tracking-[0.2em] text-paper/45">{t.dayplan.index}</span>
        <h2 id="dayplan-heading" className="font-display text-3xl sm:text-4xl">
          {t.dayplan.title}
        </h2>
      </div>

      <div ref={ref} className={`reveal ${inView ? "is-visible" : ""}`}>
        <div className="flex h-[420px] flex-col gap-[3px] sm:h-[220px] sm:flex-row">
          {CONFIG.schedule.map((item, i) => (
            <div
              key={item.key}
              className={`relative flex flex-col justify-between p-3.5 ${
                ACCENT_BG_SOLID[ACCENT_CYCLE[i % ACCENT_CYCLE.length]]
              }`}
              style={{ flexBasis: `${item.share}%`, flexGrow: 0, flexShrink: 0 }}
            >
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-paper/70">{item.time}</span>
              <span className="break-words font-display text-xl leading-tight sm:text-2xl">
                {t.dayplan.labels[item.key]}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 border border-paper/20 sm:mt-14">
          <p className="border-b border-paper/20 px-4 py-2.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-paper/60">
            {t.dayplan.eclipseTitle}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5">
            {ECLIPSE_KEYS.map((key, i) => (
              <div
                key={key}
                className={`px-4 py-3 ${
                  i > 0 ? "border-t border-paper/15 sm:border-l sm:border-t-0" : ""
                }`}
              >
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-paper/45">
                  {t.dayplan.eclipseFields[key]}
                </p>
                <p className="mt-1 font-display text-lg">{CONFIG.eclipse[key] ?? t.dayplan.tbd}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
