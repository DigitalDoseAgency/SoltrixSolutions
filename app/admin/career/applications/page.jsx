"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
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
  getAllJobApplicationsAction,
  updateJobApplicationStatusAction,
  deleteJobApplicationAction,
  getResumeDownloadAction,
} from "@/actions/jobapplication";
import DeleteConfirmModal from "@/components/admin/DeleteConfirmModal";
import {
  Loader2,
  Briefcase,
  Search,
  CheckCircle2,
  XCircle,
  Trash2,
  Clock,
  X,
  RefreshCw,
  Users,
  FileText,
  Download,
  Eye,
  Mail,
  Phone,
  Calendar,
  Link2,
  Award,
  ExternalLink,
} from "lucide-react";

export default function AdminJobApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Selected Application for Detail Modal
  const [selectedApp, setSelectedApp] = useState(null);
  const [deletingAppId, setDeletingAppId] = useState(null);
  const [deletingAppName, setDeletingAppName] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await getAllJobApplicationsAction();
      if (res?.success) {
        setApplications(res.applications || []);
      } else {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to load job applications.",
        });
      }
    } catch (err) {
      console.error("Error fetching applications:", err);
      setToast({
        show: true,
        type: "error",
        message: "An error occurred while fetching job applications.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    async function loadData() {
      try {
        const res = await getAllJobApplicationsAction();
        if (!ignore) {
          if (res?.success) {
            setApplications(res.applications || []);
          } else {
            setToast({
              show: true,
              type: "error",
              message: res?.error || "Failed to load job applications.",
            });
          }
        }
      } catch (err) {
        if (!ignore) {
          console.error("Error fetching applications:", err);
          setToast({
            show: true,
            type: "error",
            message: "An error occurred while fetching job applications.",
          });
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    loadData();
    return () => { ignore = true; };
  }, []);

  const handleStatusChange = async (appId, newStatus) => {
    try {
      const res = await updateJobApplicationStatusAction(appId, newStatus);
      if (res?.success) {
        setApplications((prev) =>
          prev.map((a) => ((a._id || a.id) === appId ? { ...a, status: newStatus } : a))
        );
        if (selectedApp && (selectedApp._id || selectedApp.id) === appId) {
          setSelectedApp((prev) => ({ ...prev, status: newStatus }));
        }
        setToast({
          show: true,
          type: "success",
          message: `Application marked as ${newStatus}`,
        });
      } else {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to update status.",
        });
      }
    } catch (err) {
      console.error("Error updating status:", err);
      setToast({
        show: true,
        type: "error",
        message: "Failed to update status.",
      });
    }
  };

  const handleOpenDeleteModal = (app) => {
    setDeletingAppId(app._id || app.id);
    setDeletingAppName(app.fullName ? `${app.fullName} (${app.jobTitle || "Applicant"})` : "Job Application");
  };

  const handleConfirmDelete = async () => {
    if (!deletingAppId) return;
    setIsDeleting(true);
    try {
      const res = await deleteJobApplicationAction(deletingAppId);
      if (res?.success) {
        setApplications((prev) =>
          prev.filter((a) => (a._id || a.id) !== deletingAppId)
        );
        if (selectedApp && (selectedApp._id || selectedApp.id) === deletingAppId) {
          setSelectedApp(null);
        }
        setToast({
          show: true,
          type: "success",
          message: "Job application deleted.",
        });
        setDeletingAppId(null);
      } else {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to delete application.",
        });
      }
    } catch (err) {
      console.error("Error deleting application:", err);
      setToast({
        show: true,
        type: "error",
        message: "Failed to delete application.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const base64ToBlob = (base64Data, defaultMime = "application/pdf") => {
    try {
      let mimeType = defaultMime;
      let base64 = base64Data;

      if (base64Data.startsWith("data:")) {
        const parts = base64Data.split(",");
        const mimeMatch = parts[0].match(/:(.*?);/);
        if (mimeMatch && mimeMatch[1]) {
          mimeType = mimeMatch[1];
        }
        base64 = parts[1] || "";
      }

      const cleanBase64 = base64.replace(/\s/g, "");
      const byteCharacters = atob(cleanBase64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      return new Blob([byteArray], { type: mimeType });
    } catch (e) {
      console.error("Error converting base64 to blob:", e);
      return null;
    }
  };

  const handleOpenResume = async (app) => {
    if (!app || !app.resumeData) {
      setToast({
        show: true,
        type: "error",
        message: "No resume file available for this candidate.",
      });
      return;
    }

    try {
      // If it's a direct public web URL or file path, open directly
      if (
        typeof app.resumeData === "string" &&
        (app.resumeData.startsWith("http://") ||
          app.resumeData.startsWith("https://") ||
          app.resumeData.startsWith("/uploads/"))
      ) {
        window.open(app.resumeData, "_blank", "noopener,noreferrer");
        return;
      }

      const res = await getResumeDownloadAction(app.resumeData);
      if (!res?.success || !res?.dataUrl) {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to retrieve resume file.",
        });
        return;
      }

      // Convert Base64 data URL to Blob and open in new browser tab
      const blob = base64ToBlob(res.dataUrl);
      if (!blob) {
        throw new Error("Failed to decode binary file bytes.");
      }

      const blobUrl = window.URL.createObjectURL(blob);
      window.open(blobUrl, "_blank");

      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 30000);
    } catch (err) {
      console.error("Error opening resume in new tab:", err);
      setToast({
        show: true,
        type: "error",
        message: "Failed to open resume file in new tab.",
      });
    }
  };

  // Filtered Applications
  const filteredApps = applications.filter((a) => {
    const matchesStatus =
      statusFilter === "all" ? true : a.status === statusFilter;

    const term = searchQuery.toLowerCase();
    const matchesSearch =
      !term ||
      (a.fullName && a.fullName.toLowerCase().includes(term)) ||
      (a.email && a.email.toLowerCase().includes(term)) ||
      (a.phone && a.phone.toLowerCase().includes(term)) ||
      ((a.job?.title || a.jobTitle) && (a.job?.title || a.jobTitle).toLowerCase().includes(term)) ||
      ((a.job?.department || a.department) && (a.job?.department || a.department).toLowerCase().includes(term));

    return matchesStatus && matchesSearch;
  });

  const totalApps = applications.length;
  const pendingApps = applications.filter((a) => a.status === "Pending").length;
  const shortlistedApps = applications.filter((a) => a.status === "Shortlisted").length;
  const hiredApps = applications.filter((a) => a.status === "Hired").length;
  const rejectedApps = applications.filter((a) => a.status === "Rejected").length;

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Hired":
        return "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800";
      case "Shortlisted":
        return "bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800";
      case "Rejected":
        return "bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800";
      default:
        return "bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Submenu Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <Link
          href="/admin/career"
          className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Briefcase className="w-4 h-4 text-orange-500" />
          <span>Job Openings</span>
        </Link>
        <Link
          href="/admin/career/applications"
          className="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl bg-orange-500 text-white shadow-xs flex items-center gap-2"
        >
          <Users className="w-4 h-4" />
          <span>Job Applications</span>
        </Link>
      </div>

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2.5">
          <Users className="h-7 w-7 text-orange-500" />
          <span>Job Applications & Applicants</span>
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm">
          Review applicant profiles, evaluate candidate submissions, and download attached resumes.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
        <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Total
              </p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                {totalApps}
              </h3>
            </div>
            <div className="p-3 rounded-2xl bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400">
              <Users className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Pending
              </p>
              <h3 className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
                {pendingApps}
              </h3>
            </div>
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Shortlisted
              </p>
              <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
                {shortlistedApps}
              </h3>
            </div>
            <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Hired
              </p>
              <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                {hiredApps}
              </h3>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
              <Award className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-rose-600 dark:text-rose-400">
                Rejected
              </p>
              <h3 className="text-2xl font-bold text-rose-600 dark:text-rose-400 mt-1">
                {rejectedApps}
              </h3>
            </div>
            <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400">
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
            {["all", "Pending", "Shortlisted", "Hired", "Rejected"].map((tab) => (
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

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Search candidate, email, job..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Applications Table */}
      <Card className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-zinc-50 dark:bg-zinc-900/80 border-b border-zinc-200 dark:border-zinc-800">
              <TableRow>
                <TableHead className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Candidate Name & Contact
                </TableHead>
                <TableHead className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Position Applied
                </TableHead>
                <TableHead className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Notice Period & Info
                </TableHead>
                <TableHead className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Resume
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
                    colSpan={6}
                    className="px-6 py-12 text-center text-zinc-500 dark:text-zinc-400"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin text-orange-500" />
                      <span>Loading job applications from database...</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : filteredApps.length > 0 ? (
                filteredApps.map((app) => {
                  const keyId = app._id || app.id;
                  const formattedDate = app.createdAt
                    ? new Date(app.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Recently";

                  return (
                    <TableRow
                      key={keyId}
                      className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/50 transition-colors"
                    >
                      {/* Candidate Name & Contact */}
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-zinc-900 dark:text-white text-sm">
                            {app.fullName}
                          </span>
                          <span className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1 mt-0.5">
                            <Mail className="w-3 h-3 text-zinc-400" />
                            {app.email}
                          </span>
                          <span className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1 mt-0.5">
                            <Phone className="w-3 h-3 text-zinc-400" />
                            {app.phone}
                          </span>
                        </div>
                      </TableCell>

                      {/* Position Applied */}
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-orange-600 dark:text-orange-400 text-xs">
                            {app.job?.title || app.jobTitle}
                          </span>
                          {(app.job?.department || app.department) && (
                            <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5">
                              {app.job?.department || app.department}
                            </span>
                          )}
                          <span className="text-[11px] text-zinc-400 mt-1">
                            Applied {formattedDate}
                          </span>
                        </div>
                      </TableCell>

                      {/* Notice Period & Info */}
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-col text-xs text-zinc-600 dark:text-zinc-300">
                          <span className="font-semibold">
                            Notice: {app.noticePeriod || "Immediate"}
                          </span>
                          <span className="text-zinc-500 dark:text-zinc-400 mt-0.5">
                            Gender: {app.gender || "N/A"}
                          </span>
                        </div>
                      </TableCell>

                      {/* Resume */}
                      <TableCell className="px-6 py-4">
                        {app.resumeData ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleOpenResume(app)}
                            className="h-8 text-xs gap-1.5 cursor-pointer border-orange-200 dark:border-orange-900 text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/40"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>View Resume</span>
                          </Button>
                        ) : (
                          <span className="text-xs text-zinc-400 italic">
                            No file
                          </span>
                        )}
                      </TableCell>

                      {/* Status Selector */}
                      <TableCell className="px-6 py-4">
                        <select
                          value={app.status || "Pending"}
                          onChange={(e) => handleStatusChange(keyId, e.target.value)}
                          className={`px-2.5 py-1 rounded-full text-xs font-bold border cursor-pointer focus:outline-none transition-all ${getStatusBadgeClass(
                            app.status || "Pending"
                          )}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Hired">Hired</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 cursor-pointer gap-1"
                            onClick={() => setSelectedApp(app)}
                          >
                            <Eye className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-300" />
                            <span>View</span>
                          </Button>

                          <Button
                            variant="destructive"
                            size="sm"
                            className="h-8 cursor-pointer"
                            onClick={() => handleOpenDeleteModal(app)}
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
                    colSpan={6}
                    className="px-6 py-12 text-center text-zinc-400 dark:text-zinc-500"
                  >
                    No job applications match your filter or search query.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Candidate Application Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div
            className="relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl max-w-2xl w-full flex flex-col overflow-hidden text-zinc-900 dark:text-white my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center text-lg">
                  {selectedApp.fullName?.charAt(0).toUpperCase() || "A"}
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white leading-none">
                    {selectedApp.fullName}
                  </h3>
                  <p className="text-xs text-orange-600 dark:text-orange-400 font-semibold mt-1">
                    Applied for: {selectedApp.job?.title || selectedApp.jobTitle}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedApp(null)}
                className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-sm">
              {/* Status & Change bar */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Application Status
                  </span>
                  <div className="mt-1">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadgeClass(
                        selectedApp.status || "Pending"
                      )}`}
                    >
                      {selectedApp.status || "Pending"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-500 font-semibold">Change to:</span>
                  {["Pending", "Shortlisted", "Hired", "Rejected"].map((st) => (
                    <button
                      key={st}
                      onClick={() =>
                        handleStatusChange(selectedApp._id || selectedApp.id, st)
                      }
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg cursor-pointer transition-colors ${
                        selectedApp.status === st
                          ? "bg-orange-600 text-white"
                          : "bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-orange-100 dark:hover:bg-orange-950/40"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Personal Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
                  <span className="text-xs text-zinc-400 font-bold block uppercase mb-1">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${selectedApp.email}`}
                    className="text-orange-600 dark:text-orange-400 font-semibold hover:underline flex items-center gap-1.5"
                  >
                    <Mail className="w-4 h-4" />
                    {selectedApp.email}
                  </a>
                </div>

                <div className="p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
                  <span className="text-xs text-zinc-400 font-bold block uppercase mb-1">
                    Phone Number
                  </span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-zinc-400" />
                    {selectedApp.phone}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
                  <span className="text-xs text-zinc-400 font-bold block uppercase mb-1">
                    Gender & DOB
                  </span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-zinc-400" />
                    {selectedApp.gender || "N/A"} • DOB: {selectedApp.dateOfBirth || "N/A"}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
                  <span className="text-xs text-zinc-400 font-bold block uppercase mb-1">
                    Notice Period
                  </span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-orange-500" />
                    {selectedApp.noticePeriod || "Immediate"}
                  </span>
                </div>
              </div>

              {/* LinkedIn Link */}
              {selectedApp.linkedin && (
                <div className="p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
                  <span className="text-xs text-zinc-400 font-bold block uppercase mb-1">
                    LinkedIn Profile
                  </span>
                  <a
                    href={selectedApp.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1.5"
                  >
                    <Link2 className="w-4 h-4" />
                    {selectedApp.linkedin}
                  </a>
                </div>
              )}

              {/* Resume Download Box */}
              <div className="p-4 rounded-2xl bg-orange-50/60 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-orange-500 text-white">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white text-sm">
                      {selectedApp.resumeName || "Candidate Resume"}
                    </h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Attached resume file
                    </p>
                  </div>
                </div>

                <Button
                  onClick={() => handleOpenResume(selectedApp)}
                  className="bg-orange-600 hover:bg-orange-500 text-white font-bold cursor-pointer gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Resume in New Tab</span>
                </Button>
              </div>

              {/* Cover Letter / Notes */}
              {selectedApp.coverLetter && (
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Cover Letter / Candidate Notes
                  </h4>
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap text-sm leading-relaxed">
                    {selectedApp.coverLetter}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-end">
              <Button
                variant="outline"
                onClick={() => setSelectedApp(null)}
                className="cursor-pointer"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={!!deletingAppId}
        title="Delete Job Application?"
        description="Are you sure you want to delete this job application? All candidate records will be permanently removed."
        itemName={deletingAppName}
        confirmLabel="Yes, Delete"
        loading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingAppId(null)}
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
