import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { roleLabel } from "../utils/roles";

const initials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

export default function AccountMenu({ onChangePassword }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const shortName = user.name.split(" ").slice(0, 2).join(" ");

  return (
    <div ref={ref} className="relative ml-auto">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 text-sm font-semibold hover:bg-lime-50"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime-300 text-[13px] font-bold">
          {initials(user.name)}
        </span>
        <span className="hidden sm:inline">{shortName}</span>
        <span aria-hidden="true" className="text-xs">&#9662;</span>
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-20 w-64 rounded-[14px] border border-line bg-white p-1.5 shadow-lg">
          <div className="mb-1.5 border-b border-lime-100 px-3 pb-3 pt-2">
            <div className="truncate text-sm font-semibold">{user.name}</div>
            <div className="truncate text-[13px] text-muted">{user.email}</div>
            <span className="mt-2 inline-block rounded-full bg-lime-100 px-2.5 py-0.5 text-xs font-semibold text-lime-900">
              {roleLabel(user.role)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onChangePassword();
            }}
            className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-lime-50"
          >
            Change password
          </button>
          <button
            type="button"
            onClick={logout}
            className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-700 hover:bg-red-50"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}