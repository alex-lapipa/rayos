/**
 * The persistent ES/EN control — a small fixed plate/dial in the
 * corner, styled like a signage switch rather than a pill button.
 */
import { useLang } from "@/context/LanguageContext";

export function LangPlate() {
  const { lang, setLang, t } = useLang();

  return (
    <div className="fixed bottom-5 right-5 z-[200] flex border border-ink bg-paper font-mono text-xs uppercase tracking-[0.12em] shadow-[0_6px_16px_-6px_rgba(21,26,31,0.4)] sm:bottom-7 sm:right-7">
      <span className="visually-hidden">{t.langToggle.label}</span>
      {(["es", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`px-3 py-2 transition-colors ${
            lang === code ? "bg-ink text-paper" : "text-ink/60 hover:text-ink"
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
