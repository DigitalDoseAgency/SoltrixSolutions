"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getAllJobsAction } from "@/actions/job";
import {
  Sparkles,
  ArrowUpRight,
  MapPin,
  Briefcase,
  Clock,
} from "lucide-react";

export default function JobOpenings() {
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    async function fetchJobsFromDb() {
      try {
        const res = await getAllJobsAction();
        if (res?.success && Array.isArray(res.jobs)) {
          const activeJobs = res.jobs.filter(
            (j) => (j.status || "active") === "active"
          );
          setPositions(activeJobs);
        } else {
          setPositions([]);
        }
      } catch (err) {
        console.error("Failed to fetch jobs from DB in JobOpenings:", err);
        setPositions([]);
      }
    }
    fetchJobsFromDb();
  }, []);

  return (
    <section id="open-positions" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-500/10 border border-orange-500/20 rounded-full font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest text-xs">
            <Sparkles className="w-3.5 h-3.5" /> Global Opportunities
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
            Explore Open <span className="text-orange-500">Positions</span>
          </h2>

          <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed">
            Find your next career milestone and explore available opportunities at Soltrix.
          </p>
        </div>

        {/* Job Listings Cards Grid */}
        {positions.length === 0 ? (
          <div className="py-16 text-center bg-zinc-50 dark:bg-zinc-900/40 rounded-3xl border border-zinc-200 dark:border-zinc-800">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
              No open positions currently available
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
              Check back soon for new career opportunities.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {positions.map((job, idx) => (
              <Link
                key={job._id || job.id || `job-${idx}`}
                href={`/career/${job._id || job.id}`}
                className="group relative bg-white dark:bg-zinc-900/80 backdrop-blur-md p-6 sm:p-7 rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 hover:border-orange-500/50 hover:bg-zinc-50/50 dark:hover:bg-zinc-900 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
              >
                {/* Accent Top Glow Line */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="space-y-4">
                  {/* Department & Type Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
                      {job.department || "Engineering"}
                    </span>
                    {job.type && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
                        {job.type}
                      </span>
                    )}
                  </div>

                  {/* Job Title */}
                  <h3 className="text-xl font-extrabold text-zinc-900 dark:text-white group-hover:text-orange-500 transition-colors duration-200 leading-snug line-clamp-2">
                    {job.title}
                  </h3>

                  {/* Metadata Row: Location & Experience */}
                  <div className="space-y-2 pt-1 border-t border-zinc-100 dark:border-zinc-800/60 text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                    {job.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                        <span className="truncate">{job.location}</span>
                      </div>
                    )}
                    {job.experience && (
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{job.experience}</span>
                      </div>
                    )}
                  </div>

                  {/* Skills tags if present */}
                  {Array.isArray(job.skills) && job.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {job.skills.slice(0, 3).map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/60"
                        >
                          {skill}
                        </span>
                      ))}
                      {job.skills.length > 3 && (
                        <span className="px-1.5 py-0.5 text-[10px] font-bold text-zinc-400">
                          +{job.skills.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Bottom Row / CTA */}
                <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                  <span className="text-xs font-bold text-orange-500 group-hover:text-orange-600 transition-colors uppercase tracking-wider">
                    View Position
                  </span>
                  <div className="w-8 h-8 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
