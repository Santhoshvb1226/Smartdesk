import { useState } from "react";
import { Copy, Check, Mail, Clock } from "lucide-react";

const PRIORITY = {
  5: { label: "Critical", stripe: "bg-red-500", badge: "bg-red-100 text-red-700" },
  4: { label: "High", stripe: "bg-orange-500", badge: "bg-orange-100 text-orange-700" },
  3: { label: "Medium", stripe: "bg-amber-400", badge: "bg-amber-100 text-amber-700" },
  2: { label: "Low", stripe: "bg-sky-400", badge: "bg-sky-100 text-sky-700" },
  1: { label: "Minor", stripe: "bg-slate-300", badge: "bg-slate-100 text-slate-600" },
};

const SENTIMENT = {
  Negative: "bg-red-50 text-red-600",
  Neutral: "bg-slate-100 text-slate-600",
  Positive: "bg-emerald-50 text-emerald-700",
};

const STATUS = {
  Open: "border-blue-200 bg-blue-50 text-blue-700",
  "In Progress": "border-amber-200 bg-amber-50 text-amber-700",
  Resolved: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

const STATUSES = ["Open", "In Progress", "Resolved"];

export default function TicketCard({ ticket, index = 0, onUpdate }) {
  const [reply, setReply] = useState(ticket.aiDraftedReply || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const p = PRIORITY[ticket.priority] || PRIORITY[3];

  const flash = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2000);
  };

  const save = async (changes) => {
    setSaving(true);
    try {
      await onUpdate(ticket._id, changes);
      flash("Saved");
    } catch {
      flash("Could not save");
    } finally {
      setSaving(false);
    }
  };

  const copyReply = async () => {
    try {
      await navigator.clipboard.writeText(reply);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      flash("Copy failed");
    }
  };

  const badge = "rounded-full px-2.5 py-1 text-xs font-semibold";

  return (
    <article
      className="animate-fade-up group relative overflow-hidden rounded-2xl border border-white/60 bg-white/80 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-100"
      style={{ animationDelay: `${Math.min(index, 10) * 60}ms` }}
    >
      <span className={`absolute inset-y-0 left-0 w-1.5 ${p.stripe}`} />

      <div className="p-5 pl-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 font-semibold text-white">
              {ticket.customerName?.[0]?.toUpperCase()}
            </span>
            <div>
              <h2 className="font-semibold text-slate-800">{ticket.customerName}</h2>
              <p className="flex items-center gap-1 text-sm text-slate-500">
                <Mail size={13} /> {ticket.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className={`${badge} ${p.badge} flex items-center gap-1.5`}>
              {ticket.priority >= 4 && (
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
                </span>
              )}
              P{ticket.priority} · {p.label}
            </span>
            <span className={`${badge} bg-indigo-50 text-indigo-700`}>
              {ticket.category}
            </span>
            <span className={`${badge} ${SENTIMENT[ticket.sentiment]}`}>
              {ticket.sentiment}
            </span>
          </div>
        </div>

        <p className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50/80 p-3 text-slate-700">
          {ticket.issueDescription}
        </p>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-sm font-medium text-slate-700">Reply draft</label>
            <button
              onClick={copyReply}
              disabled={!reply}
              className="flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-indigo-600 disabled:opacity-40"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <textarea
            rows="4"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="No AI draft available. Write a reply here."
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-100"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            onClick={() => save({ aiDraftedReply: reply })}
            disabled={saving}
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:-translate-y-0.5 active:scale-95 disabled:opacity-60"
          >
            Save reply
          </button>

          <select
            value={ticket.status}
            disabled={saving}
            onChange={(e) => save({ status: e.target.value })}
            className={`rounded-xl border px-3 py-2 text-sm font-medium transition ${STATUS[ticket.status]}`}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          {message && (
            <span className="animate-fade-in flex items-center gap-1 text-sm text-slate-500">
              <Check size={14} /> {message}
            </span>
          )}

          <span className="ml-auto flex items-center gap-1 text-xs text-slate-400">
            <Clock size={13} />
            {new Date(ticket.createdAt).toLocaleString()}
          </span>
        </div>
      </div>
    </article>
  );
}