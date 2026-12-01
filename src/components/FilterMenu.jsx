import { useEffect, useId, useRef, useState } from "react";
import Button from "./Button";

const inputClass =
  "h-10 w-full rounded-[10px] border border-edge bg-white px-3 text-sm text-lime-950 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-lime-400";

const FunnelIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 5h18l-7 8v6l-4 2v-8L3 5z" />
  </svg>
);

// fields: [{ name, label, placeholder?, options?: [[value, label], ...] }]
//   no options -> text box, with options -> a row of choice chips
// values: the filters currently applied, e.g. { name: "rahul", role: "" }
export default function FilterMenu({ fields, values, onApply }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(values);
  const [activeName, setActiveName] = useState(fields[0].name);
  const ref = useRef(null);
  const inputId = useId();

  const count = fields.filter((f) => values[f.name]).length;
  const active = fields.find((f) => f.name === activeName);
  const draftValue = (name) => draft[name] ?? "";

  // close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = () => {
    if (!open) setDraft(values); // always start from what is currently applied
    setOpen((o) => !o);
  };

  const setValue = (v) => setDraft((d) => ({ ...d, [active.name]: v }));
  const reset = () => setDraft(Object.fromEntries(fields.map((f) => [f.name, ""])));

  const apply = (e) => {
    e.preventDefault();
    onApply(Object.fromEntries(fields.map((f) => [f.name, draftValue(f.name).trim()])));
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={count > 0 ? `Filter, ${count} applied` : "Filter"}
        className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-edge bg-white px-4 text-sm font-semibold hover:bg-lime-50"
      >
        <FunnelIcon />
        Filter
        {count > 0 && <span className="rounded-full bg-lime-300 px-1.5 text-xs font-bold leading-5">{count}</span>}
      </button>

      {open && (
        <form
          onSubmit={apply}
          role="dialog"
          aria-label="Filter"
          className="absolute right-0 top-12 z-20 w-[min(92vw,380px)] rounded-2xl border border-line bg-white shadow-xl"
        >
          <div className="flex items-center justify-between px-5 pb-3 pt-5">
            <h2 className="text-lg font-semibold">Filter</h2>
            <button type="button" onClick={reset} className="rounded-full border border-edge px-3.5 py-1.5 text-sm font-medium hover:bg-lime-50">
              Reset filters
            </button>
          </div>

          <div className="px-5 pb-5">
            <div className="mb-2 text-sm text-muted">Filter by</div>
            <div role="group" aria-label="Filter by" className="flex gap-1 rounded-full bg-lime-50 p-1">
              {fields.map((f) => (
                <button
                  key={f.name}
                  type="button"
                  aria-pressed={f.name === activeName}
                  onClick={() => setActiveName(f.name)}
                  className={`flex-1 rounded-full px-2 py-1.5 text-sm font-medium ${
                    f.name === activeName ? "bg-white text-lime-950 shadow-sm" : "text-muted hover:text-lime-950"
                  }`}
                >
                  {f.label}
                  {draftValue(f.name) && <span aria-hidden="true" className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-lime-600 align-middle" />}
                </button>
              ))}
            </div>

            <div className="mt-4">
              {active.options ? (
                <div role="radiogroup" aria-label={`Filter by ${active.label.toLowerCase()}`} className="flex flex-wrap gap-2">
                  {[["", "Any"], ...active.options].map(([val, label]) => {
                    const selected = draftValue(active.name) === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setValue(val)}
                        className={`rounded-full border px-3.5 py-1.5 text-sm font-medium ${
                          selected ? "border-lime-950 bg-lime-950 text-white" : "border-edge bg-white hover:bg-lime-50"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <>
                  <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium">
                    Filter by {active.label.toLowerCase()}
                  </label>
                  <input
                    key={active.name}
                    id={inputId}
                    autoFocus
                    value={draftValue(active.name)}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder={active.placeholder || `Type a ${active.label.toLowerCase()}`}
                    className={inputClass}
                  />
                </>
              )}
            </div>
          </div>

          <div className="flex gap-3 border-t border-lime-100 p-4">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Apply filter
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

// the removable chips shown under the header once filters are applied
export function AppliedFilters({ fields, values, onRemove, onClear }) {
  const active = fields.filter((f) => values[f.name]);
  if (active.length === 0) return null;
  const shown = (f) => (f.options ? f.options.find(([v]) => v === values[f.name])?.[1] ?? values[f.name] : values[f.name]);

  return (
    <div role="group" aria-label="Active filters" className="mb-4 flex flex-wrap items-center gap-2">
      {active.map((f) => (
        <span key={f.name} className="inline-flex items-center gap-1.5 rounded-full bg-lime-100 py-1 pl-3 pr-1 text-sm">
          <span className="text-lime-900/70">{f.label}:</span>
          <span className="font-medium">{shown(f)}</span>
          <button
            type="button"
            onClick={() => onRemove(f.name)}
            aria-label={`Remove ${f.label.toLowerCase()} filter`}
            className="flex h-5 w-5 items-center justify-center rounded-full text-base leading-none hover:bg-lime-200"
          >
            &times;
          </button>
        </span>
      ))}
      <button type="button" onClick={onClear} className="text-sm font-medium text-muted underline">
        Clear all
      </button>
    </div>
  );
}