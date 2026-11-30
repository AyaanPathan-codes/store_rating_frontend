// read-only stars. value = average (or null when nobody has rated yet)
export default function RatingStars({ value, total }) {
  if (value == null) return <span className="text-sm text-muted">No ratings yet</span>;
  const filled = Math.round(value);
  return (
    <span role="img" aria-label={`Rated ${value.toFixed(1)} out of 5`} className="inline-flex items-center gap-1.5">
      <span aria-hidden="true" className="tracking-tight">
        <span className="text-amber-500">{"\u2605".repeat(filled)}</span>
        <span className="text-stone-300">{"\u2605".repeat(5 - filled)}</span>
      </span>
      <span aria-hidden="true" className="text-sm font-semibold">{value.toFixed(1)}</span>
      {total != null && <span aria-hidden="true" className="text-xs text-muted">({total})</span>}
    </span>
  );
}