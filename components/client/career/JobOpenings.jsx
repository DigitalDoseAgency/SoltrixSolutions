"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getAllJobsAction } from "@/actions/job";
import {
  Search,
  Filter,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export default function JobOpenings() {
  const [positions, setPositions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedExp, setSelectedExp] = useState("All");
  const [selectedLoc, setSelectedLoc] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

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

  // Extract unique departments, locations, types
  const departments = [
    "All",
    ...Array.from(new Set(positions.map((j) => j.department).filter(Boolean))),
  ];
  const locations = ["All", "Remote", "Hybrid", "On-site"];
  const experiences = ["All", "Mid-Level", "Senior", "Lead / Executive"];
  const types = ["All", "Full-time", "Contract"];

  // Filtering Logic
  const filteredJobs = positions.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (Array.isArray(job.skills) &&
        job.skills.some((s) =>
          s.toLowerCase().includes(searchTerm.toLowerCase())
        )) ||
      job.department.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept =
      selectedDept === "All" || job.department === selectedDept;

    const matchesLoc =
      selectedLoc === "All"
        ? true
        : selectedLoc === "Remote"
          ? job.location.toLowerCase().includes("remote")
          : selectedLoc === "Hybrid"
            ? job.location.toLowerCase().includes("hybrid")
            : job.location.toLowerCase().includes("on-site");

    const matchesExp =
      selectedExp === "All"
        ? true
        : (job.experience || "")
            .toLowerCase()
            .includes(selectedExp.toLowerCase());

    const matchesType = selectedType === "All" || job.type === selectedType;

    return (
      matchesSearch && matchesDept && matchesLoc && matchesExp && matchesType
    );
  });

  const handleOpenApplyModal = (job) => {
    setSelectedJobForModal(job);
    setIsModalOpen(true);
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedDept("All");
    setSelectedExp("All");
    setSelectedLoc("All");
    setSelectedType("All");
  };

  return (
    <section
      id="open-positions"
      className="py-24 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-500/10 border border-orange-500/20 rounded-full font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> Global Opportunities
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Explore Open <span className="text-orange-500">Positions</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
            Find your next career milestone. Filter by practice area, technology
            skill set, work model, or geographic preference.
          </p>
        </div>

        {/* Filter Bar Controls */}
        <div className="bg-slate-50/90 dark:bg-slate-800/80 backdrop-blur-md p-6 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-xl mb-12 space-y-4">
          {/* Top Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by job title, skill (e.g. React, ServiceNow, AWS), or department..."
              className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 rounded-2xl font-medium text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Select Dropdown Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Department */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Department
              </label>
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d === "All" ? "All Departments" : d}
                  </option>
                ))}
              </select>
            </div>

            {/* Experience */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Experience Level
              </label>
              <select
                value={selectedExp}
                onChange={(e) => setSelectedExp(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {experiences.map((e) => (
                  <option key={e} value={e}>
                    {e === "All" ? "All Experience Levels" : e}
                  </option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Location Model
              </label>
              <select
                value={selectedLoc}
                onChange={(e) => setSelectedLoc(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {locations.map((l) => (
                  <option key={l} value={l}>
                    {l === "All" ? "All Locations" : l}
                  </option>
                ))}
              </select>
            </div>

            {/* Employment Type */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Job Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {types.map((t) => (
                  <option key={t} value={t}>
                    {t === "All" ? "All Employment Types" : t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filter Status Bar */}
          <div className="flex flex-wrap items-center justify-between text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-700/60">
            <div>
              Showing{" "}
              <strong className="text-orange-600 dark:text-orange-400 font-bold">
                {filteredJobs.length}
              </strong>{" "}
              available roles
            </div>
            {(searchTerm ||
              selectedDept !== "All" ||
              selectedExp !== "All" ||
              selectedLoc !== "All" ||
              selectedType !== "All") && (
              <button
                onClick={handleResetFilters}
                className="text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 font-semibold underline underline-offset-4 cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>
        </div>

        {/* Job Listings List */}
        {filteredJobs.length === 0 ? (
          <div className="py-16 text-center bg-slate-50 dark:bg-slate-800/40 rounded-3xl border border-slate-200 dark:border-slate-800">
            <Filter className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              No matching positions found
            </h3>
            <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6">
              Try adjusting your search query or removing filter criteria to
              view available opportunities.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredJobs.map((job, idx) => (
              <Link
                key={job._id || job.id || `job-${idx}`}
                href={`/career/${job._id || job.id}`}
                className="group relative bg-slate-50/80 dark:bg-slate-900/60 backdrop-blur-md p-6 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-orange-500/50 hover:bg-white dark:hover:bg-slate-850 shadow-sm hover:shadow-xl transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer"
              >
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-2">
                  {job.title}
                </h3>
                <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm">
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
