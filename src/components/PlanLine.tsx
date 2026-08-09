/**
 * The recurring reference thread — a single fixed line, the way an
 * architect's reference line runs through a whole drawing set,
 * tying together compositions that otherwise share no template.
 * Vertical on desktop, reinterpreted as a horizontal line near the
 * top on mobile (not simply the same line shrunk) — the CSS in
 * index.css decides which physical axis "--tick-pos" maps to per
 * breakpoint, so this component only ever supplies one number.
 */
const TICKS = ["R.01", "R.02", "R.03", "R.04", "R.05"];
const POSITIONS = ["6%", "26%", "50%", "72%", "90%"];

export function PlanLine() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[150] text-ink"
      style={{ ["--plan-x" as string]: "6%" }}
    >
      <div className="plan-line" />
      {TICKS.map((label, i) => (
        <span
          key={label}
          className="plan-tick"
          style={{ ["--tick-pos" as string]: POSITIONS[i] }}
        />
      ))}
    </div>
  );
}
