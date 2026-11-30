import { roleLabel } from "../utils/roles";

const styles = {
  ADMIN: "bg-lime-950 text-white",
  OWNER: "bg-lime-100 text-lime-900",
  USER: "bg-stone-100 text-stone-700",
};

export default function RoleBadge({ role }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[role]}`}>
      {roleLabel(role)}
    </span>
  );
}