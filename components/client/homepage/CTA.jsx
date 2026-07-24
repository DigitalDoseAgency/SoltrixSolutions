"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createContactAction } from "@/actions/contact";
import { ArrowRight, Sparkles, TrendingUp, Cpu } from "lucide-react";

export default function CTA() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    marketingConsent: false
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.company) {
      alert("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      await createContactAction(formData);
      setSubmitted(true);
    } catch (err) {
      console.error("Error submitting CTA form:", err);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>

      {/* 2. Want to Stay Connected Section - FULL SCREEN WIDTH */}
      <section 
        id="contact-section" 
        className="w-full py-16 bg-black border-y border-zinc-900"
      >
        <div className="mx-auto px-6 lg:px-16">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-md rounded-2xl p-8 text-center max-w-3xl mx-auto"
            >
              <h4 className="text-2xl font-bold text-white mb-2">
                Thank You for Subscribing!
              </h4>
              <p className="text-zinc-300 text-base font-medium">
                You have successfully subscribed to the Soltrix newsletter feed. We will keep you updated.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Column */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-4xl sm:text-5xl font-black text-white tracking-tight uppercase leading-none">
                    Want to Stay<br />Connected?
                  </h3>
                  <p className="mt-6 text-zinc-400 font-medium leading-relaxed max-w-sm">
                    Subscribe here to stay up to date on the technologies defining today and shaping tomorrow.
                  </p>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-300 font-bold mb-2">
                      First Name *
                    </label>
                    <Input
                      type="text"
                      required
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="border-zinc-800 bg-zinc-900/50 text-white rounded-xl placeholder:text-zinc-500 h-12 shadow-sm focus:bg-zinc-900/90 focus:border-zinc-700 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-300 font-bold mb-2">
                      Last Name *
                    </label>
                    <Input
                      type="text"
                      required
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="border-zinc-800 bg-zinc-900/50 text-white rounded-xl placeholder:text-zinc-500 h-12 shadow-sm focus:bg-zinc-900/90 focus:border-zinc-700 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-300 font-bold mb-2">
                      Business Email *
                    </label>
                    <Input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="border-zinc-800 bg-zinc-900/50 text-white rounded-xl placeholder:text-zinc-500 h-12 shadow-sm focus:bg-zinc-900/90 focus:border-zinc-700 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-300 font-bold mb-2">
                      Company *
                    </label>
                    <Input
                      type="text"
                      required
                      placeholder="Company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="border-zinc-800 bg-zinc-900/50 text-white rounded-xl placeholder:text-zinc-500 h-12 shadow-sm focus:bg-zinc-900/90 focus:border-zinc-700 transition-colors"
                    />
                  </div>
                </div>

                {/* Consent Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="marketingConsent"
                    required
                    checked={formData.marketingConsent}
                    onChange={(e) => setFormData({ ...formData, marketingConsent: e.target.checked })}
                    className="h-5 w-5 rounded border-zinc-700 bg-zinc-900 text-white focus:ring-zinc-900 mt-1 cursor-pointer shrink-0"
                  />
                  <label htmlFor="marketingConsent" className="text-zinc-400 select-none cursor-pointer leading-tight">
                    Yes, you can email me and process my data for marketing purposes. <Link href="/privacy" className="text-orange-400 hover:text-orange-300 hover:underline">Learn more</Link>
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-6">                  
                  {/* Submit Button aligned right on desktop */}
                  <div className="ml-auto w-full sm:w-auto">
                    <Button 
                      type="submit" 
                      className="w-full sm:w-auto gap-2 bg-white text-zinc-950 hover:bg-zinc-100 rounded-xl font-bold text-lg uppercase tracking-wider px-8 py-6 shadow-md hover:scale-102 active:scale-98 transition-all duration-200"
                    >
                      <span>Submit</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 3. Lower Banner Section */}
      <section className="bg-zinc-50 py-16 dark:bg-zinc-950/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-gradient-to-tr from-orange-50/50 to-amber-50/40 dark:from-zinc-900/60 dark:to-zinc-950/40 border border-orange-200 dark:border-zinc-800/80 p-8 sm:p-12 text-center relative overflow-hidden shadow-xl"
          >
            {/* Deco patterns */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.05)_0,transparent_60%)] pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl leading-none text-zinc-900 dark:text-white">
                Find Out How Soltrix Can Help You
              </h2>
              <p className="mt-4 text-zinc-650 dark:text-zinc-400 text-lg sm:text-xl max-w-xl">
                We design the smart, automated workflows that keep your business moving forward. Let us rescue your implementation.
              </p>
              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="bg-orange-600 text-white hover:bg-orange-500 hover:scale-105 active:scale-95 transition-all text-base font-bold shadow-lg gap-2 py-6 px-8 rounded-2xl">
                    <span>Contact us</span>
                    <ArrowRight className="h-5 w-5 text-white" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
