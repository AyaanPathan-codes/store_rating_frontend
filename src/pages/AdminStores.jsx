import Alert from "../components/Alert";
import ButtonLink from "../components/ButtonLink";
import FilterMenu, { AppliedFilters } from "../components/FilterMenu";
import RatingStars from "../components/RatingStars";
import SortHeader from "../components/SortHeader";
import Spinner from "../components/Spinner";
import useApiList from "../hooks/useApiList";
import useFlash from "../hooks/useFlash";
import useTableQuery from "../hooks/useTableQuery";

const NO_FILTERS = { name: "", email: "", address: "" };

const FILTER_FIELDS = [
  { name: "name", label: "Name", placeholder: "e.g. Green Basket" },
  { name: "email", label: "Email", placeholder: "e.g. contact@store.com" },
  { name: "address", label: "Address", placeholder: "e.g. MG Road" },
];

export default function AdminStores() {
  const q = useTableQuery(NO_FILTERS, { sortBy: "name", order: "asc" });
  const { data, loading, error } = useApiList("/admin/stores", q.params);
  const flash = useFlash();
  const stores = data?.stores;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold">Stores</h1>
        <div className="ml-auto flex items-center gap-3">
          <ButtonLink to="/admin/stores/new">Add store</ButtonLink>
          <FilterMenu fields={FILTER_FIELDS} values={q.filters} onApply={q.applyFilters} />
        </div>
      </div>

      <div className="mb-4 space-y-3 empty:hidden">
        <Alert type="success">{flash}</Alert>
        <Alert>{error}</Alert>
      </div>

      <AppliedFilters fields={FILTER_FIELDS} values={q.filters} onRemove={q.removeFilter} onClear={q.clearFilters} />

      {!stores && loading && <Spinner />}
      {stores && (
        <>
          <p className="mb-2.5 text-sm text-muted" aria-live="polite">
            {stores.length} {stores.length === 1 ? "store" : "stores"}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-lime-50 text-xs text-muted">
                <tr>
                  <SortHeader label="Name" field="name" sort={q.sort} onSort={q.toggleSort} />
                  <SortHeader label="Email" field="email" sort={q.sort} onSort={q.toggleSort} />
                  <SortHeader label="Address" field="address" sort={q.sort} onSort={q.toggleSort} />
                  <SortHeader label="Rating" field="rating" sort={q.sort} onSort={q.toggleSort} />
                </tr>
              </thead>
              <tbody className={loading ? "opacity-60" : ""}>
                {stores.map((s) => (
                  <tr key={s.id} className="border-t border-lime-100">
                    <td className="px-4 py-3 align-middle font-medium">{s.name}</td>
                    <td className="px-4 py-3 align-middle text-stone-700">{s.email}</td>
                    <td className="px-4 py-3 align-middle text-stone-700">{s.address}</td>
                    <td className="px-4 py-3 align-middle">
                      <RatingStars value={s.avgRating} total={s.totalRatings} />
                    </td>
                  </tr>
                ))}
                {stores.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-10 text-center text-muted">
                      No stores match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}