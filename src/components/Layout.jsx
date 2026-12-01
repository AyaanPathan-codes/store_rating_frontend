import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AccountMenu from "./AccountMenu";
import ChangePasswordModal from "./ChangePasswordModal";

// which links each role sees in the top bar
const links = {
  ADMIN: [
    { to: "/admin", label: "Dashboard", end: true },
    { to: "/admin/users", label: "Users" },
    { to: "/admin/stores", label: "Stores" },
  ],
  USER: [{ to: "/stores", label: "Stores" }],
  OWNER: [{ to: "/owner", label: "Dashboard" }],
};

export default function Layout() {
  const { user } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-line bg-white">
        <nav className="mx-auto flex h-16 max-w-6xl items-center gap-1 px-6" aria-label="Main">
          <span className="mr-5 flex items-center gap-2 text-lg font-bold">
            <img src="/logo.png" alt="StoreRating" className="h-6 w-6" />
            StoreRating
          </span>
          {links[user.role].map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 text-sm font-medium ${
                  isActive ? "bg-lime-100 text-lime-950" : "text-lime-900/80 hover:bg-lime-50"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <AccountMenu onChangePassword={() => setShowPassword(true)} />
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-7">
        <Outlet />
      </main>

      {showPassword && <ChangePasswordModal onClose={() => setShowPassword(false)} />}
    </div>
  );
}