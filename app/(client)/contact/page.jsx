"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Mail, 
  MapPin, 
  Phone, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles,
  CheckCircle,
  MessageSquare,
  Globe
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "ServiceNow Upgrade",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const subjects = [
    "ServiceNow Upgrade",
    "Workflow Rescue",
    "Custom Portal",
    "General Inquiry"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate premium submit delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "ServiceNow Upgrade", message: "" });
    }, 1200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 overflow-hidden font-sans relative">
      
      {/* 1. Background Grid & Ambient Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] z-0" />
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <section className="relative z-10 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          {/* Header Block */}
          <div className="max-w-3xl mb-16 sm:mb-24 text-left">
            <motion.div 
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-orange-500/20 bg-orange-500/5 text-orange-600 dark:text-orange-400  font-black uppercase tracking-wider mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles className="h-4 w-4" />
              <span>Get In Touch</span>
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-6xl font-black text-zinc-900 dark:text-white tracking-tight uppercase leading-none mb-6"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              Start your <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-400 bg-clip-text text-transparent">project</span>
            </motion.h1>
            
            <motion.p 
              className="text-base sm:text-lg text-zinc-650 dark:text-zinc-400 max-w-2xl leading-relaxed font-medium"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              Send us a message and our technical architecture team will reach out within 24 hours to schedule a diagnostic review.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Contact details (Card-less, typographical list) */}
            <motion.div 
              className="lg:col-span-5 space-y-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              
              {/* Contact Nodes */}
              <div className="space-y-8">
                <motion.div className="flex gap-4 items-start group" variants={fadeInUp}>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 transition-all duration-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-base">Email Us</h3>
                    <p className="text-zinc-500 dark:text-zinc-400  mt-1">Our team replies within 24 hours.</p>
                    <a href="mailto:info@soltrix.com" className="text-orange-500 hover:text-orange-600 dark:text-orange-400 dark:hover:text-orange-300  font-bold block mt-2 transition-colors">
                      info@soltrix.com
                    </a>
                  </div>
                </motion.div>

                <motion.div className="flex gap-4 items-start group" variants={fadeInUp}>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 transition-all duration-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-base">Call Support</h3>
                    <p className="text-zinc-500 dark:text-zinc-400  mt-1">Speak directly with an architect.</p>
                    <a href="tel:+18005550199" className="text-zinc-900 dark:text-white  font-bold block mt-2 hover:text-orange-500 transition-colors">
                      +1 (800) 555-0199
                    </a>
                  </div>
                </motion.div>

                <motion.div className="flex gap-4 items-start group" variants={fadeInUp}>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 transition-all duration-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-base">Headquarters</h3>
                    <p className="text-zinc-500 dark:text-zinc-400  mt-1">Visit our main workspace.</p>
                    <p className="text-zinc-700 dark:text-zinc-300  font-semibold mt-2 leading-relaxed">
                      100 Pine Street, Suite 1200<br />
                      San Francisco, CA 94111
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Minimal Trust Stats row */}
              <motion.div 
                className="pt-8 border-t border-zinc-150 dark:border-zinc-900 grid grid-cols-2 gap-6"
                variants={fadeInUp}
              >
                <div className="flex gap-2.5 items-start">
                  <ShieldCheck className="h-5 w-5 text-orange-500 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white  leading-none">99% Success</h4>
                    <p className="text-[11px] text-zinc-450 mt-1 leading-normal">On workflow rescue tasks.</p>
                  </div>
                </div>
                
                <div className="flex gap-2.5 items-start">
                  <Clock className="h-5 w-5 text-orange-500 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white  leading-none">Fast Diagnostic</h4>
                    <p className="text-[11px] text-zinc-450 mt-1 leading-normal">Response in &lt; 24 hours.</p>
                  </div>
                </div>
              </motion.div>

            </motion.div>

            {/* Right Column: Glassmorphic Contact Form */}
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
                    <p className="text-zinc-600 dark:text-zinc-400 max-w-sm  sm:text-base leading-relaxed font-medium mb-8">
                      Thank you for reaching out to Soltrix. One of our lead PPM and ServiceNow solutions architects will follow up with you shortly.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setSuccess(false)}
                      className="rounded-xl px-6 py-5  font-bold uppercase tracking-wider hover:scale-105 transition-transform"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit} 
                    className="space-y-8 text-left"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    
                    {/* User Name & Email split row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2 w-full">
                        <label htmlFor="name" className=" uppercase tracking-wider font-extrabold text-zinc-550 dark:text-zinc-450">
                          Your Name <span className="text-orange-500">*</span>
                        </label>
                        <Input
                          id="name"
                          name="name"
                          required
                          placeholder="e.g. John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          className="border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 rounded-xl h-11  shadow-sm focus:ring-orange-500/20 dark:focus:ring-orange-500/10 text-zinc-900 dark:text-white placeholder:text-zinc-450"
                        />
                      </div>
                      
                      <div className="flex flex-col gap-2 w-full">
                        <label htmlFor="email" className=" uppercase tracking-wider font-extrabold text-zinc-555 dark:text-zinc-450">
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
                          className="border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 rounded-xl h-11  shadow-sm focus:ring-orange-500/20 dark:focus:ring-orange-500/10 text-zinc-900 dark:text-white placeholder:text-zinc-450"
                        />
                      </div>
                    </div>

                    {/* Interactive Inquiry Subject Selector (Clickable pill segments) */}
                    <div className="flex flex-col gap-3.5">
                      <label className=" uppercase tracking-wider font-extrabold text-zinc-555 dark:text-zinc-450">
                        Inquiry Subject <span className="text-orange-500">*</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {subjects.map((sub) => (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, subject: sub }))}
                            className={`px-4 py-2 rounded-xl  font-bold uppercase tracking-wider border transition-all duration-200 ${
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
                      <label htmlFor="message" className=" uppercase tracking-wider font-extrabold text-zinc-555 dark:text-zinc-450">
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
                        className="w-full rounded-xl border border-zinc-200 bg-white/50 px-3 py-2.5 outline-none transition-all placeholder:text-zinc-450  focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-100 dark:focus:border-zinc-600 focus:ring-2 focus:ring-zinc-100/50 dark:focus:ring-zinc-900/50"
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-xl font-bold uppercase tracking-wider  shadow-lg hover:scale-102 active:scale-98 transition-all duration-200 gap-2 cursor-pointer"
                    >
                      <span>{isSubmitting ? "Sending Project Data..." : "Submit Inquiry"}</span>
                      {!isSubmitting && <ArrowRight className="h-4 w-4" />}
                    </Button>

                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

          </div>

        </div>
      </section>

    </div>
  );
}
