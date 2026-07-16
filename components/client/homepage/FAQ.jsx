"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqIconColors = [
  "text-blue-500",
  "text-violet-500",
  "text-emerald-500",
  "text-pink-500",
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "How does Soltrix ensure a 99% success rate during ServiceNow upgrades?",
      a: "Through strict automated audit playbooks and sandbox verification environments. We identify custom dependency and old script conflicts before making any platform changes, eliminating post-deployment downtime risks."
    },
    {
      q: "Can Soltrix customize our Service Portal to look like modern consumer apps?",
      a: "Absolutely. We specialize in building responsive Service Portals utilizing custom widgets that match top-tier consumer aesthetics, making IT ordering as intuitive as standard e-commerce platforms."
    },
    {
      q: "Do you support migrations from legacy ITSM databases to ServiceNow?",
      a: "Yes. We manage end-to-end migrations from outdated systems into ServiceNow's clean system of record, preserving data relationships and verifying system query performance throughout."
    },
    {
      q: "What is your timeline for standard HR or IT workflow rescue operations?",
      a: "By leveraging pre-built low-code blueprints and our dedicated agile framework, we execute rescues in half the standard timeline. In high-stakes migrations, we successfully migrate users up to 10 days ahead of schedule."
    }
  ];

  return (
    <section className="bg-white py-20 dark:bg-zinc-955 border-b border-zinc-150 dark:border-zinc-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block text-blue-600 dark:text-blue-400 font-bold tracking-wider uppercase text-base"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-zinc-600 dark:text-zinc-400 text-lg"
          >
            Got questions about our ServiceNow rescue or automation services? We have answers.
          </motion.p>
        </div>

        {/* FAQs Accordion */}
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-white/40 dark:bg-zinc-900/20 backdrop-blur-sm"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none gap-4"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`h-6 w-6 shrink-0 ${faqIconColors[index]}`} />
                    <span className="font-extrabold text-zinc-900 dark:text-white text-lg">
                      {faq.q}
                    </span>
                  </div>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                    {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 text-zinc-600 dark:text-zinc-400 text-base leading-relaxed border-t border-zinc-100 dark:border-zinc-800/80">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
