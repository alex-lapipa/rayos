/**
 * One slot in the photo wall — a real upload control, not a mockup.
 * Empty, it shows its material-type treatment (a cut fragment, a
 * colour plate, a duotone print, a sheet of small frames, a plain
 * frame) with a small "add" affordance layered on top; tapping
 * anywhere on the tile opens the visitor's own photo picker
 * (camera or gallery — whichever they choose) via a real, keyboard-
 * reachable file input wired through a <label>, not a decorative
 * button. Once a photo is chosen it uploads straight to the shared
 * Supabase bucket, so it shows up for every other visitor too — this
 * is the actual party archive, not a per-device preview.
 */
import { useId, type ChangeEvent } from "react";
import type { ObjectKind, Accent } from "@/config";
import { ACCENT_BG_SOLID, ACCENT_BG_SOFT, ACCENT_BORDER, ACCENT_HEX } from "@/lib/accents";

interface ObjectPlaceholderProps {
  objKey: string;
  kind: ObjectKind;
  accent: Accent;
  kindLabel: string;
  addLabel: string;
  changeLabel: string;
  uploadingLabel: string;
  photoSrc?: string | null;
  aspect?: string;
  uploading?: boolean;
  /** True for tiles that show a permanent contribution someone else
   *  already made — rendered as a plain photo, with no upload control
   *  at all, so nobody can overwrite another guest's addition. */
  readOnly?: boolean;
  onPick?: (file: File) => void;
}

export function ObjectPlaceholder({
  kind,
  accent,
  kindLabel,
  addLabel,
  changeLabel,
  uploadingLabel,
  photoSrc,
  aspect,
  uploading = false,
  readOnly = false,
  onPick,
}: ObjectPlaceholderProps) {
  const inputId = useId();
  const isFragment = kind === "fragment";

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onPick?.(file);
    // reset so picking the same file again still fires a change event
    e.target.value = "";
  }

  function renderEmptyBackground() {
    switch (kind) {
      case "fragment":
        return <div className={`absolute inset-0 ${ACCENT_BG_SOLID[accent]}`} />;
      case "plate":
        return (
          <div
            className={`plate-pattern absolute inset-0 border ${ACCENT_BG_SOFT[accent]} ${ACCENT_BORDER[accent]}`}
          />
        );
      case "print":
        return (
          <div
            className="print-duo absolute inset-0"
            style={{
              ["--print-a" as string]: ACCENT_HEX[accent],
              ["--print-b" as string]: "#151a1f",
            }}
          />
        );
      case "index":
        return (
          <div className={`absolute inset-0 p-2 ${ACCENT_BG_SOFT[accent]}`}>
            <div className="index-grid h-full">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
          </div>
        );
      default:
        return <div className={`absolute inset-0 border border-ink/15 ${ACCENT_BG_SOFT[accent]}`} />;
    }
  }

  // Read-only: a plain photo, no interaction at all.
  if (readOnly) {
    return (
      <div className={`relative ${aspect ?? "aspect-[4/5]"} ${isFragment ? "fragment-shape" : ""}`}>
        {photoSrc ? (
          <img src={photoSrc} alt="" className="h-full w-full object-cover" />
        ) : (
          renderEmptyBackground()
        )}
      </div>
    );
  }

  return (
    <div className={`relative ${aspect ?? "aspect-[4/5]"} ${isFragment ? "fragment-shape" : ""}`}>
      <input
        id={inputId}
        type="file"
        accept="image/*"
        onChange={handleChange}
        disabled={uploading}
        className="upload-slot visually-hidden"
        aria-label={photoSrc ? `${changeLabel} — ${kindLabel}` : `${addLabel} — ${kindLabel}`}
        aria-busy={uploading}
      />
      <label
        htmlFor={inputId}
        className={`upload-slot-label absolute inset-0 block overflow-hidden ${
          uploading ? "cursor-wait" : "cursor-pointer"
        }`}
      >
        {photoSrc ? (
          <img src={photoSrc} alt="" className="h-full w-full object-cover" />
        ) : (
          renderEmptyBackground()
        )}
        {(!photoSrc || uploading) && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="flex flex-col items-center gap-1 bg-paper/90 px-3 py-2 shadow-[0_2px_10px_-2px_rgba(21,26,31,0.35)]">
              {uploading ? (
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-ink/70">
                  {uploadingLabel}
                </span>
              ) : (
                <>
                  <span aria-hidden="true" className="font-display text-2xl leading-none text-ink">
                    +
                  </span>
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-ink/70">
                    {addLabel}
                  </span>
                </>
              )}
            </span>
          </span>
        )}
      </label>
      {!photoSrc && !uploading && (
        <span className="pointer-events-none absolute left-1.5 top-1.5 z-10 bg-ink/75 px-1.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-paper/85">
          {kindLabel}
        </span>
      )}
      {photoSrc && !uploading && (
        <span className="pointer-events-none absolute bottom-1.5 right-1.5 z-10 bg-ink/70 px-1.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-paper/85">
          {changeLabel}
        </span>
      )}
    </div>
  );
}
