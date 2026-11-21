import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="font-bold text-indigo-600 text-lg">
          SmartDesk
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <Link to="/" className="text-slate-600 hover:text-indigo-600">
            Submit ticket
          </Link>

          {token ? (
            <>
              <Link to="/dashboard" className="text-slate-600 hover:text-indigo-600">
                Dashboard
              </Link>
              <span className="text-slate-400 hidden sm:inline">{user?.name}</span>
              <button
                onClick={handleLogout}
                className="rounded-lg bg-slate-800 text-white px-3 py-1.5 hover:bg-slate-700"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-indigo-600 text-white px-3 py-1.5 hover:bg-indigo-700"
            >
              Agent login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}