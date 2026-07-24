"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OPEN_POSITIONS } from "./careerData";
import ApplyModal from "./ApplyModal";
import { Search, MapPin, Briefcase, Clock, DollarSign, Filter, Sparkles, ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function JobOpenings() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedExp, setSelectedExp] = useState("All");
  const [selectedLoc, setSelectedLoc] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  
  const [selectedJobForModal, setSelectedJobForModal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Extract unique departments, locations, types
  const departments = ["All", ...Array.from(new Set(OPEN_POSITIONS.map((j) => j.department)))];
  const locations = ["All", "Remote", "Hybrid", "On-site"];
  const experiences = ["All", "Mid-Level", "Senior", "Lead / Executive"];
  const types = ["All", "Full-time", "Contract"];

  // Filtering Logic
  const filteredJobs = OPEN_POSITIONS.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
      job.department.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept = selectedDept === "All" || job.department === selectedDept;
    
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
        : job.experience.toLowerCase().includes(selectedExp.toLowerCase());

    const matchesType = selectedType === "All" || job.type === selectedType;

    return matchesSearch && matchesDept && matchesLoc && matchesExp && matchesType;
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
    <section id="open-positions" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Gradient & Mesh Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-600/10 via-slate-900 to-slate-950 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-500/20 border border-orange-500/30 rounded-full text-xs font-bold text-orange-400 uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5" /> Global Opportunities
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
          >
            Explore Open <span className="text-orange-500">Positions</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg leading-relaxed"
          >
            Find your next career milestone. Filter by practice area, technology skill set, work model, or geographic preference.
          </motion.p>
        </div>

        {/* Filter Bar Controls */}
        <div className="bg-slate-800/80 backdrop-blur-md p-6 rounded-3xl border border-slate-700/80 shadow-2xl mb-12 space-y-4">
          
          {/* Top Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by job title, skill (e.g. React, ServiceNow, AWS), or department..."
              className="w-full pl-12 pr-4 py-3.5 bg-slate-900/90 border border-slate-700 rounded-2xl text-sm font-medium text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white bg-slate-800 px-2 py-1 rounded"
              >
                Clear
              </button>
            )}
          </div>

          {/* Select Dropdown Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Department */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Department
              </label>
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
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
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Experience Level
              </label>
              <select
                value={selectedExp}
                onChange={(e) => setSelectedExp(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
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
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Location Model
              </label>
              <select
                value={selectedLoc}
                onChange={(e) => setSelectedLoc(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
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
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Job Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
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
          <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-700/60">
            <div>
              Showing <strong className="text-orange-400 font-bold">{filteredJobs.length}</strong> available roles
            </div>
            {(searchTerm || selectedDept !== "All" || selectedExp !== "All" || selectedLoc !== "All" || selectedType !== "All") && (
              <button
                onClick={handleResetFilters}
                className="text-orange-400 hover:text-orange-300 font-semibold underline underline-offset-4 cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>

        </div>

        {/* Job Listings List */}
        {filteredJobs.length === 0 ? (
          <div className="py-16 text-center bg-slate-800/40 rounded-3xl border border-slate-800">
            <Filter className="w-12 h-12 text-slate-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No matching positions found</h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto mb-6">
              Try adjusting your search query or removing filter criteria to view available opportunities.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs rounded-xl shadow-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-800/60 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-slate-700/80 hover:border-orange-500/50 hover:bg-slate-800/90 shadow-xl transition-all duration-300 group flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                {/* Left Role Details */}
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded-full text-xs font-bold uppercase tracking-wider">
                      {job.department}
                    </span>
                    <span className="px-3 py-1 bg-slate-900 text-slate-300 border border-slate-700 rounded-full text-xs font-medium">
                      {job.type}
                    </span>
                    <span className="text-xs text-slate-500 ml-auto sm:ml-0">
                      Posted {job.postedDate}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-orange-400 transition-colors">
                    {job.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
                    {job.description}
                  </p>

                  {/* Badges & Meta */}
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-2 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-orange-400" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5 text-orange-400" /> {job.experience}
                    </span>
                    <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                      <DollarSign className="w-3.5 h-3.5" /> {job.salary}
                    </span>
                  </div>

                  {/* Required Skill Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 bg-slate-900 text-slate-300 rounded-md text-[11px] font-medium border border-slate-700/60"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Apply Trigger */}
                <div className="shrink-0 flex items-center lg:flex-col justify-between lg:justify-center gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-700/60">
                  <button
                    onClick={() => handleOpenApplyModal(job)}
                    className="w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-bold rounded-2xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 flex items-center justify-center gap-2 text-sm transition-all duration-300 group/btn"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>

      {/* Apply Modal */}
      <ApplyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        job={selectedJobForModal}
      />
    </section>
  );
}
