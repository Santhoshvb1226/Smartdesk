import { useState } from "react";
import api from "../api/axios";

const emptyForm = { customerName: "", email: "", issueDescription: "" };

export default function SubmitTicket() {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState([]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setErrors([]);

    try {
      const { data } = await api.post("/tickets", form);
      setSuccess(`${data.message} Reference: ${data.ticketId}`);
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

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow p-8">
        <h1 className="text-2xl font-bold text-slate-800">Contact Support</h1>
        <p className="text-slate-500 mt-1 mb-6">
          Tell us what's wrong and we'll get back to you.
        </p>

        {success && (
          <div className="mb-4 rounded-lg bg-green-50 border border-green-200 text-green-700 p-3 text-sm">
            {success}
          </div>
        )}

        {errors.length > 0 && (
          <ul className="mb-4 rounded-lg bg-red-50 border border-red-200 text-red-700 p-3 text-sm list-disc list-inside">
            {errors.map((msg, i) => (
              <li key={i}>{msg}</li>
            ))}
          </ul>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Name
            </label>
            <input
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              className={inputClass}
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={inputClass}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Describe your issue
            </label>
            <textarea
              name="issueDescription"
              rows="5"
              value={form.issueDescription}
              onChange={handleChange}
              className={inputClass}
              placeholder="What happened?"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-indigo-600 text-white font-medium py-2.5 hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit request"}
          </button>
        </form>
      </div>
    </div>
  );
}