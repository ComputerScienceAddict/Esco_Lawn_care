"use client";

import { useState } from "react";

const SERVICES = [
  { id: "mowing", label: "Lawn Mowing" },
  { id: "weeding", label: "Weeding" },
  { id: "fertilization", label: "Fertilization" },
  { id: "landscaping", label: "Landscaping" },
  { id: "concrete", label: "Concrete service" },
];

const FREQUENCIES = [
  { id: "weekly", label: "Weekly Service ($35)", value: "Weekly Service ($35)" },
  { id: "biweekly", label: "Bi-Weekly Service ($40)", value: "Bi-Weekly Service ($40)" },
];

const REFERRALS = [
  "Friend/Family Referral",
  "Social Media",
  "Online Search",
  "Flyer",
  "Other",
];

export default function ServiceRequestForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    email: "",
    services: [] as string[],
    frequency: "",
    notes: "",
    referral: "",
  });

  const handleServiceToggle = (label: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(label)
        ? prev.services.filter((s) => s !== label)
        : [...prev.services, label],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
          email: formData.email || undefined,
          services: formData.services,
          frequency: formData.frequency || undefined,
          notes: formData.notes || undefined,
          referral: formData.referral || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong.");
        return;
      }

      setStatus("success");
      setFormData({
        name: "",
        phone: "",
        address: "",
        email: "",
        services: [],
        frequency: "",
        notes: "",
        referral: "",
      });
    } catch {
      setStatus("error");
      setErrorMessage("Failed to submit. Please try calling or emailing directly.");
    }
  };

  const inputClass =
    "w-full rounded border border-[#e5e2dc] bg-white px-4 py-3 text-[#2c2c2c] placeholder:text-[#9a9a9a] focus:border-[#2d4a3e] focus:outline-none focus:ring-1 focus:ring-[#2d4a3e]";
  const labelClass = "block text-sm font-medium text-white/90 mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className={labelClass}>
              Name <span className="text-white/60">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={inputClass}
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone Number <span className="text-white/60">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={inputClass}
              placeholder="(469) 555-1234"
            />
          </div>

          <div>
            <label htmlFor="address" className={labelClass}>
              Address <span className="text-white/60">*</span>
            </label>
            <input
              id="address"
              name="address"
              type="text"
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className={inputClass}
              placeholder="Street address, city, ZIP"
            />
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={inputClass}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className={labelClass}>
              Which services are you interested in?
            </label>
            <p className="mb-3 text-sm text-white/60">Select all that apply.</p>
            <div className="space-y-2">
              {SERVICES.map((s) => (
                <label key={s.id} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.services.includes(s.label)}
                    onChange={() => handleServiceToggle(s.label)}
                    className="h-4 w-4 rounded border-[#e5e2dc] text-[#2d4a3e] focus:ring-[#2d4a3e]"
                  />
                  <span className="text-white/90">{s.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className={labelClass}>
              How often would you like our lawn services?
            </label>
            <div className="space-y-2">
              {FREQUENCIES.map((f) => (
                <label key={f.id} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="frequency"
                    value={f.value}
                    checked={formData.frequency === f.value}
                    onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                    className="h-4 w-4 border-[#e5e2dc] text-[#2d4a3e] focus:ring-[#2d4a3e]"
                  />
                  <span className="text-white/90">{f.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="notes" className={labelClass}>
              Do you have any specific requests or notes about your lawn?
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className={`${inputClass} resize-y`}
              placeholder="e.g. pet-friendly products, gate code, access instructions..."
            />
          </div>

          <div>
            <label htmlFor="referral" className={labelClass}>
              How did you hear about us?
            </label>
            <select
              id="referral"
              name="referral"
              value={formData.referral}
              onChange={(e) => setFormData({ ...formData, referral: e.target.value })}
              className={inputClass}
            >
              <option value="">Select one...</option>
              {REFERRALS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {status === "error" && (
            <p className="rounded bg-red-900/40 px-4 py-2 text-sm text-red-100">
              {errorMessage}
            </p>
          )}

          {status === "success" && (
            <p className="rounded bg-white/10 px-4 py-2 text-white">
              Thanks! We received your request and will reach out soon.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded bg-white px-6 py-4 font-[family-name:var(--font-bebas)] text-lg tracking-wide text-[#2d4a3e] transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "loading" ? "Sending…" : "Submit Request"}
          </button>
    </form>
  );
}
