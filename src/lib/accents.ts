/**
 * Complete literal Tailwind class strings per accent, keyed up front.
 * Tailwind's JIT scanner only generates a utility class if it appears
 * as a literal token somewhere in source — a template literal like
 * `bg-${accent}/10` never gets picked up. These lookup maps exist so
 * every accent × utility combination is written out in full, once.
 */
import type { Accent } from "@/config";

export const ACCENT_BG_SOLID: Record<Accent, string> = {
  bottle: "bg-bottle",
  denim: "bg-denim",
  terracotta: "bg-terracotta",
  signal: "bg-signal",
};

export const ACCENT_BG_SOFT: Record<Accent, string> = {
  bottle: "bg-bottle/15",
  denim: "bg-denim/15",
  terracotta: "bg-terracotta/15",
  signal: "bg-signal/20",
};

export const ACCENT_TEXT: Record<Accent, string> = {
  bottle: "text-bottle",
  denim: "text-denim",
  terracotta: "text-terracotta",
  signal: "text-signal",
};

export const ACCENT_BORDER: Record<Accent, string> = {
  bottle: "border-bottle",
  denim: "border-denim",
  terracotta: "border-terracotta",
  signal: "border-signal",
};

/** Raw hex values, for the rare cases (canvas, CSS custom properties
 *  feeding a raw gradient) where a Tailwind class can't reach — never
 *  used to set a physical layout property directly. */
export const ACCENT_HEX: Record<Accent, string> = {
  bottle: "#2c4638",
  denim: "#2c3a63",
  terracotta: "#c17b5c",
  signal: "#d7e639",
};
