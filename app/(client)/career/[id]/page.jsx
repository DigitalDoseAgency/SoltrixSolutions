"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getJobByIdAction } from "@/actions/job";
import ApplyModal from "@/components/client/career/ApplyModal";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  DollarSign,
  Sparkles,
  CheckCircle2,
  Share2,
  ShieldCheck,
  Award,
  Users,
  ArrowUpRight,
  Clock,
  Calendar,
} from "lucide-react";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params?.id;

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadJobData() {
      if (!jobId) return;
      setLoading(true);
      try {
        const res = await getJobByIdAction(jobId);
        if (res?.success && res.job) {
          setJob(res.job);
        } else {
          setJob(null);
        }
      } catch (err) {
        console.error("Error fetching job detail:", err);
        setJob(null);
      } finally {
        setLoading(false);
      }
    }
    loadJobData();
  }, [jobId]);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-600 dark:text-slate-400 font-medium">
          Loading job details...
        </p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-orange-500/10 text-orange-500 rounded-full flex items-center justify-center mb-4">
          <Briefcase className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
          Position Not Found
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-md mb-6">
          The job opening you are looking for may have been closed or removed.
        </p>
        <Link
          href="/career"
          className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Openings</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8 mt-14 font-sans">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Top Breadcrumbs / Back button */}
        <div className="flex items-center justify-between gap-6">
          <Link
            href="/career"
            className="inline-flex items-center gap-2  font-semibold text-slate-600 dark:text-slate-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Careers & Openings</span>
          </Link>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-orange-500/50 rounded-xl  font-semibold shadow-sm transition-all cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-orange-500" />
            <span>{copied ? "Link Copied!" : "Share Job"}</span>
          </button>
        </div>

        {/* Header Hero Card */}
        <header className="relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1 bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 rounded-full max-md:text-sm font-bold uppercase tracking-wider">
                  {job.department}
                </span>
                <span className="px-3.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-full max-md:text-sm font-semibold">
                  {job.type || "Full-time"}
                </span>
                {job.postedDate && (
                  <span className="max-md:text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Posted {job.postedDate}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                {job.title}
              </h1>

              {/* Meta Grid */}
              <div className="flex flex-wrap items-center gap-y-2.5 gap-x-6  text-slate-600 dark:text-slate-300 pt-1">
                <span className="flex items-center gap-1.5 font-medium">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Briefcase className="w-4 h-4 text-orange-500" />
                  {job.experience}
                </span>
                {job.salary && (
                  <span className="flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
                    <DollarSign className="w-4 h-4" />
                    {job.salary}
                  </span>
                )}
              </div>
            </div>

            {/* Apply CTA Button */}
            <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-3">
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-extrabold  rounded-2xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Content Layout (Main Info + Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column (8 cols): Description, Responsibilities, Skills */}
          <div className="lg:col-span-8 space-y-8">
            {/* Required Skills Section */}
            {Array.isArray(job.skills) && job.skills.length > 0 && (
              <section className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-orange-500" />
                  Required Technologies & Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 bg-orange-500/10 text-orange-600 dark:text-orange-400 font-semibold max-md:text-sm rounded-xl border border-orange-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Job Description */}
            <section className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-200 dark:border-slate-800">
                Role Overview & Job Description
              </h2>
              <div className="text-slate-700 dark:text-slate-300 leading-relaxed text-base whitespace-pre-line">
                {job.description ||
                  "No detailed description provided for this job opening."}
              </div>
            </section>

            {/* Key Responsibilities & Requirements fallback highlight */}
            <section className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-200 dark:border-slate-800">
                What We Look For in Candidates
              </h2>
              <ul className="space-y-3">
                {[
                  "Proven experience delivering high-impact solutions in enterprise environments.",
                  "Strong problem-solving abilities and passion for modern software architecture.",
                  "Collaborative mindset with excellent written and verbal communication skills.",
                  "Eagerness to continually learn new technologies, certifications, and frameworks.",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-slate-700 dark:text-slate-300  leading-relaxed"
                  >
                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Column (4 cols): Sticky Quick Overview & Perks */}
          <div className="lg:col-span-4 space-y-6 sticky top-34 self-start">
            {/* Quick Summary Card */}
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md space-y-5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-200 dark:border-slate-800">
                Job Overview
              </h3>

              <div className="space-y-4 max-md:text-sm sm:">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">
                    Department
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {job.department}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">
                    Location
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {job.location}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">
                    Experience
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {job.experience}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">
                    Employment Type
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {job.type || "Full-time"}
                  </span>
                </div>
                {job.salary && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">
                      Offered Compensation
                    </span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {job.salary}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-extrabold  rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Why Join Soltrix Highlight */}
            <div className="bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-transparent p-6 rounded-3xl border border-orange-500/20 space-y-4">
              <div className="flex items-center gap-2.5 text-orange-600 dark:text-orange-400 font-bold ">
                <ShieldCheck className="w-5 h-5" />
                <span>Why Build Your Career at Soltrix?</span>
              </div>
              <ul className="space-y-2 max-md:text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>100% Sponsored Certifications & Learning</span>
                </li>
                <li className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Fortune 500 Enterprise Projects</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Hybrid & Remote Flexibility</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <ApplyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        job={job}
      />
    </article>
  );
}
