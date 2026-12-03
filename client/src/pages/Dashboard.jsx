import { useEffect, useState } from "react";
import { Search, RefreshCw, Inbox, Flame, Check, Layers } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import TicketCard from "../components/TicketCard";

const FILTERS = ["All", "Open", "In Progress", "Resolved"];

// Animates a number from 0 up to the target
function useCountUp(target, duration = 700) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

function StatCard({ label, value, icon: Icon, color, delay }) {
  const shown = useCountUp(value);
  return (
    <div
      className="animate-fade-up rounded-2xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-100"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-500">{label}</span>
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${color}`}>
          <Icon size={18} />
        </span>
      </div>
      <p className="mt-2 text-3xl font-bold text-slate-800">{shown}</p>
    </div>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTickets = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/tickets");
      setTickets(data.tickets);
    } catch (err) {
      if (err.response?.status === 401) logout(); // token expired
      else setError("Could not load tickets.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUpdate = async (id, changes) => {
    const { data } = await api.patch(`/tickets/${id}`, changes);
    setTickets((prev) => prev.map((t) => (t._id === id ? data.ticket : t)));
  };

  // Counts for stats and tabs
  const counts = {
    All: tickets.length,
    Open: tickets.filter((t) => t.status === "Open").length,
    "In Progress": tickets.filter((t) => t.status === "In Progress").length,
    Resolved: tickets.filter((t) => t.status === "Resolved").length,
  };
  const urgent = tickets.filter(
    (t) => t.priority >= 4 && t.status !== "Resolved"
  ).length;

  // Filter + search (tickets already arrive sorted by priority)
  const q = search.trim().toLowerCase();
  const visible = tickets.filter((t) => {
    if (filter !== "All" && t.status !== filter) return false;
    if (!q) return true;
    return [t.customerName, t.email, t.issueDescription, t.category]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="animate-fade-up mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800">
            Welcome back{user?.name ? `, ${user.name}` : ""} 👋
          </h1>
          <p className="text-slate-500">
  Signed in as {user?.email}. Tickets are ranked by priority, most urgent first.
</p>
        </div>

        <button
          onClick={loadTickets}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-indigo-600 active:scale-95"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label="Total" value={counts.All} icon={Layers} color="bg-indigo-100 text-indigo-600" delay={0} />
        <StatCard label="Open" value={counts.Open} icon={Inbox} color="bg-blue-100 text-blue-600" delay={60} />
        <StatCard label="Urgent" value={urgent} icon={Flame} color="bg-red-100 text-red-600" delay={120} />
        <StatCard label="Resolved" value={counts.Resolved} icon={Check} color="bg-emerald-100 text-emerald-600" delay={180} />
      </div>

      {/* Search + filter tabs */}
      <div className="animate-fade-up mb-5 flex flex-wrap items-center gap-3" style={{ animationDelay: "200ms" }}>
        <div className="relative min-w-[220px] flex-1">
          <Search size={18} className="pointer-events-none absolute top-2.5 left-3 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or issue..."
            className="w-full rounded-xl border border-slate-200 bg-white/80 py-2 pr-3 pl-10 text-sm transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-100"
          />
        </div>

        <div className="flex gap-1 rounded-xl bg-white/70 p-1 shadow-sm">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                filter === f
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-600 hover:bg-white"
              }`}
            >
              {f} <span className="opacity-70">{counts[f]}</span>
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p className="animate-shake rounded-xl border border-red-200 bg-red-50 p-3 text-red-600">
          {error}
        </p>
      )}

      {/* Loading skeletons */}
      {loading && tickets.length === 0 && (
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-44 animate-pulse rounded-2xl bg-white/70" />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && visible.length === 0 && (
        <div className="animate-fade-up rounded-3xl border border-dashed border-slate-300 bg-white/60 p-12 text-center">
          <Inbox size={40} className="mx-auto mb-3 text-slate-300" />
          <p className="font-medium text-slate-600">No tickets found</p>
          <p className="text-sm text-slate-400">
            {q || filter !== "All"
              ? "Try a different search or filter."
              : "New tickets will appear here."}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {visible.map((ticket, i) => (
          <TicketCard
            key={ticket._id}
            ticket={ticket}
            index={i}
            onUpdate={handleUpdate}
          />
        ))}
      </div>
    </main>
  );
}