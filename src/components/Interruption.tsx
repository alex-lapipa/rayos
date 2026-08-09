import { useLang } from "@/context/LanguageContext";
import { useInView } from "@/hooks/useInView";
import { Aperture } from "@/components/Aperture";
import { CONFIG } from "@/config";

export function Interruption() {
  const { t } = useLang();
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section
      aria-label={t.interruption.label}
      className="relative border-t border-ink/10 bg-ink px-[5vw] py-16 sm:py-24"
    >
      <div ref={ref} className={`reveal ${inView ? "is-visible" : ""}`}>
        <div className="mb-6 flex items-baseline justify-between font-mono text-[0.65rem] uppercase tracking-[0.14em] text-paper/50 sm:mb-8">
          <span>{t.interruption.label}</span>
          <span>{CONFIG.eventDateDisplay}</span>
        </div>
        <Aperture />
      </div>
    </section>
  );
}
