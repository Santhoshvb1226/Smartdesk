import { useState } from "react";

const priorityStyle = {
  5: "bg-red-100 text-red-700",
  4: "bg-orange-100 text-orange-700",
  3: "bg-yellow-100 text-yellow-700",
  2: "bg-blue-100 text-blue-700",
  1: "bg-slate-100 text-slate-600",
};

const sentimentStyle = {
  Negative: "bg-red-50 text-red-600",
  Neutral: "bg-slate-100 text-slate-600",
  Positive: "bg-green-50 text-green-700",
};

const STATUSES = ["Open", "In Progress", "Resolved"];

export default function TicketCard({ ticket, onUpdate }) {
  const [reply, setReply] = useState(ticket.aiDraftedReply || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const save = async (changes) => {
    setSaving(true);
    setMessage("");
    try {
      await onUpdate(ticket._id, changes);
      setMessage("Saved");
    } catch {
      setMessage("Could not save. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const badge = "text-xs font-medium px-2.5 py-1 rounded-full";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-slate-800">{ticket.customerName}</h2>
          <p className="text-sm text-slate-500">{ticket.email}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className={`${badge} ${priorityStyle[ticket.priority]}`}>
            Priority {ticket.priority}
          </span>
          <span className={`${badge} bg-indigo-50 text-indigo-700`}>
            {ticket.category}
          </span>
          <span className={`${badge} ${sentimentStyle[ticket.sentiment]}`}>
            {ticket.sentiment}
          </span>
        </div>
      </div>

      <p className="mt-4 text-slate-700 whitespace-pre-wrap">
        {ticket.issueDescription}
      </p>

      <div className="mt-4">
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Reply draft
        </label>
        <textarea
          rows="4"
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="No AI draft available. Write a reply here."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          onClick={() => save({ aiDraftedReply: reply })}
          disabled={saving}
          className="rounded-lg bg-indigo-600 text-white text-sm font-medium px-4 py-2 hover:bg-indigo-700 disabled:opacity-60"
        >
          Save reply
        </button>

        <select
          value={ticket.status}
          disabled={saving}
          onChange={(e) => save({ status: e.target.value })}
          className="rounded-lg border border-slate-300 text-sm px-3 py-2"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {message && <span className="text-sm text-slate-500">{message}</span>}

        <span className="ml-auto text-xs text-slate-400">
          {new Date(ticket.createdAt).toLocaleString()}
        </span>
      </div>
    </div>
  );
}