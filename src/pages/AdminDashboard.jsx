import Alert from "../components/Alert";
import ButtonLink from "../components/ButtonLink";
import RatingStars from "../components/RatingStars";
import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import useApiList from "../hooks/useApiList";

const today = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
const STORE_PARAMS = { sortBy: "rating", order: "desc" };

function Tile({ label, value, tint, className = "", children }) {
  return (
    <div className={`rounded-3xl border border-line p-5 shadow-sm ${tint ? "bg-lime-100" : "bg-white"} ${className}`}>
      <div className="text-sm text-muted">{label}</div>
      <div className="mt-6 text-4xl font-bold">{value}</div>
      {children}
    </div>
  );
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const stats = useApiList("/admin/dashboard", {});
  const stores = useApiList("/admin/stores", STORE_PARAMS);
  const list = stores.data?.stores || [];
  const chart = list.slice(0, 8);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end gap-4 border-b border-line pb-6">
        <div>
          <p className="text-sm text-muted">{today}</p>
          <h1 className="text-3xl font-semibold">Welcome back, {user.name.split(" ")[0]}</h1>
          <p className="mt-1 text-sm text-muted">Here is how the platform is doing.</p>
        </div>
        <div className="ml-auto flex gap-3">
          <ButtonLink to="/admin/users/new" variant="ghost">Add user</ButtonLink>
          <ButtonLink to="/admin/stores/new">Add store</ButtonLink>
        </div>
      </div>

      <Alert>{stats.error || stores.error}</Alert>
      {!stats.data && stats.loading && <Spinner />}

      {stats.data && (
        <div className="grid gap-4 md:grid-cols-4">
          <Tile label="Total users" value={stats.data.totalUsers} tint />
          <Tile label="Total stores" value={stats.data.totalStores} />
          <Tile label="Ratings submitted" value={stats.data.totalRatings} className="md:col-span-2">
            <div className="mt-4 flex h-24 items-end gap-2" role="img" aria-label="Average rating of the top stores">
              {chart.map((s) => (
                <div key={s.id} title={`${s.name}: ${s.avgRating ?? "no ratings"}`} className="flex-1 rounded-t-lg bg-lime-100" style={{ height: "100%" }}>
                  <div className="w-full rounded-t-lg bg-lime-950" style={{ height: `${((s.avgRating || 0) / 5) * 100}%`, marginTop: `${100 - ((s.avgRating || 0) / 5) * 100}%` }} />
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted">Average rating of top stores</p>
          </Tile>
        </div>
      )}

      <div className="mt-6 rounded-3xl border border-line bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <h2 className="text-lg font-semibold">Stores at a glance</h2>
          <span className="text-sm text-muted">{list.length} stores</span>
          <ButtonLink to="/admin/stores" variant="ghost" size="sm" className="ml-auto">View all</ButtonLink>
        </div>
        <ul className="space-y-2">
          {list.slice(0, 6).map((s) => (
            <li key={s.id} className="flex flex-wrap items-center gap-3 rounded-full bg-lime-50 px-5 py-2.5 text-sm">
              <span className="font-medium">{s.name}</span>
              <span className="hidden text-muted sm:inline">{s.address}</span>
              <span className="ml-auto"><RatingStars value={s.avgRating} total={s.totalRatings} /></span>
            </li>
          ))}
          {!stores.loading && list.length === 0 && <li className="py-6 text-center text-muted">No stores yet.</li>}
        </ul>
      </div>
    </>
  );
}