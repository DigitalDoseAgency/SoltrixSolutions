"use client";

import React, { useState, useEffect } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Toast from "@/components/ui/toast";
import {
  getAllJobsAction,
  createJobAction,
  updateJobAction,
  deleteJobAction,
} from "@/actions/job";
import Link from "next/link";
import DeleteConfirmModal from "@/components/admin/DeleteConfirmModal";
import {
  Loader2,
  Briefcase,
  Plus,
  Search,
  CheckCircle2,
  XCircle,
  Trash2,
  Edit,
  MapPin,
  X,
  Sparkles,
  RefreshCw,
  Users,
} from "lucide-react";

export default function AdminCareerPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all' | 'active' | 'closed'
  const [selectedDept, setSelectedDept] = useState("all");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingJobId, setDeletingJobId] = useState(null);
  const [deletingJobTitle, setDeletingJobTitle] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    department: "",
    location: "",
    experience: "Mid-Level (3+ Yrs)",
    type: "Full-time",
    salary: "",
    postedDate: "Just posted",
    skills: "",
    description: "",
    status: "active",
  });

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await getAllJobsAction();
      if (res?.success) {
        setJobs(res.jobs || []);
      } else {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to load job postings from database.",
        });
      }
    } catch (err) {
      console.error("Error fetching jobs:", err);
      setToast({
        show: true,
        type: "error",
        message: "An error occurred while fetching job postings.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    async function loadData() {
      try {
        const res = await getAllJobsAction();
        if (!ignore) {
          if (res?.success) {
            setJobs(res.jobs || []);
          } else {
            setToast({
              show: true,
              type: "error",
              message: res?.error || "Failed to load job postings.",
            });
          }
        }
      } catch (err) {
        if (!ignore) {
          console.error("Error fetching jobs:", err);
          setToast({
            show: true,
            type: "error",
            message: "An error occurred while fetching job postings.",
          });
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    loadData();
    return () => {
      ignore = true;
    };
  }, []);

  const handleOpenAddModal = () => {
    setEditingJob(null);
    setFormData({
      title: "",
      department: "ServiceNow Practice",
      location: "Remote",
      experience: "Senior (5+ Yrs)",
      type: "Full-time",
      salary: "$120k - $150k",
      postedDate: "Just posted",
      skills: "JavaScript, React, ServiceNow",
      description: "",
      status: "active",
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title || "",
      department: job.department || "",
      location: job.location || "",
      experience: job.experience || "Mid-Level",
      type: job.type || "Full-time",
      salary: job.salary || "",
      postedDate: job.postedDate || "Recently",
      skills: Array.isArray(job.skills)
        ? job.skills.join(", ")
        : job.skills || "",
      description: job.description || "",
      status: job.status || "active",
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingJob(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (editingJob) {
        // Update Job
        const jobId = editingJob._id || editingJob.id;
        const res = await updateJobAction(jobId, formData);
        if (res?.success) {
          setJobs((prev) =>
            prev.map((j) => ((j._id || j.id) === jobId ? res.job : j)),
          );
          setToast({
            show: true,
            type: "success",
            message: "Job posting updated successfully!",
          });
          handleCloseModal();
        } else {
          setToast({
            show: true,
            type: "error",
            message: res?.error || "Failed to update job posting.",
          });
        }
      } else {
        // Create Job
        const res = await createJobAction(formData);
        if (res?.success) {
          setJobs((prev) => [res.job, ...prev]);
          setToast({
            show: true,
            type: "success",
            message: "Job posting created successfully!",
          });
          handleCloseModal();
        } else {
          setToast({
            show: true,
            type: "error",
            message: res?.error || "Failed to create job posting.",
          });
        }
      }
    } catch (err) {
      console.error("Error submitting job form:", err);
      setToast({
        show: true,
        type: "error",
        message: "An error occurred while saving the job posting.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenDeleteModal = (job) => {
    setDeletingJobId(job._id || job.id);
    setDeletingJobTitle(job.title || "Job Posting");
  };

  const handleConfirmDelete = async () => {
    if (!deletingJobId) return;
    setIsDeleting(true);
    try {
      const res = await deleteJobAction(deletingJobId);
      if (res?.success) {
        setJobs((prev) => prev.filter((j) => (j._id || j.id) !== deletingJobId));
        setToast({
          show: true,
          type: "success",
          message: "Job posting deleted successfully.",
        });
        setDeletingJobId(null);
      } else {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to delete job posting.",
        });
      }
    } catch (err) {
      console.error("Error deleting job:", err);
      setToast({
        show: true,
        type: "error",
        message: "Failed to delete job posting.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleStatus = async (job) => {
    const jobId = job._id || job.id;
    const nextStatus = job.status === "active" ? "closed" : "active";
    try {
      const res = await updateJobAction(jobId, { status: nextStatus });
      if (res?.success) {
        setJobs((prev) =>
          prev.map((j) =>
            (j._id || j.id) === jobId ? { ...j, status: nextStatus } : j,
          ),
        );
        setToast({
          show: true,
          type: "success",
          message: `Job marked as ${nextStatus}!`,
        });
      } else {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to toggle status.",
        });
      }
    } catch (err) {
      console.error("Error toggling status:", err);
    }
  };

  // Departments List for filtering
  const departments = Array.from(
    new Set(jobs.map((j) => j.department).filter(Boolean)),
  );

  // Filtered Jobs
  const filteredJobs = jobs.filter((j) => {
    const matchesStatus =
      statusFilter === "all" ? true : (j.status || "active") === statusFilter;

    const matchesDept =
      selectedDept === "all" ? true : j.department === selectedDept;

    const term = searchQuery.toLowerCase();
    const matchesSearch =
      !term ||
      (j.title && j.title.toLowerCase().includes(term)) ||
      (j.department && j.department.toLowerCase().includes(term)) ||
      (j.location && j.location.toLowerCase().includes(term)) ||
      (Array.isArray(j.skills) &&
        j.skills.some((s) => s.toLowerCase().includes(term)));

    return matchesStatus && matchesDept && matchesSearch;
  });

  const totalJobs = jobs.length;
  const activeJobs = jobs.filter(
    (j) => (j.status || "active") === "active",
  ).length;
  const closedJobs = jobs.filter((j) => j.status === "closed").length;

  return (
    <div className="space-y-6">
      {/* Submenu Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <Link
          href="/admin/career"
          className="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl bg-orange-500 text-white shadow-xs flex items-center gap-2"
        >
          <Briefcase className="w-4 h-4" />
          <span>Job Openings</span>
        </Link>
        <Link
          href="/admin/career/applications"
          className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Users className="w-4 h-4 text-orange-500" />
          <span>Job Applications</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2.5">
            <Briefcase className="h-7 w-7 text-orange-500" />
            <span>Career & Job Openings CMS</span>
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm">
            Manage open positions, career opportunities, and requirements on the
            public careers portal.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={handleOpenAddModal}
            className="bg-orange-600 hover:bg-orange-500 text-white font-bold cursor-pointer gap-2 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Opening</span>
          </Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Total Job Openings
              </p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                {totalJobs}
              </h3>
            </div>
            <div className="p-3 rounded-2xl bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400">
              <Briefcase className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Active Listings
              </p>
              <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                {activeJobs}
              </h3>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Closed / Archived
              </p>
              <h3 className="text-2xl font-bold text-zinc-600 dark:text-zinc-400 mt-1">
                {closedJobs}
              </h3>
            </div>
            <div className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
              <XCircle className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
            {["all", "active", "closed"].map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl capitalize transition-colors cursor-pointer ${
                  statusFilter === tab
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {/* Department Filter */}
            {departments.length > 0 && (
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="w-full sm:w-48 px-3 py-1.5 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
              >
                <option value="all">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            )}

            {/* Search Box */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Search job title, skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Jobs Table */}
      <Card className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-zinc-50 dark:bg-zinc-900/80 border-b border-zinc-200 dark:border-zinc-800">
              <TableRow>
                <TableHead className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Role & Department
                </TableHead>
                <TableHead className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Location & Type
                </TableHead>
                <TableHead className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Experience & Salary
                </TableHead>
                <TableHead className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Status
                </TableHead>
                <TableHead className="px-6 py-3.5 text-right text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="px-6 py-12 text-center text-zinc-500 dark:text-zinc-400"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin text-orange-500" />
                      <span>Loading job postings from database...</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : filteredJobs.length > 0 ? (
                filteredJobs.map((job) => {
                  const keyId = job._id || job.id;
                  const isActive = (job.status || "active") === "active";
                  return (
                    <TableRow
                      key={keyId}
                      className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/50 transition-colors"
                    >
                      {/* Title & Department */}
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-zinc-900 dark:text-white text-sm">
                            {job.title}
                          </span>
                          <span className="text-xs text-orange-600 dark:text-orange-400 font-semibold mt-0.5">
                            {job.department}
                          </span>
                        </div>
                      </TableCell>

                      {/* Location & Type */}
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-col text-xs text-zinc-600 dark:text-zinc-300">
                          <span className="flex items-center gap-1 font-medium">
                            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center mt-1 px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 font-semibold text-[11px] w-fit">
                            {job.type}
                          </span>
                        </div>
                      </TableCell>

                      {/* Experience & Salary */}
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-col text-xs text-zinc-600 dark:text-zinc-300">
                          <span className="font-medium">{job.experience}</span>
                          {job.salary && (
                            <span className="text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                              {job.salary}
                            </span>
                          )}
                        </div>
                      </TableCell>

                      {/* Status */}
                      <TableCell className="px-6 py-4">
                        <button
                          onClick={() => handleToggleStatus(job)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border cursor-pointer transition-all ${
                            isActive
                              ? "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800"
                              : "bg-zinc-100 text-zinc-600 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700"
                          }`}
                        >
                          {isActive ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Active</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3 h-3" />
                              <span>Closed</span>
                            </>
                          )}
                        </button>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 cursor-pointer gap-1"
                            onClick={() => handleOpenEditModal(job)}
                          >
                            <Edit className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </Button>

                          <Button
                            variant="destructive"
                            size="sm"
                            className="h-8 cursor-pointer"
                            onClick={() => handleOpenDeleteModal(job)}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="px-6 py-12 text-center text-zinc-400 dark:text-zinc-500"
                  >
                    No job openings match your search or filter.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modal Dialog for Add / Edit Job */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div
            className="relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl max-w-2xl w-full flex flex-col overflow-hidden text-zinc-900 dark:text-white my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center font-bold">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white leading-none">
                    {editingJob ? "Edit Job Opening" : "Create New Job Opening"}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    Fill in role requirements to publish on Soltrix Careers.
                  </p>
                </div>
              </div>

              <button
                onClick={handleCloseModal}
                className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form
              onSubmit={handleSubmitForm}
              className="p-6 space-y-4 max-h-[75vh] overflow-y-auto"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Title */}
                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-1">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g. Senior ServiceNow Developer"
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                  />
                </div>

                {/* Department */}
                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-1">
                    Department *
                  </label>
                  <input
                    type="text"
                    name="department"
                    required
                    value={formData.department}
                    onChange={handleInputChange}
                    placeholder="e.g. ServiceNow Practice"
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Location */}
                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. Hybrid / New York or Remote"
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                  />
                </div>

                {/* Experience Level */}
                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-1">
                    Experience Level *
                  </label>
                  <input
                    type="text"
                    name="experience"
                    required
                    value={formData.experience}
                    onChange={handleInputChange}
                    placeholder="e.g. Senior (5+ Yrs)"
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Type */}
                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-1">
                    Job Type *
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium cursor-pointer"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Part-time">Part-time</option>
                  </select>
                </div>

                {/* Salary */}
                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-1">
                    Salary Range
                  </label>
                  <input
                    type="text"
                    name="salary"
                    value={formData.salary}
                    onChange={handleInputChange}
                    placeholder="e.g. $130k - $165k"
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-1">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium cursor-pointer"
                  >
                    <option value="active">Active (Open)</option>
                    <option value="closed">Closed / Archived</option>
                  </select>
                </div>
              </div>

              {/* Skills */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-1">
                  Required Skills (comma separated)
                </label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleInputChange}
                  placeholder="e.g. ServiceNow ITSM, JavaScript, REST APIs"
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-1">
                  Job Description / Role Overview
                </label>
                <textarea
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the role responsibilities, team environment, and candidate expectations..."
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium resize-none"
                />
              </div>

              {/* Modal Footer Actions */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-zinc-200 dark:border-zinc-800">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCloseModal}
                  className="cursor-pointer"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="bg-orange-600 hover:bg-orange-500 text-white font-bold cursor-pointer gap-2 disabled:opacity-75"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>
                        {editingJob ? "Save Changes" : "Publish Job Opening"}
                      </span>
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={!!deletingJobId}
        title="Delete Job Opening?"
        description="Are you sure you want to delete this job posting? This action cannot be undone."
        itemName={deletingJobTitle}
        confirmLabel="Yes, Delete"
        loading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingJobId(null)}
      />

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />
    </div>
  );
}
