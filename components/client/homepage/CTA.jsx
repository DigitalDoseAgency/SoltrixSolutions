"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createCTAContactAction } from "@/actions/contact";
import { ArrowRight, Send, CheckCircle2 } from "lucide-react";

export default function CTA() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    marketingConsent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.company
    ) {
      alert("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        company: formData.company,
      };
      const res = await createCTAContactAction(payload);
      if (res?.success) {
        setSubmitted(true);
      } else {
        alert(res?.error || "Failed to submit. Please try again.");
      }
    } catch (err) {
      console.error("Error submitting CTA form:", err);
      alert("An unexpected error occurred. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 2. Want to Stay Connected Section - FULL SCREEN WIDTH */}
      <section
        id="contact-section"
        className="w-full py-16 lg:py-24 bg-zinc-950 relative overflow-hidden border-y border-zinc-900"
      >
        {/* Animated Tech Mesh Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a15_1px,transparent_1px),linear-gradient(to_bottom,#27272a15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        {/* Animated Floating Ambient Glowing Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            x: [0, 50, -20, 0],
            y: [0, -30, 20, 0],
            opacity: [0.2, 0.45, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-orange-500/25 to-amber-500/10 blur-[130px] rounded-full pointer-events-none"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -40, 30, 0],
            y: [0, 35, -25, 0],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-20 right-10 w-[450px] h-[450px] bg-gradient-to-tl from-amber-500/20 to-orange-600/15 blur-[120px] rounded-full pointer-events-none"
        />

        {/* Top Animated Shimmer Border Line */}
        <motion.div
          animate={{ opacity: [0.4, 0.8, 0.4], scaleX: [0.95, 1.05, 0.95] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent pointer-events-none"
        />

        <div className="mx-auto px-6 lg:px-16  relative z-10">
          {submitted ? (
            <div className="bg-zinc-900/60 border border-zinc-800 backdrop-blur-xl rounded-3xl p-10 text-center max-w-2xl mx-auto shadow-2xl">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-500 border border-orange-500/20 mb-4">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h4 className="text-3xl font-black text-white mb-3">
                Thank You for Subscribing!
              </h4>
              <p className="text-zinc-400 text-base font-medium leading-relaxed">
                You have successfully subscribed to the Soltrix newsletter feed.
                We will keep you updated.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Left Column */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase leading-[1.05]">
                    Want to Stay
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500">
                      Connected?
                    </span>
                  </h3>

                  <p className="mt-6 text-zinc-400 font-medium text-base sm:text-lg leading-relaxed">
                    Subscribe here to stay up to date on the technologies
                    defining today and shaping tomorrow.
                  </p>
                </div>
              </div>

              {/* Right Column - Ultra-Attractive Glass Form Card */}
              <form
                onSubmit={handleSubmit}
                className="lg:col-span-7 bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/50 relative overflow-hidden group hover:border-zinc-700/80 transition-all duration-500"
              >
                {/* Top card accent glowing gradient line */}
                <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-zinc-400 mb-2">
                        First Name{" "}
                        <span className="text-orange-500 ml-0.5">*</span>
                      </label>
                      <Input
                        type="text"
                        required
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            firstName: e.target.value,
                          })
                        }
                        className="border-zinc-800/80 bg-zinc-950/60 text-white rounded-xl placeholder:text-zinc-600 h-12 shadow-sm focus:bg-zinc-950 focus:border-orange-500/70 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200  font-medium hover:border-zinc-700/80"
                      />
                    </div>
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-zinc-400 mb-2">
                        Last Name{" "}
                        <span className="text-orange-500 ml-0.5">*</span>
                      </label>
                      <Input
                        type="text"
                        required
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                        className="border-zinc-800/80 bg-zinc-950/60 text-white rounded-xl placeholder:text-zinc-600 h-12 shadow-sm focus:bg-zinc-950 focus:border-orange-500/70 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200  font-medium hover:border-zinc-700/80"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-zinc-400 mb-2">
                        Business Email{" "}
                        <span className="text-orange-500 ml-0.5">*</span>
                      </label>
                      <Input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="border-zinc-800/80 bg-zinc-950/60 text-white rounded-xl placeholder:text-zinc-600 h-12 shadow-sm focus:bg-zinc-950 focus:border-orange-500/70 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200  font-medium hover:border-zinc-700/80"
                      />
                    </div>
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-zinc-400 mb-2">
                        Company{" "}
                        <span className="text-orange-500 ml-0.5">*</span>
                      </label>
                      <Input
                        type="text"
                        required
                        placeholder="Company"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        className="border-zinc-800/80 bg-zinc-950/60 text-white rounded-xl placeholder:text-zinc-600 h-12 shadow-sm focus:bg-zinc-950 focus:border-orange-500/70 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200  font-medium hover:border-zinc-700/80"
                      />
                    </div>
                  </div>

                  {/* Consent Checkbox */}
                  <div className="flex items-start gap-3 pt-2">
                    <input
                      type="checkbox"
                      id="marketingConsent"
                      required
                      checked={formData.marketingConsent}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          marketingConsent: e.target.checked,
                        })
                      }
                      className="h-4.5 w-4.5 rounded border-zinc-700/80 bg-zinc-950 text-orange-500 focus:ring-orange-500/30 accent-orange-500 mt-0.5 cursor-pointer shrink-0 transition-transform active:scale-95"
                    />
                    <label
                      htmlFor="marketingConsent"
                      className="sm:text-sm text-zinc-400 select-none cursor-pointer leading-relaxed"
                    >
                      Yes, you can email me and process my data for marketing
                      purposes.{" "}
                      <Link
                        href="/privacy-statement"
                        className="text-orange-400 hover:text-orange-300 font-semibold underline underline-offset-4 decoration-orange-500/40 hover:decoration-orange-400 transition-colors"
                      >
                        Learn more
                      </Link>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 flex justify-end">
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto gap-2.5 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-400 hover:to-amber-400 text-white rounded-xl font-bold sm:text-sm uppercase tracking-wider px-8 py-6 shadow-lg shadow-orange-500/20 hover:shadow-xl hover:shadow-orange-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 border border-white/10"
                    >
                      <span>{submitting ? "Submitting..." : "Submit"}</span>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* 3. Lower Banner Section */}
      <section className="bg-zinc-50 py-16 dark:bg-zinc-950/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Animated Border Beam Outer Track */}
          <div className="relative rounded-3xl p-[2px] overflow-hidden group shadow-xl">
            {/* Animated Rotating Border Light Beam (Only visible along the 2px border outline) */}
            <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#f97316_25%,#f59e0b_50%,transparent_55%)]" />

            {/* Inner Content Card with Clean Solid Background */}
            <div className="relative rounded-[22px] bg-white dark:bg-zinc-900 p-8 sm:p-12 text-center">
              <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl leading-none text-zinc-900 dark:text-white">
                  Find Out How Soltrix Can Help You
                </h2>
                <p className="mt-4 text-zinc-650 dark:text-zinc-400 text-lg sm:text-xl max-w-xl">
                  We design the smart, automated workflows that keep your
                  business moving forward. Let us rescue your implementation.
                </p>
                <div className="mt-8">
                  <Link href="/contact">
                    <Button
                      size="lg"
                      className="bg-orange-600 text-white hover:bg-orange-500 hover:scale-105 active:scale-95 transition-all text-base font-bold shadow-lg gap-2 py-6 px-8 rounded-2xl"
                    >
                      <span>Contact us</span>
                      <ArrowRight className="h-5 w-5 text-white" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
