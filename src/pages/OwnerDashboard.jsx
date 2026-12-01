import Alert from "../components/Alert";
import RatingStars from "../components/RatingStars";
import SortHeader from "../components/SortHeader";
import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import useApiList from "../hooks/useApiList";
import useTableQuery from "../hooks/useTableQuery";

const today = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
const formatDate = (iso) => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

export default function OwnerDashboard() {
  const { user } = useAuth();
  const q = useTableQuery({}, { sortBy: "date", order: "desc" });
  const { data, loading, error } = useApiList("/owner/dashboard", q.params);

  // how many people gave 5, 4, 3, 2, 1 stars
  const counts = [5, 4, 3, 2, 1].map((n) => ({ n, c: data?.ratings.filter((r) => r.rating === n).length || 0 }));
  const max = Math.max(1, ...counts.map((x) => x.c));

  return (
    <>
      <div className="mb-6 border-b border-line pb-6">
        <p className="text-sm text-muted">{today}</p>
        <h1 className="text-3xl font-semibold">Welcome back, {user.name.split(" ")[0]}</h1>
        {data?.store && <p className="mt-1 text-sm text-muted">{data.store.name} &middot; {data.store.address}</p>}
      </div>

      <Alert>{error}</Alert>
      {!data && loading && <Spinner />}

      {data && !data.store && (
        <div className="rounded-3xl border border-line bg-white p-8 text-center shadow-sm">
          <p className="font-medium">No store is linked to your account yet.</p>
          <p className="mt-1 text-sm text-muted">Ask a system administrator to assign your store, then check back here.</p>
        </div>
      )}

      {data?.store && (
        <>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="rounded-3xl border border-line bg-lime-100 p-5 shadow-sm">
              <div className="text-sm text-muted">Average rating</div>
              <div className="mt-6 text-4xl font-bold">{data.averageRating == null ? "-" : data.averageRating.toFixed(1)}</div>
              {data.averageRating != null && <div className="mt-2"><RatingStars value={data.averageRating} showNumber={false} /></div>}
            </div>
            <div className="rounded-3xl border border-line bg-white p-5 shadow-sm">
              <div className="text-sm text-muted">Total ratings</div>
              <div className="mt-6 text-4xl font-bold">{data.totalRatings}</div>
            </div>
            <div className="rounded-3xl border border-line bg-white p-5 shadow-sm md:col-span-2">
              <div className="text-sm text-muted">Rating breakdown</div>
              <div className="mt-3 space-y-1.5">
                {counts.map(({ n, c }) => (
                  <div key={n} className="flex items-center gap-3 text-sm">
                    <span className="w-8 text-muted">{n} &#9733;</span>
                    <div className="h-2.5 flex-1 rounded-full bg-lime-50">
                      <div className="h-2.5 rounded-full bg-lime-950" style={{ width: `${(c / max) * 100}%` }} />
                    </div>
                    <span className="w-5 text-right font-medium">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-line bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold">Users who rated your store</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="text-xs text-muted">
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
                      <td className="px-4 py-3 font-medium">{r.user.name}</td>
                      <td className="px-4 py-3 text-stone-700">{r.user.email}</td>
                      <td className="px-4 py-3"><RatingStars value={r.rating} decimals={0} /></td>
                      <td className="px-4 py-3 text-stone-700">{formatDate(r.ratedAt)}</td>
                    </tr>
                  ))}
                  {data.ratings.length === 0 && (
                    <tr><td colSpan={4} className="px-4 py-10 text-center text-muted">No one has rated your store yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </>
  );
}