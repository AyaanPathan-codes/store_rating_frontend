// A clickable <th>. `sort` is { sortBy, order }; clicking calls onSort(field).
export default function SortHeader({ label, field, sort, onSort }) {
  const active = sort.sortBy === field;
  const ariaSort = active ? (sort.order === "asc" ? "ascending" : "descending") : "none";
  return (
    <th scope="col" aria-sort={ariaSort} className="px-4 py-3 font-semibold">
      <button
        type="button"
        onClick={() => onSort(field)}
        className={`inline-flex items-center gap-1 rounded hover:text-lime-950 ${active ? "text-lime-950" : ""}`}
      >
        {label}
        <span aria-hidden="true" className={active ? "" : "opacity-40"}>
          {active ? (sort.order === "asc" ? "\u2191" : "\u2193") : "\u2195"}
        </span>
      </button>
    </th>
  );
}