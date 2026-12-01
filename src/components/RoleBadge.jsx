import { roleLabel } from "../utils/roles";

const styles = {
  ADMIN: "bg-lime-950 text-white ring-lime-950",
  OWNER: "bg-lime-100 text-lime-900 ring-lime-300",
  USER: "bg-stone-100 text-stone-700 ring-stone-300",
};

export default function RoleBadge({ role }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${styles[role]}`}>
      {roleLabel(role)}
    </span>
  );
}