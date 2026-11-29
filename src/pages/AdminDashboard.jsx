import { useEffect, useState } from "react";
import api, { apiError } from "../api/client";
import Alert from "../components/Alert";
import Spinner from "../components/Spinner";

function Stat({ label, value, tint }) {
  return (
    <div className={`rounded-2xl border border-line p-5 shadow-sm ${tint ? "bg-lime-100" : "bg-white"}`}>
      <div className="text-sm text-muted">{label}</div>
      <div className="mt-1 text-3xl font-bold">{value}</div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/admin/dashboard")
      .then((res) => setStats(res.data))
      .catch((err) => setError(apiError(err).message));
  }, []);

  return (
    <>
      <h1 className="mb-5 text-2xl font-semibold">Dashboard</h1>
      <Alert>{error}</Alert>
      {!stats && !error && <Spinner />}
      {stats && (
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="Total users" value={stats.totalUsers} tint />
          <Stat label="Total stores" value={stats.totalStores} />
          <Stat label="Ratings submitted" value={stats.totalRatings} />
        </div>
      )}
      <p className="mt-8 text-sm text-muted">The users and stores tables come in the next step.</p>
    </>
  );
}