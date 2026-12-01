import { useState } from "react";

const clean = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== "" && v != null));

// Holds the *applied* filters + the sort column for a table.
//   applyFilters(values)  -> called by the Filter menu's "Apply filter" button
//   removeFilter(name)    -> the x on a filter chip
//   toggleSort(field)     -> click on a column header: new column = asc, same column = flip
//   params                -> what to send to the API
export default function useTableQuery(emptyFilters, initialSort) {
  const [filters, setFilters] = useState(emptyFilters);
  const [sort, setSort] = useState(initialSort);

  const applyFilters = (values) => setFilters({ ...emptyFilters, ...values });
  const removeFilter = (name) => setFilters((f) => ({ ...f, [name]: "" }));
  const clearFilters = () => setFilters(emptyFilters);
  const toggleSort = (field) =>
    setSort((s) =>
      s.sortBy === field
        ? { sortBy: field, order: s.order === "asc" ? "desc" : "asc" }
        : { sortBy: field, order: "asc" }
    );

  return {
    filters,
    applyFilters,
    removeFilter,
    clearFilters,
    hasFilters: Object.values(filters).some((v) => v !== ""),
    sort,
    toggleSort,
    params: clean({ ...filters, ...sort }),
  };
}