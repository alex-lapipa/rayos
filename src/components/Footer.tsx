import { CONFIG } from "@/config";
import { useLang } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-ink/15 bg-ink px-[5vw] py-8 text-paper">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-paper/50">
          {CONFIG.name} · {CONFIG.age} · {CONFIG.eventDateDisplay}
        </p>
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-paper/40">
          {t.footer.privacyNote}
        </p>
      </div>
    </footer>
  );
}
