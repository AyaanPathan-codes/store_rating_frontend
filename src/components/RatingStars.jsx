// read-only stars. value = rating (or null when nobody has rated yet)
//   decimals: 1 for averages (4.0), 0 for a single user's own whole-number rating (4)
export default function RatingStars({ value, total, decimals = 1, showNumber = true }) {
  if (value == null) return <span className="text-sm text-muted">No ratings yet</span>;
  const filled = Math.round(value);
  const text = value.toFixed(decimals);
  return (
    <span role="img" aria-label={`Rated ${text} out of 5`} className="inline-flex items-center gap-1.5">
      <span aria-hidden="true" className="tracking-tight">
        <span className="text-amber-500">{"\u2605".repeat(filled)}</span>
        <span className="text-stone-300">{"\u2605".repeat(5 - filled)}</span>
      </span>
      {showNumber && <span aria-hidden="true" className="text-sm font-semibold">{text}</span>}
      {total != null && <span aria-hidden="true" className="text-xs text-muted">({total})</span>}
    </span>
  );
}