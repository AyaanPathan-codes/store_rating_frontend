import { useState } from "react";
import Alert from "../components/Alert";
import Button from "../components/Button";
import FilterMenu, { AppliedFilters } from "../components/FilterMenu";
import RateStoreModal from "../components/RateStoreModal";
import RatingStars from "../components/RatingStars";
import SortHeader from "../components/SortHeader";
import Spinner from "../components/Spinner";
import useApiList from "../hooks/useApiList";
import useTableQuery from "../hooks/useTableQuery";

const NO_FILTERS = { name: "", address: "" };

// the brief asks for search by name and address
const FILTER_FIELDS = [
  { name: "name", label: "Name", placeholder: "e.g. Green Basket" },
  { name: "address", label: "Address", placeholder: "e.g. MG Road" },
];

export default function UserStores() {
  const q = useTableQuery(NO_FILTERS, { sortBy: "name", order: "asc" });
  const { data, loading, error, reload } = useApiList("/stores", q.params);
  const [rating, setRating] = useState(null); // the store being rated
  const [flash, setFlash] = useState("");
  const stores = data?.stores;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Stores</h1>
          <p className="mt-1 text-sm text-muted">Find a store and leave your rating from 1 to 5.</p>
        </div>
        <div className="ml-auto">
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
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-lime-50 text-xs text-muted">
                <tr>
                  <SortHeader label="Store" field="name" sort={q.sort} onSort={q.toggleSort} />
                  <SortHeader label="Address" field="address" sort={q.sort} onSort={q.toggleSort} />
                  <SortHeader label="Overall rating" field="rating" sort={q.sort} onSort={q.toggleSort} />
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Your rating
                  </th>
                  <th className="px-4 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className={loading ? "opacity-60" : ""}>
                {stores.map((s) => (
                  <tr key={s.id} className="border-t border-lime-100">
                    <td className="px-4 py-3 align-middle font-medium">{s.name}</td>
                    <td className="px-4 py-3 align-middle text-stone-700">{s.address}</td>
                    <td className="px-4 py-3 align-middle">
                      <RatingStars value={s.avgRating} total={s.totalRatings} />
                    </td>
                    <td className="px-4 py-3 align-middle">
                      {s.myRating ? <RatingStars value={s.myRating} decimals={0} showNumber={false} /> : <span className="text-muted">Not rated yet</span>}
                    </td>
                    <td className="w-px whitespace-nowrap px-4 py-3 text-right align-middle">
                      <Button
                        size="sm"
                        variant={s.myRating ? "soft" : "primary"}
                        onClick={() => setRating(s)}
                        aria-label={s.myRating ? `Edit your rating for ${s.name}` : `Rate ${s.name}`}
                      >
                        {s.myRating ? "Edit rating" : "Rate"}
                      </Button>
                    </td>
                  </tr>
                ))}
                {stores.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-muted">
                      No stores match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {rating && (
        <RateStoreModal
          store={rating}
          onClose={() => setRating(null)}
          onSaved={(store) => {
            setRating(null);
            setFlash(`Your rating for ${store.name} was saved.`);
            reload();
          }}
        />
      )}
    </>
  );
}