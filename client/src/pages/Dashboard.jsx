import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import TicketCard from "../components/TicketCard";

const FILTERS = ["All", "Open", "In Progress", "Resolved"];

export default function Dashboard() {
  const { logout } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTickets = async () => {
    setLoading(true);
    setError("");
    try {
      const params = filter === "All" ? {} : { status: filter };
      const { data } = await api.get("/tickets", { params });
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
  }, [filter]);

  const handleUpdate = async (id, changes) => {
    const { data } = await api.patch(`/tickets/${id}`, changes);
    setTickets((prev) => prev.map((t) => (t._id === id ? data.ticket : t)));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Agent dashboard</h1>
          <p className="text-slate-500 text-sm">
            Highest priority first. {tickets.length} ticket
            {tickets.length === 1 ? "" : "s"}.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-slate-300 text-sm px-3 py-2 bg-white"
          >
            {FILTERS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>

          <button
            onClick={loadTickets}
            className="rounded-lg border border-slate-300 bg-white text-sm px-3 py-2 hover:bg-slate-50"
          >
            Refresh
          </button>
        </div>
      </div>

      {loading && <p className="text-slate-500">Loading tickets...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && tickets.length === 0 && (
        <p className="text-slate-500">No tickets found.</p>
      )}

      <div className="space-y-4">
        {tickets.map((ticket) => (
          <TicketCard key={ticket._id} ticket={ticket} onUpdate={handleUpdate} />
        ))}
      </div>
    </div>
  );
}