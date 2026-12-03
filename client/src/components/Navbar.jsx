import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LifeBuoy, LayoutDashboard, LogOut, Send, Sun, Moon } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const linkClass = ({ isActive }) =>
  `flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
    isActive
      ? "bg-indigo-100 text-indigo-700"
      : "text-slate-600 hover:bg-white hover:text-indigo-600"
  }`;

export default function Navbar() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable, ignore */
    }
    setDark(next);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-20 border-b border-white/60 bg-white/70 backdrop-blur-xl animate-fade-in">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
            <LifeBuoy size={20} />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-800">
            Smart<span className="text-indigo-600">Desk</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={linkClass}>
            <Send size={16} />
            <span className="hidden sm:inline">Submit ticket</span>
          </NavLink>

          {token ? (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                <LayoutDashboard size={16} />
                <span className="hidden sm:inline">Dashboard</span>
              </NavLink>

              {/* Logged-in agent: avatar, name and email */}
              <div className="ml-1 hidden items-center gap-2 md:flex">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                  {user?.name?.[0]?.toUpperCase() || "A"}
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-medium text-slate-700">{user?.name}</p>
                  <p
                    className="max-w-[180px] truncate text-xs text-slate-500"
                    title={user?.email}
                  >
                    {user?.email}
                  </p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-lg bg-rose-500 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-rose-600 active:scale-95"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className="rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-1.5 text-sm font-medium text-white shadow-md shadow-indigo-500/30 transition hover:-translate-y-0.5 active:scale-95"
            >
              Agent login
            </NavLink>
          )}

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-indigo-600 active:scale-90"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
}