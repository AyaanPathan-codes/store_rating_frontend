// label + input (or textarea) + error message, wired together for screen readers
export default function Field({ label, name, error, hint, as = "input", className = "", ...props }) {
  const Tag = as;
  const id = `field-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <Tag
        id={id}
        name={name}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        {...props}
        className={`w-full rounded-[10px] border bg-white px-3 text-sm text-lime-950 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-lime-400 ${
          as === "textarea" ? "py-2" : "h-10"
        } ${error ? "border-red-600" : "border-edge"}`}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}