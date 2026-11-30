import { useState } from "react";
import Alert from "../components/Alert";
import Button from "../components/Button";
import ButtonLink from "../components/ButtonLink";
import FilterInput, { inputClass } from "../components/FilterInput";
import RoleBadge from "../components/RoleBadge";
import SortHeader from "../components/SortHeader";
import Spinner from "../components/Spinner";
import UserDetailsModal from "../components/UserDetailsModal";
import useApiList from "../hooks/useApiList";
import useFlash from "../hooks/useFlash";
import useTableQuery from "../hooks/useTableQuery";

export default function AdminUsers() {
  const q = useTableQuery({ name: "", email: "", address: "", role: "" }, { sortBy: "name", order: "asc" });
  const { data, loading, error } = useApiList("/admin/users", q.params);
  const [selectedId, setSelectedId] = useState(null);
  const flash = useFlash();
  const users = data?.users;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold">Users</h1>
        <ButtonLink to="/admin/users/new" className="ml-auto">
          Add user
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
        <select aria-label="Filter by role" value={q.filters.role} onChange={(e) => q.setFilter("role", e.target.value)} className={`${inputClass} w-full sm:w-44`}>
          <option value="">All roles</option>
          <option value="ADMIN">Admin</option>
          <option value="USER">Normal user</option>
          <option value="OWNER">Store owner</option>
        </select>
        {q.hasFilters && (
          <Button variant="ghost" onClick={q.clearFilters}>
            Clear filters
          </Button>
        )}
      </div>

      {!users && loading && <Spinner />}
      {users && (
        <>
          <p className="mb-2 text-sm text-muted" aria-live="polite">
            {users.length} {users.length === 1 ? "user" : "users"}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-lime-50 text-xs text-muted">
                <tr>
                  <SortHeader label="Name" field="name" sort={q.sort} onSort={q.toggleSort} />
                  <SortHeader label="Email" field="email" sort={q.sort} onSort={q.toggleSort} />
                  <SortHeader label="Address" field="address" sort={q.sort} onSort={q.toggleSort} />
                  <SortHeader label="Role" field="role" sort={q.sort} onSort={q.toggleSort} />
                  <th className="px-4 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className={loading ? "opacity-60" : ""}>
                {users.map((u) => (
                  <tr key={u.id} className="border-t border-lime-100">
                    <td className="px-4 py-3 font-medium">{u.name}</td>
                    <td className="px-4 py-3 text-stone-700">{u.email}</td>
                    <td className="px-4 py-3 text-stone-700">{u.address}</td>
                    <td className="px-4 py-3">
                      <RoleBadge role={u.role} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" className="h-8" onClick={() => setSelectedId(u.id)} aria-label={`View details of ${u.name}`}>
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-muted">
                      No users match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {selectedId && <UserDetailsModal userId={selectedId} onClose={() => setSelectedId(null)} />}
    </>
  );
}