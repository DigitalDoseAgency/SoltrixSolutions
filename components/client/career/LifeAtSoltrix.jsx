"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { LIFE_GALLERY } from "./careerData";
import { Sparkles, Maximize2, Tag } from "lucide-react";

const CATEGORIES = ["All", "Office Life", "Events & Workshops", "Celebrations", "CSR & Wellness"];

export default function LifeAtSoltrix() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeImageModal, setActiveImageModal] = useState(null);

  const filteredGallery = activeCategory === "All"
    ? LIFE_GALLERY
    : LIFE_GALLERY.filter((item) => item.category === activeCategory);

  return (
    <section id="life-at-soltrix" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-50 border border-orange-200/60 rounded-full text-xs font-bold text-orange-600 uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5" /> Inside Soltrix
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Life at <span className="text-orange-500">Soltrix</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base sm:text-lg leading-relaxed"
          >
            From intense technical hackathons and global client summits to festive retreats and community mentorship, take a peek into our dynamic company culture.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/20"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Gallery */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[260px]">
          <AnimatePresence>
            {filteredGallery.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`relative rounded-3xl overflow-hidden shadow-lg border border-slate-100 group cursor-pointer ${item.span}`}
                onClick={() => setActiveImageModal(item)}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Hover Maximize Button */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-75 transition-all duration-300">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/80 backdrop-blur-sm rounded-full text-[11px] font-bold text-white uppercase tracking-wider mb-2">
                    <Tag className="w-3 h-3" /> {item.category}
                  </span>
                  <h3 className="text-lg font-bold text-white leading-snug group-hover:text-orange-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Lightbox for Image Detail */}
        <AnimatePresence>
          {activeImageModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl"
              >
                <button
                  onClick={() => setActiveImageModal(null)}
                  className="absolute top-4 right-4 z-20 w-10 h-10 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full flex items-center justify-center transition-colors"
                >
                  ✕
                </button>
                
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={activeImageModal.image}
                    alt={activeImageModal.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6 text-white">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">
                    {activeImageModal.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1 mb-2">
                    {activeImageModal.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {activeImageModal.description}
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
