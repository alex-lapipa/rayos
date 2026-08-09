/**
 * CENTRAL CONFIGURATION
 * ------------------------------------------------------------
 * Every fact that could be wrong lives here, in one place, and
 * nowhere else. Nothing in this object is invented — anything
 * unconfirmed is left as `null` on purpose. Fill this in before
 * sending the link to anyone.
 *
 * Deliberately absent from this file: any grouping of content by
 * subject (no "family", "care", "travel" categories). The objects
 * below are placeholders for MATERIAL TYPE only — a photograph, a
 * cut-paper fragment, a colour plate, a print, a sheet of small
 * frames — never for a theme. What actually goes in each slot is
 * for real photographs supplied later, not for this file to guess.
 */

export type ObjectKind = "photo" | "fragment" | "plate" | "print" | "index";

/** The only three interior accents in circulation, plus the one
 *  bright "signal" reserved for rare, deliberate brightness. Every
 *  object cycles through this set — nothing is grouped by subject. */
export const ACCENT_CYCLE = ["bottle", "denim", "terracotta"] as const;
export type Accent = (typeof ACCENT_CYCLE)[number] | "signal";

export interface CollageObject {
  key: string;
  kind: ObjectKind;
  /** Desktop collage placement — percentages of the archive canvas. */
  x: number;
  y: number;
  w: number;
  rotate: number;
  z: number;
}

export interface ScheduleItem {
  time: string;
  key: "vermouth" | "lunch" | "freestyle" | "programmed";
  /** Share of the day-plan bar this segment occupies (percent, sums to 100). */
  share: number;
}

export const CONFIG = {
  name: "RAYOS",
  legalNameNote: "David “Rayos”", // footer credit line only, not used as copy
  age: 50,
  eventDateISO: "2026-08-12",
  eventDateDisplay: "12.08.2026",

  eclipse: {
    // Fill with confirmed local times for the actual venue before publishing.
    partialStart: null as string | null,
    totalStart: null as string | null,
    maximum: null as string | null,
    totalEnd: null as string | null,
    partialEnd: null as string | null,
    timezoneNote: null as string | null, // e.g. "CEST (UTC+2)"
  },

  venue: {
    name: null as string | null,
    address: null as string | null,
    mapsUrl: null as string | null,
    embedSrc: null as string | null,
  },

  transport: null as string | null,
  accessibility: null as string | null,
  contact: {
    email: null as string | null,
    phone: null as string | null,
  },
  rsvpDeadlineDisplay: null as string | null,

  schedule: [
    { time: "13:00", key: "vermouth", share: 8 },
    { time: "14:33", key: "lunch", share: 22 },
    { time: "16:00–19:00", key: "freestyle", share: 32 },
    { time: "19:00 →", key: "programmed", share: 38 },
  ] as ScheduleItem[],

  /** A loosely assembled set of material placeholders — nonlinear,
   *  ungrouped, no subject implied. Positions are desktop-only
   *  collage coordinates; mobile falls back to a reinterpreted
   *  single-column index regardless of x/y. */
  objects: [
    { key: "obj-01", kind: "photo", x: 3, y: 4, w: 20, rotate: -2, z: 3 },
    { key: "obj-02", kind: "fragment", x: 26, y: 0, w: 12, rotate: 6, z: 4 },
    { key: "obj-03", kind: "plate", x: 42, y: 8, w: 10, rotate: -4, z: 2 },
    { key: "obj-04", kind: "photo", x: 56, y: 2, w: 22, rotate: 3, z: 3 },
    { key: "obj-05", kind: "index", x: 82, y: 6, w: 16, rotate: -3, z: 2 },
    { key: "obj-06", kind: "print", x: 10, y: 38, w: 16, rotate: 4, z: 2 },
    { key: "obj-07", kind: "photo", x: 30, y: 34, w: 20, rotate: -5, z: 3 },
    { key: "obj-08", kind: "fragment", x: 54, y: 40, w: 13, rotate: 5, z: 4 },
    { key: "obj-09", kind: "photo", x: 72, y: 36, w: 22, rotate: -2, z: 2 },
    { key: "obj-10", kind: "plate", x: 4, y: 68, w: 11, rotate: 3, z: 3 },
    { key: "obj-11", kind: "photo", x: 20, y: 66, w: 20, rotate: -3, z: 2 },
    { key: "obj-12", kind: "print", x: 46, y: 70, w: 16, rotate: 4, z: 3 },
    { key: "obj-13", kind: "fragment", x: 68, y: 64, w: 12, rotate: -6, z: 4 },
    { key: "obj-14", kind: "photo", x: 84, y: 68, w: 15, rotate: 2, z: 2 },
  ] as CollageObject[],

  // Drop real image URLs in here later — every slot renders its
  // placeholder automatically until a src is present. Keyed by
  // object key.
  photoSrc: {} as Record<string, string | null>,
};
