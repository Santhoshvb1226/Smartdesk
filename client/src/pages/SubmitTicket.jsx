import { useState } from "react";
import { User, Mail, Send, Sparkles, Check } from "lucide-react";
import api from "../api/axios";

const emptyForm = { customerName: "", email: "", issueDescription: "" };

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white/80 py-2.5 pr-3 pl-10 text-slate-800 placeholder-slate-400 transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-100";

function Field({ label, icon: Icon, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative">
        <Icon
          size={18}
          className="pointer-events-none absolute top-3 left-3 text-slate-400"
        />
        {children}
      </div>
    </div>
  );
}

export default function SubmitTicket() {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [errors, setErrors] = useState([]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors([]);

    try {
      const { data } = await api.post("/tickets", form);
      setTicketId(data.ticketId);
      setForm(emptyForm);
    } catch (err) {
      const list = err.response?.data?.errors;
      if (list) setErrors(list.map((x) => x.message));
      else if (err.response) setErrors(["Something went wrong. Please try again."]);
      else setErrors(["Cannot reach the server. Please try again later."]);
    } finally {
      setLoading(false);
    }
  };

  // Success screen
  if (ticketId) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16">
        <div className="animate-fade-up rounded-3xl border border-white/60 bg-white/80 p-10 text-center shadow-xl shadow-indigo-100 backdrop-blur">
          <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />
            <span className="animate-pop relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-lg shadow-emerald-500/40">
              <Check size={40} strokeWidth={3} />
            </span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Request received!</h1>
          <p className="mt-2 text-slate-500">
            Our team will get back to you soon.
          </p>
          <p className="mt-4 inline-block rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-600">
            Reference: {ticketId}
          </p>
          <div className="mt-8">
            <button
              onClick={() => setTicketId("")}
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-2.5 font-medium text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 active:scale-95"
            >
              Submit another request
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-12">
      <div className="mb-8 text-center animate-fade-up">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          <Sparkles size={14} /> AI-powered support
        </span>
        <h1 className="mt-4 bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent">
          How can we help?
        </h1>
        <p className="mt-2 text-slate-500">
          Describe your issue and we'll route it to the right person.
        </p>
      </div>

      <div
        className="animate-fade-up rounded-3xl border border-white/60 bg-white/80 p-8 shadow-xl shadow-indigo-100 backdrop-blur"
        style={{ animationDelay: "120ms" }}
      >
        {errors.length > 0 && (
          <ul className="animate-shake mb-5 list-inside list-disc rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {errors.map((msg, i) => (
              <li key={i}>{msg}</li>
            ))}
          </ul>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Field label="Name" icon={User}>
            <input
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              className={inputClass}
              placeholder="Your name"
            />
          </Field>

          <Field label="Email" icon={Mail}>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={inputClass}
              placeholder="you@example.com"
            />
          </Field>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Describe your issue
            </label>
            <textarea
              name="issueDescription"
              rows="5"
              value={form.issueDescription}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-slate-800 placeholder-slate-400 transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-100"
              placeholder="What happened? The more detail, the faster we can help."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:scale-[0.98] disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Analyzing your request...
              </>
            ) : (
              <>
                <Send size={18} /> Submit request
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}