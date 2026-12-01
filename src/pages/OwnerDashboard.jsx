import Alert from "../components/Alert";
import RatingStars from "../components/RatingStars";
import SortHeader from "../components/SortHeader";
import Spinner from "../components/Spinner";
import useApiList from "../hooks/useApiList";
import useTableQuery from "../hooks/useTableQuery";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

export default function OwnerDashboard() {
  const q = useTableQuery({}, { sortBy: "date", order: "desc" });
  const { data, loading, error } = useApiList("/owner/dashboard", q.params);

  return (
    <>
      <h1 className="mb-5 text-2xl font-semibold">Dashboard</h1>
      <Alert>{error}</Alert>
      {!data && loading && <Spinner />}

      {data && !data.store && (
        <div className="rounded-2xl border border-line bg-white p-8 text-center shadow-sm">
          <p className="font-medium">No store is linked to your account yet.</p>
          <p className="mt-1 text-sm text-muted">Ask a system administrator to assign your store, then check back here.</p>
        </div>
      )}

      {data?.store && (
        <>
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-line bg-white p-5 shadow-sm md:col-span-1">
              <div className="text-sm text-muted">Your store</div>
              <div className="mt-1 text-lg font-semibold">{data.store.name}</div>
              <div className="mt-1 text-sm text-stone-700">{data.store.address}</div>
              <div className="text-sm text-stone-700">{data.store.email}</div>
            </div>
            <div className="rounded-2xl border border-line bg-lime-100 p-5 shadow-sm">
              <div className="text-sm text-muted">Average rating</div>
              {data.averageRating == null ? (
                <div className="mt-2">
                  <RatingStars value={null} />
                </div>
              ) : (
                <div className="mt-1 flex items-center gap-3">
                  <span className="text-3xl font-bold">{data.averageRating.toFixed(1)}</span>
                  <RatingStars value={data.averageRating} showNumber={false} />
                </div>
              )}
            </div>
            <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
              <div className="text-sm text-muted">Total ratings</div>
              <div className="mt-1 text-3xl font-bold">{data.totalRatings}</div>
            </div>
          </div>

          <h2 className="mb-2.5 text-lg font-semibold">Users who rated your store</h2>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-lime-50 text-xs text-muted">
                <tr>
                  <SortHeader label="Name" field="name" sort={q.sort} onSort={q.toggleSort} />
                  <SortHeader label="Email" field="email" sort={q.sort} onSort={q.toggleSort} />
                  <SortHeader label="Rating" field="rating" sort={q.sort} onSort={q.toggleSort} />
                  <SortHeader label="Rated on" field="date" sort={q.sort} onSort={q.toggleSort} />
                </tr>
              </thead>
              <tbody className={loading ? "opacity-60" : ""}>
                {data.ratings.map((r) => (
                  <tr key={r.user.id} className="border-t border-lime-100">
                    <td className="px-4 py-3 align-middle font-medium">{r.user.name}</td>
                    <td className="px-4 py-3 align-middle text-stone-700">{r.user.email}</td>
                    <td className="px-4 py-3 align-middle">
                      <RatingStars value={r.rating} decimals={0} />
                    </td>
                    <td className="px-4 py-3 align-middle text-stone-700">{formatDate(r.ratedAt)}</td>
                  </tr>
                ))}
                {data.ratings.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-10 text-center text-muted">
                      No one has rated your store yet.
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