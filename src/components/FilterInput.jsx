export const inputClass =
  "h-10 rounded-[10px] border border-edge bg-white px-3 text-sm text-lime-950 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-lime-400";

export default function FilterInput({ label, ...props }) {
  return <input aria-label={label} placeholder={label} {...props} className={`${inputClass} w-full sm:w-52`} />;
}