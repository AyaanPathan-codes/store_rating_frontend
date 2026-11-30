import { useState } from "react";
import useDebounce from "./useDebounce";

const clean = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== "" && v != null));

// Holds the filter inputs + sort column for a table.
//   filters / setFilter  -> what the inputs show right now
//   params               -> what to send to the API (debounced filters + sort)
//   toggleSort(field)    -> click on a column header: new column = asc, same column = flip
export default function useTableQuery(initialFilters, initialSort) {
  const [filters, setFilters] = useState(initialFilters);
  const [sort, setSort] = useState(initialSort);
  const debounced = useDebounce(filters);

  const setFilter = (name, value) => setFilters((f) => ({ ...f, [name]: value }));
  const clearFilters = () => setFilters(initialFilters);
  const toggleSort = (field) =>
    setSort((s) =>
      s.sortBy === field
        ? { sortBy: field, order: s.order === "asc" ? "desc" : "asc" }
        : { sortBy: field, order: "asc" }
    );

  const hasFilters = Object.values(filters).some((v) => v !== "");

  return {
    filters,
    setFilter,
    clearFilters,
    hasFilters,
    sort,
    toggleSort,
    params: clean({ ...debounced, ...sort }),
  };
}