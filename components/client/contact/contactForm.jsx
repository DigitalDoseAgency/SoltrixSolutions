"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const subjects = [
    "ServiceNow Upgrade",
    "Workflow Rescue",
    "Custom Portal",
    "General Inquiry",
  ];

  const processSubmit = async (payload) => {
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await createContactAction(payload);
      if (res?.success) {
        setSuccess(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "ServiceNow Upgrade",
          message: "",
        });
      } else {
        setErrorMsg(res?.error || "Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await processSubmit(formData);
  };

  const handleFormAction = async (formDataPayload) => {
    if (formDataPayload && typeof formDataPayload.get === "function") {
      const nameVal = formDataPayload.get("name") || formData.name;
      const emailVal = formDataPayload.get("email") || formData.email;
      const phoneVal = formDataPayload.get("phone") || formData.phone;
      const subjectVal = formDataPayload.get("subject") || formData.subject;
      const messageVal = formDataPayload.get("message") || formData.message;

      await processSubmit({
        name: nameVal,
        email: emailVal,
        phone: phoneVal,
        subject: subjectVal,
        message: messageVal,
      });
    } else {
      await processSubmit(formData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <motion.div
      className="lg:col-span-7 bg-white/70 dark:bg-zinc-950/70 border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-xl rounded-[32px] p-8 sm:p-12 shadow-2xl relative"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="py-12 text-center flex flex-col items-center justify-center"
          >
            <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mb-6">
              <CheckCircle className="h-12 w-12" />
            </div>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight mb-3">
              Message Sent Successfully!
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-sm sm:text-base leading-relaxed font-medium mb-8">
              Thank you for reaching out to Soltrix. One of our lead PPM and ServiceNow solutions architects will follow up with you shortly.
            </p>
            <Button
              variant="outline"
              onClick={() => setSuccess(false)}
              className="rounded-xl px-6 py-5 font-bold uppercase tracking-wider hover:scale-105 transition-transform cursor-pointer"
            >
              Send Another Message
            </Button>
          </motion.div>
        ) : (
          <form
            key="form"
            onSubmit={handleSubmit}
            action={handleFormAction}
            className="space-y-8 text-left"
          >
            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            {/* Hidden Input for Selected Subject */}
            <input type="hidden" name="subject" value={formData.subject} />

            {/* User Name & Email split row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2 w-full">
                <label htmlFor="name" className="uppercase tracking-wider font-extrabold text-zinc-550 dark:text-zinc-450 text-xs">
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
                <label htmlFor="email" className="uppercase tracking-wider font-extrabold text-zinc-555 dark:text-zinc-450 text-xs">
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
              <label htmlFor="phone" className="uppercase tracking-wider font-extrabold text-zinc-555 dark:text-zinc-450 text-xs">
                Phone Number <span className="text-zinc-400 font-normal text-[11px]">(Optional)</span>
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
              <label className="uppercase tracking-wider font-extrabold text-zinc-555 dark:text-zinc-450 text-xs">
                Inquiry Subject <span className="text-orange-500">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {subjects.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, subject: sub }))}
                    className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider text-xs border transition-all duration-200 cursor-pointer ${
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
              <label htmlFor="message" className="uppercase tracking-wider font-extrabold text-zinc-555 dark:text-zinc-450 text-xs">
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
                className="w-full rounded-xl border border-zinc-200 bg-white/50 px-3 py-2.5 outline-none transition-all placeholder:text-zinc-450 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-100 dark:focus:border-zinc-600 focus:ring-2 focus:ring-zinc-100/50 dark:focus:ring-zinc-900/50 text-sm"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-xl font-bold uppercase tracking-wider shadow-lg hover:scale-102 active:scale-98 transition-all duration-200 gap-2 cursor-pointer"
            >
              <span>{isSubmitting ? "Sending Project Data..." : "Submit Inquiry"}</span>
              {!isSubmitting && <ArrowRight className="h-4 w-4" />}
            </Button>
          </form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
