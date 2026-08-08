"use client";

import { useState, useEffect } from "react";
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
  getAllContactsAction,
  updateContactStatusAction,
  deleteContactAction,
} from "@/actions/contact";
import DeleteConfirmModal from "@/components/admin/DeleteConfirmModal";
import {
  Loader2,
  Mail,
  User,
  Search,
  CheckCircle2,
  Clock,
  Trash2,
  Eye,
  MessageSquare,
  X,
  ExternalLink,
  Inbox,
  Building2,
  Phone,
  Tag,
} from "lucide-react";

export default function ContactQueriesAdminPage() {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all' | 'unread' | 'read' | 'resolved'
  const [tagFilter, setTagFilter] = useState("all"); // 'all' | 'contactus' | 'ctaform'
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [deletingQueryId, setDeletingQueryId] = useState(null);
  const [deletingQueryName, setDeletingQueryName] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const headers = [
    "Sender",
    "Source",
    "Subject",
    "Message / Details",
    "Date",
    "Status",
    "Actions",
  ];

  const fetchQueries = async () => {
    setLoading(true);
    try {
      const res = await getAllContactsAction();
      if (res?.success) {
        setQueries(res.queries || []);
      } else {
        setToast({
          show: true,
          type: "error",
          message:
            res?.error || "Failed to load contact queries from database.",
        });
      }
    } catch (err) {
      console.error("Error fetching contact queries:", err);
      setToast({
        show: true,
        type: "error",
        message: "An error occurred while fetching contact queries.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchQueries();
  }, []);

  const handleStatusChange = async (queryId, nextStatus) => {
    try {
      const res = await updateContactStatusAction(queryId, nextStatus);
      if (res?.success) {
        setQueries((prev) =>
          prev.map((q) =>
            (q._id || q.id) === queryId ? { ...q, status: nextStatus } : q,
          ),
        );
        if (
          selectedQuery &&
          (selectedQuery._id || selectedQuery.id) === queryId
        ) {
          setSelectedQuery((prev) => ({ ...prev, status: nextStatus }));
        }
        setToast({
          show: true,
          type: "success",
          message: `Query marked as ${nextStatus}!`,
        });
      } else {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to update query status.",
        });
      }
    } catch (err) {
      console.error("Error updating status:", err);
      setToast({
        show: true,
        type: "error",
        message: "Failed to update query status in database.",
      });
    }
  };

  const handleOpenDeleteModal = (query) => {
    setDeletingQueryId(query._id || query.id);
    setDeletingQueryName(
      query.name ? `${query.name} (${query.email})` : query.email || "Contact Query",
    );
  };

  const handleConfirmDelete = async () => {
    if (!deletingQueryId) return;
    setIsDeleting(true);
    try {
      const res = await deleteContactAction(deletingQueryId);
      if (res?.success) {
        setQueries((prev) => prev.filter((q) => (q._id || q.id) !== deletingQueryId));
        if (
          selectedQuery &&
          (selectedQuery._id || selectedQuery.id) === deletingQueryId
        ) {
          setSelectedQuery(null);
        }
        setToast({
          show: true,
          type: "success",
          message: "Contact query deleted successfully.",
        });
        setDeletingQueryId(null);
      } else {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to delete contact query.",
        });
      }
    } catch (err) {
      console.error("Error deleting query:", err);
      setToast({
        show: true,
        type: "error",
        message: "Failed to delete contact query from database.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const openQueryDetail = (query) => {
    setSelectedQuery(query);
    if (query.status === "unread") {
      handleStatusChange(query._id || query.id, "read");
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  const getStatusBadge = (status) => {
    const s = (status || "").toLowerCase();
    switch (s) {
      case "unread":
        return "bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-300 dark:border-amber-800 font-bold";
      case "read":
        return "bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border-blue-300 dark:border-blue-800 font-semibold";
      case "resolved":
        return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800 font-semibold";
      case "archived":
        return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700";
      default:
        return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400";
    }
  };

  const getTagBadge = (tag) => {
    const t = (tag || "").toLowerCase();
    if (t === "ctaform") {
      return "bg-orange-100 text-orange-800 dark:bg-orange-950/80 dark:text-orange-300 border-orange-300 dark:border-orange-800 font-semibold";
    }
    if (t === "contactus") {
      return "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800 font-semibold";
    }
    if (t === "demorequest") {
      return "bg-purple-100 text-purple-800 dark:bg-purple-950/80 dark:text-purple-300 border-purple-300 dark:border-purple-800 font-semibold";
    }
    return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700";
  };

  // Filter & Search Logic
  const filteredQueries = queries.filter((q) => {
    const matchesStatus =
      statusFilter === "all"
        ? true
        : (q.status || "").toLowerCase() === statusFilter;

    const matchesTag =
      tagFilter === "all"
        ? true
        : (q.tag || "").toLowerCase() === tagFilter.toLowerCase();

    const term = searchQuery.toLowerCase();
    const matchesSearch =
      !term ||
      (q.name && q.name.toLowerCase().includes(term)) ||
      (q.email && q.email.toLowerCase().includes(term)) ||
      (q.subject && q.subject.toLowerCase().includes(term)) ||
      (q.company && q.company.toLowerCase().includes(term)) ||
      (q.tag && q.tag.toLowerCase().includes(term)) ||
      (q.message && q.message.toLowerCase().includes(term));

    return matchesStatus && matchesTag && matchesSearch;
  });

  const totalQueries = queries.length;
  const unreadCount = queries.filter(
    (q) => (q.status || "").toLowerCase() === "unread",
  ).length;
  const resolvedCount = queries.filter(
    (q) => (q.status || "").toLowerCase() === "resolved",
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Contact Queries & Inquiries
          </h1>
          <p className=" text-zinc-500 dark:text-zinc-400 mt-1">
            Review and respond to client inquiries received through your website
            contact forms.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={fetchQueries}
          disabled={loading}
          className="cursor-pointer gap-2"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Inbox className="w-4 h-4" />
          )}
          Refresh Inbox
        </Button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className=" font-medium text-zinc-500 dark:text-zinc-400">
                Total Inquiries
              </p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                {totalQueries}
              </h3>
            </div>
            <div className="p-3 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
              <MessageSquare className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className=" font-medium text-amber-600 dark:text-amber-400">
                Unread Queries
              </p>
              <h3 className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
                {unreadCount}
              </h3>
            </div>
            <div className="p-3 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className=" font-medium text-emerald-600 dark:text-emerald-400">
                Resolved Queries
              </p>
              <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                {resolvedCount}
              </h3>
            </div>
            <div className="p-3 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <CardContent className="px-4 py-3 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Status Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto bg-zinc-100 dark:bg-zinc-800/60 p-1 rounded-xl">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 px-2 select-none">
                Status:
              </span>
              {["all", "unread", "read", "resolved"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg capitalize transition-all cursor-pointer ${
                    statusFilter === tab
                      ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs"
                      : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-700/60"
                  }`}
                >
                  {tab}
                  {tab === "unread" && unreadCount > 0 && (
                    <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] bg-amber-500 text-white font-bold">
                      {unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Tag / Source Filter */}
            <div className="flex items-center gap-1 overflow-x-auto bg-zinc-100 dark:bg-zinc-800/60 p-1 rounded-xl">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 px-2 select-none flex items-center gap-1">
                <Tag className="w-3 h-3 text-orange-500" />
                Source:
              </span>
              {[
                { label: "All", value: "all" },
                { label: "Contact Form", value: "contactus" },
                { label: "CTA Form", value: "ctaform" },
                { label: "Demo Request", value: "demorequest" },
              ].map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTagFilter(t.value)}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    tagFilter === t.value
                      ? "bg-orange-600 text-white font-bold shadow-xs"
                      : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-700/60"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search Box */}
          <div className="relative w-full xl:w-72 shrink-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Search sender, email, subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Queries Table */}
      <Card className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-zinc-50 dark:bg-zinc-900/80 border-b border-zinc-200 dark:border-zinc-800">
              <TableRow>
                {headers.map((head, idx) => (
                  <TableHead
                    key={idx}
                    className="px-6 py-3.5 text-left  font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                  >
                    {head}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell
                    colSpan={headers.length}
                    className="px-6 py-12 text-center text-zinc-500 dark:text-zinc-400"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin text-orange-500" />
                      <span>Loading contact queries...</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : filteredQueries.length > 0 ? (
                filteredQueries.map((query) => {
                  const keyId = query._id || query.id;
                  const isUnread =
                    (query.status || "").toLowerCase() === "unread";
                  return (
                    <TableRow
                      key={keyId}
                      className={`hover:bg-zinc-50/70 dark:hover:bg-zinc-900/50 transition-colors ${
                        isUnread
                          ? "bg-amber-50/30 dark:bg-amber-950/10 font-medium"
                          : ""
                      }`}
                    >
                      {/* Sender Info */}
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-zinc-900 dark:text-white">
                            {query.name}
                          </span>
                          <span className="text-xs text-zinc-500 dark:text-zinc-400">
                            {query.email}
                          </span>
                          {query?.company && (
                            <span className="text-xs font-semibold text-orange-600 dark:text-orange-400 mt-0.5">
                              {query.company}
                            </span>
                          )}
                          {query?.phone && (
                            <span className="text-xs text-zinc-400 dark:text-zinc-500">
                              {query.phone}
                            </span>
                          )}
                        </div>
                      </TableCell>

                      {/* Source Tag */}
                      <TableCell className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs border ${getTagBadge(
                            query.tag,
                          )}`}
                        >
                          {query.tag === "CTAForm"
                            ? "CTA Form"
                            : query.tag === "ContactUs"
                              ? "Contact Form"
                              : query.tag === "DemoRequest"
                                ? "Demo Request"
                                : query.tag || "General"}
                        </span>
                      </TableCell>

                      {/* Subject */}
                      <TableCell className="px-6 py-4 max-w-[180px] truncate font-medium text-zinc-800 dark:text-zinc-200 text-sm">
                        {query?.subject || "-"}
                      </TableCell>

                      {/* Message / Details */}
                      <TableCell className="px-6 py-4 max-w-xs truncate text-sm text-zinc-600 dark:text-zinc-400">
                        {query?.message || "-"}
                      </TableCell>

                      {/* Date */}
                      <TableCell className="px-6 py-4  text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                        {formatDate(query.createdAt)}
                      </TableCell>

                      {/* Status Badge */}
                      <TableCell className="px-6 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5  border capitalize ${getStatusBadge(
                            query.status,
                          )}`}
                        >
                          {query.status || "unread"}
                        </span>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="px-6 py-4 flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 cursor-pointer gap-1"
                          onClick={() => openQueryDetail(query)}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </Button>

                        {query.status !== "resolved" ? (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 cursor-pointer  border-emerald-300 text-emerald-700 dark:border-emerald-800 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
                            onClick={() =>
                              handleStatusChange(keyId, "resolved")
                            }
                          >
                            Resolve
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 cursor-pointer "
                            onClick={() => handleStatusChange(keyId, "read")}
                          >
                            Unresolve
                          </Button>
                        )}

                        <Button
                          variant="destructive"
                          size="sm"
                          className="h-8 cursor-pointer"
                          onClick={() => handleOpenDeleteModal(q)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={headers.length}
                    className="px-6 py-12 text-center text-zinc-400 dark:text-zinc-500"
                  >
                    No contact queries match your search or filter.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Query Detail Modal */}
      {selectedQuery && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div
            className="relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl max-w-2xl w-full flex flex-col overflow-hidden text-zinc-900 dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
              <div className="flex items-center gap-3">
                <span
                  className={`px-3 py-0.5  font-semibold rounded-full border capitalize ${getStatusBadge(
                    selectedQuery.status,
                  )}`}
                >
                  {selectedQuery.status || "unread"}
                </span>
                <span className=" text-zinc-400 font-mono">
                  {formatDate(selectedQuery.createdAt)}
                </span>
              </div>

              <button
                onClick={() => setSelectedQuery(null)}
                className="p-1 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[70vh]">
              {/* Sender Details */}
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/60 space-y-2.5">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-orange-500 shrink-0" />
                  <span className="font-bold text-zinc-900 dark:text-white">
                    {selectedQuery.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                  <a
                    href={`mailto:${selectedQuery.email}`}
                    className="hover:underline text-orange-600 dark:text-orange-400 font-medium flex items-center gap-1"
                  >
                    {selectedQuery.email}
                    <ExternalLink className="w-3 h-3 inline" />
                  </a>
                </div>
                {selectedQuery.phone && (
                  <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>
                      <strong>Phone:</strong> {selectedQuery.phone}
                    </span>
                  </div>
                )}
                {selectedQuery.company && (
                  <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <Building2 className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>
                      <strong>Company:</strong> {selectedQuery.company}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 pt-1">
                  <Tag className="w-4 h-4 text-orange-500 shrink-0" />
                  <span className="font-semibold text-zinc-500">Source:</span>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs border ${getTagBadge(
                      selectedQuery.tag,
                    )}`}
                  >
                    {selectedQuery.tag === "CTAForm"
                      ? "CTA Form"
                      : selectedQuery.tag === "ContactUs"
                        ? "Contact Form"
                        : selectedQuery.tag === "DemoRequest"
                          ? "Demo Request"
                          : selectedQuery.tag || "General"}
                  </span>
                </div>
              </div>

              {/* Subject */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Subject
                </h4>
                <p className="text-lg font-bold text-zinc-900 dark:text-white">
                  {selectedQuery.subject ||
                    (selectedQuery.tag === "CTAForm"
                      ? "CTA Lead Submission"
                      : selectedQuery.tag === "DemoRequest"
                        ? "Request for Product Demo"
                        : "General Inquiry")}
                </p>
              </div>

              {/* Message Content */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                  Message Content
                </h4>
                <div className="p-4 rounded-xl bg-zinc-100/70 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap leading-relaxed text-sm">
                  {selectedQuery.message || (
                    <span className="text-zinc-400 italic">
                      No message body provided for this submission.
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleOpenDeleteModal(selectedQuery)}
                className="cursor-pointer"
              >
                Delete Query
              </Button>

              <div className="flex items-center gap-2">
                {selectedQuery.status !== "resolved" ? (
                  <Button
                    variant="default"
                    size="sm"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                    onClick={() =>
                      handleStatusChange(
                        selectedQuery._id || selectedQuery.id,
                        "resolved",
                      )
                    }
                  >
                    Mark as Resolved
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    className="cursor-pointer"
                    onClick={() =>
                      handleStatusChange(
                        selectedQuery._id || selectedQuery.id,
                        "read",
                      )
                    }
                  >
                    Mark as Read
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={!!deletingQueryId}
        title="Delete Contact Query?"
        description="Are you sure you want to delete this contact query entry? This action cannot be undone."
        itemName={deletingQueryName}
        confirmLabel="Yes, Delete"
        loading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingQueryId(null)}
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
