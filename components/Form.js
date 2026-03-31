"use client";
import { useState } from "react";

export default function Form({ fields, onSubmit, dropdown = {} }) {
  const initial = {};
  fields.forEach((f) => (initial[f] = ""));
  const [form, setForm] = useState(initial);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(initial);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      {fields.map((f) => (
        <div key={f}>
          <label className="block font-medium">{f}</label>
          {dropdown[f] ? (
            <select
              name={f}
              value={form[f]}
              onChange={handleChange}
              className="border p-1 w-full"
              required
            >
              <option value="">Select {f}</option>
              {dropdown[f].map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              name={f}
              value={form[f]}
              onChange={handleChange}
              className="border p-1 w-full"
              required
            />
          )}
        </div>
      ))}
      <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">
        Submit
      </button>
    </form>
  );
}