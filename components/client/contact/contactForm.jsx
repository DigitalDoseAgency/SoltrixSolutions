"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createContactAction } from "@/actions/contact";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "ServiceNow Upgrade",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const subjects = [
    "ServiceNow Upgrade",
    "Workflow Rescue",
    "Custom Portal",
    "General Inquiry",
  ];

  const processSubmit = async (dataToSubmit) => {
    setLoading(true);
    setError("");

    try {
      const formPayload = new FormData();
      formPayload.append("firstName", dataToSubmit.name || "");
      formPayload.append("email", dataToSubmit.email || "");
      formPayload.append("phone", dataToSubmit.phone || "");
      formPayload.append("message", dataToSubmit.message || "");
      formPayload.append("company", dataToSubmit.subject || "Contact Inquiry");

      const result = await createContactAction(formPayload);

      if (result?.success) {
        setSuccess(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "ServiceNow Upgrade",
          message: "",
        });
      } else {
        setError(result?.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await processSubmit(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="lg:col-span-7 bg-white/70 dark:bg-zinc-950/70 border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-xl rounded-[32px] p-8 sm:p-12 shadow-2xl relative">
      {success ? (
        <div className="py-12 text-center flex flex-col items-center justify-center">
          <p className="text-zinc-600 dark:text-zinc-400 max-w-sm sm:text-base leading-relaxed font-medium mb-8">
            Thank you for reaching out to Soltrix. One of our lead PPM and
            ServiceNow solutions architects will follow up with you shortly.
          </p>
          <Button
            variant="outline"
            onClick={() => setSuccess(false)}
            className="rounded-xl px-6 py-5 font-bold uppercase tracking-wider hover:scale-105 transition-transform cursor-pointer"
          >
            Send Another Message
          </Button>
        </div>
      ) : (
        <form
          key="form"
          onSubmit={handleSubmit}
          className="space-y-8 text-left"
        >
          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400  font-semibold">
              {error}
            </div>
          )}

          {/* Hidden Input for Selected Subject */}
          <input type="hidden" name="subject" value={formData.subject} />

          {/* User Name & Email split row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2 w-full">
              <label
                htmlFor="name"
                className="uppercase tracking-wider font-extrabold text-zinc-550 dark:text-zinc-450 "
              >
                Your Name <span className="text-orange-500">*</span>
              </label>
              <Input
                id="name"
                name="name"
                required
                placeholder="e.g. John Doe"
                value={formData.name}
                onChange={handleChange}
                className="border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 rounded-xl h-11 shadow-sm focus:ring-orange-500/20 dark:focus:ring-orange-500/10 text-zinc-900 dark:text-white placeholder:text-zinc-450"
              />
            </div>

            <div className="flex flex-col gap-2 w-full">
              <label
                htmlFor="email"
                className="uppercase tracking-wider font-extrabold text-zinc-555 dark:text-zinc-450 "
              >
                Corporate Email <span className="text-orange-500">*</span>
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="john@company.com"
                value={formData.email}
                onChange={handleChange}
                className="border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 rounded-xl h-11 shadow-sm focus:ring-orange-500/20 dark:focus:ring-orange-500/10 text-zinc-900 dark:text-white placeholder:text-zinc-450"
              />
            </div>
          </div>

          {/* Phone Number Field */}
          <div className="flex flex-col gap-2 w-full">
            <label
              htmlFor="phone"
              className="uppercase tracking-wider font-extrabold text-zinc-555 dark:text-zinc-450 "
            >
              Phone Number{" "}
              <span className="text-zinc-400 font-normal text-[11px]">
                (Optional)
              </span>
            </label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={handleChange}
              className="border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 rounded-xl h-11 shadow-sm focus:ring-orange-500/20 dark:focus:ring-orange-500/10 text-zinc-900 dark:text-white placeholder:text-zinc-450"
            />
          </div>

          {/* Interactive Inquiry Subject Selector (Clickable pill segments) */}
          <div className="flex flex-col gap-3.5">
            <label className="uppercase tracking-wider font-extrabold text-zinc-555 dark:text-zinc-450 ">
              Inquiry Subject <span className="text-orange-500">*</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {subjects.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, subject: sub }))
                  }
                  className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider  border transition-all duration-200 cursor-pointer ${
                    formData.subject === sub
                      ? "bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-500/15"
                      : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-650 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          {/* Message Area */}
          <div className="flex flex-col gap-2 w-full">
            <label
              htmlFor="message"
              className="uppercase tracking-wider font-extrabold text-zinc-555 dark:text-zinc-450 "
            >
              Project Description <span className="text-orange-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Tell us about your IT system bottlenecks, timelines, or ServiceNow upgrade requirements..."
              value={formData.message}
              onChange={handleChange}
              className="w-full rounded-xl border border-zinc-200 bg-white/50 px-3 py-2.5 outline-none transition-all placeholder:text-zinc-450 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-100 dark:focus:border-zinc-600 focus:ring-2 focus:ring-zinc-100/50 dark:focus:ring-zinc-900/50 "
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-xl font-bold uppercase tracking-wider shadow-lg hover:scale-102 active:scale-98 transition-all duration-200 gap-2 cursor-pointer"
          >
            <span>
              {loading ? "Sending Project Data..." : "Submit Inquiry"}
            </span>
            {!loading && <ArrowRight className="h-4 w-4" />}
          </Button>
        </form>
      )}
    </div>
  );
}
