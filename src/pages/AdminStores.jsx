import Alert from "../components/Alert";
import Button from "../components/Button";
import ButtonLink from "../components/ButtonLink";
import FilterInput from "../components/FilterInput";
import RatingStars from "../components/RatingStars";
import SortHeader from "../components/SortHeader";
import Spinner from "../components/Spinner";
import useApiList from "../hooks/useApiList";
import useFlash from "../hooks/useFlash";
import useTableQuery from "../hooks/useTableQuery";

export default function AdminStores() {
  const q = useTableQuery({ name: "", email: "", address: "" }, { sortBy: "name", order: "asc" });
  const { data, loading, error } = useApiList("/admin/stores", q.params);
  const flash = useFlash();
  const stores = data?.stores;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold">Stores</h1>
        <ButtonLink to="/admin/stores/new" className="ml-auto">
          Add store
        </ButtonLink>
      </div>

      <div className="mb-4 space-y-3">
        <Alert type="success">{flash}</Alert>
        <Alert>{error}</Alert>
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <FilterInput label="Filter by name" value={q.filters.name} onChange={(e) => q.setFilter("name", e.target.value)} />
        <FilterInput label="Filter by email" value={q.filters.email} onChange={(e) => q.setFilter("email", e.target.value)} />
        <FilterInput label="Filter by address" value={q.filters.address} onChange={(e) => q.setFilter("address", e.target.value)} />
        {q.hasFilters && (
          <Button variant="ghost" onClick={q.clearFilters}>
            Clear filters
          </Button>
        )}
      </div>

      {!stores && loading && <Spinner />}
      {stores && (
        <>
          <p className="mb-2 text-sm text-muted" aria-live="polite">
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
                    <td className="px-4 py-3 font-medium">{s.name}</td>
                    <td className="px-4 py-3 text-stone-700">{s.email}</td>
                    <td className="px-4 py-3 text-stone-700">{s.address}</td>
                    <td className="px-4 py-3">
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