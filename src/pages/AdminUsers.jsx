import { useState } from "react";
import Alert from "../components/Alert";
import Button from "../components/Button";
import ButtonLink from "../components/ButtonLink";
import FilterMenu, { AppliedFilters } from "../components/FilterMenu";
import RoleBadge from "../components/RoleBadge";
import SortHeader from "../components/SortHeader";
import Spinner from "../components/Spinner";
import UserDetailsModal from "../components/UserDetailsModal";
import useApiList from "../hooks/useApiList";
import useFlash from "../hooks/useFlash";
import useTableQuery from "../hooks/useTableQuery";

const NO_FILTERS = { name: "", email: "", address: "", role: "" };

const FILTER_FIELDS = [
  { name: "name", label: "Name", placeholder: "e.g. Rahul" },
  { name: "email", label: "Email", placeholder: "e.g. rahul@example.com" },
  { name: "address", label: "Address", placeholder: "e.g. Pune" },
  {
    name: "role",
    label: "Role",
    options: [
      ["ADMIN", "Admin"],
      ["USER", "Normal user"],
      ["OWNER", "Store owner"],
    ],
  },
];

export default function AdminUsers() {
  const q = useTableQuery(NO_FILTERS, { sortBy: "name", order: "asc" });
  const { data, loading, error } = useApiList("/admin/users", q.params);
  const [selectedId, setSelectedId] = useState(null);
  const flash = useFlash();
  const users = data?.users;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold">Users</h1>
        <div className="ml-auto flex items-center gap-3">
          <ButtonLink to="/admin/users/new">Add user</ButtonLink>
          <FilterMenu fields={FILTER_FIELDS} values={q.filters} onApply={q.applyFilters} />
        </div>
      </div>

      <div className="mb-4 space-y-3 empty:hidden">
        <Alert type="success">{flash}</Alert>
        <Alert>{error}</Alert>
      </div>

      <AppliedFilters fields={FILTER_FIELDS} values={q.filters} onRemove={q.removeFilter} onClear={q.clearFilters} />

      {!users && loading && <Spinner />}
      {users && (
        <>
          <p className="mb-2.5 text-sm text-muted" aria-live="polite">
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
                    <td className="px-4 py-3 align-middle font-medium">{u.name}</td>
                    <td className="px-4 py-3 align-middle text-stone-700">{u.email}</td>
                    <td className="px-4 py-3 align-middle text-stone-700">{u.address}</td>
                    <td className="px-4 py-3 align-middle">
                      <RoleBadge role={u.role} />
                    </td>
                    <td className="w-px whitespace-nowrap px-4 py-3 text-right align-middle">
                      <Button variant="soft" size="sm" onClick={() => setSelectedId(u.id)} aria-label={`View details of ${u.name}`}>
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