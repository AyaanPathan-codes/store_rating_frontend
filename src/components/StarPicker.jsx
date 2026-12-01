// 1-5 star chooser built on real radio buttons, so arrow keys and screen readers just work
export default function StarPicker({ value, onChange }) {
  return (
    <fieldset>
      <legend className="sr-only">Your rating</legend>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className="cursor-pointer">
            <input type="radio" name="rating" value={n} checked={value === n} onChange={() => onChange(n)} className="peer sr-only" />
            <span
              aria-hidden="true"
              className={`block rounded text-4xl leading-none transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-lime-400 ${
                n <= value ? "text-amber-500" : "text-stone-300 hover:text-amber-300"
              }`}
            >
              {"\u2605"}
            </span>
            <span className="sr-only">
              {n} {n === 1 ? "star" : "stars"}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}