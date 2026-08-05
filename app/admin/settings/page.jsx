"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Toast from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Settings,
  UserPlus,
  Edit2,
  Trash2,
  Lock,
  Mail,
  Phone,
  User,
  ShieldCheck,
  Loader2,
  AlertCircle,
  X,
  Eye,
} from "lucide-react";
import {
  getAllAdminsAction,
  createAdminAction,
  updateAdminAction,
  deleteAdminAction,
} from "@/actions/admin";

export default function SettingsPage() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  // Form States
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    password: "",
    oldPassword: "",
  });
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Fetch all admins on mount & after edits
  const fetchAdmins = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getAllAdminsAction();
      if (res.success) {
        setAdmins(res.admins || []);
      } else {
        setError(res.error || "Failed to load admin accounts.");
      }
    } catch (err) {
      console.error("Error loading admins:", err);
      setError("An unexpected error occurred while fetching admins.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    getAllAdminsAction()
      .then((res) => {
        if (isMounted) {
          if (res.success) {
            setAdmins(res.admins || []);
          } else {
            setError(res.error || "Failed to load admin accounts.");
          }
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.error("Error loading admins:", err);
          setError("An unexpected error occurred while fetching admins.");
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Open Add Modal
  const handleOpenAddModal = () => {
    setFormData({ name: "", email: "", number: "", password: "", oldPassword: "" });
    setShowAddModal(true);
  };

  // Open Edit Modal with current admin values
  const handleOpenEditModal = (admin) => {
    setSelectedAdmin(admin);
    setFormData({
      name: admin.name || "",
      email: admin.email || "",
      number: admin.number || "",
      password: "", // Leave blank unless changing password
      oldPassword: "",
    });
    setShowEditModal(true);
  };

  // Open View Modal
  const handleOpenViewModal = (admin) => {
    setSelectedAdmin(admin);
    setShowViewModal(true);
  };

  // Open Delete Modal
  const handleOpenDeleteModal = (admin) => {
    setSelectedAdmin(admin);
    setShowDeleteModal(true);
  };

  // Handle Add Admin Submit
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setToast({
        show: true,
        type: "error",
        message: "Name, email, and password are required.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await createAdminAction(formData);
      setSubmitting(false);
      if (res.success) {
        setShowAddModal(false);
        setToast({
          show: true,
          type: "success",
          message: "New admin account created successfully!",
        });
        fetchAdmins();
      } else {
        setToast({
          show: true,
          type: "error",
          message: res.error || "Failed to create admin.",
        });
      }
    } catch (err) {
      setSubmitting(false);
      setToast({
        show: true,
        type: "error",
        message: err?.message || "An error occurred while creating admin.",
      });
    }
  };

  // Handle Edit Admin Submit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!selectedAdmin) return;
    if (!formData.name || !formData.email) {
      setToast({
        show: true,
        type: "error",
        message: "Name and email are required.",
      });
      return;
    }
    if (formData.password && !formData.oldPassword) {
      setToast({
        show: true,
        type: "error",
        message: "Old password is required to change password.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await updateAdminAction(selectedAdmin._id, formData);
      setSubmitting(false);
      if (res.success) {
        setShowEditModal(false);
        setSelectedAdmin(null);
        setToast({
          show: true,
          type: "success",
          message: "Admin account updated successfully!",
        });
        fetchAdmins();
      } else {
        setToast({
          show: true,
          type: "error",
          message: res.error || "Failed to update admin.",
        });
      }
    } catch (err) {
      setSubmitting(false);
      setToast({
        show: true,
        type: "error",
        message: err?.message || "An error occurred while updating admin.",
      });
    }
  };

  // Handle Delete Admin Submit
  const handleDeleteSubmit = async () => {
    if (!selectedAdmin) return;
    setSubmitting(true);
    try {
      const res = await deleteAdminAction(selectedAdmin._id);
      setSubmitting(false);
      if (res.success) {
        setShowDeleteModal(false);
        setSelectedAdmin(null);
        setToast({
          show: true,
          type: "success",
          message: "Admin account deleted successfully!",
        });
        fetchAdmins();
      } else {
        setToast({
          show: true,
          type: "error",
          message: res.error || "Failed to delete admin.",
        });
      }
    } catch (err) {
      setSubmitting(false);
      setToast({
        show: true,
        type: "error",
        message: err?.message || "An error occurred while deleting admin.",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2.5">
            <Settings className="h-6 w-6 text-orange-500" />
            <span>Admin Settings & Team Management</span>
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm">
            Manage administrative user accounts, credentials, and access
            control.
          </p>
        </div>
        <Button
          type="button"
          onClick={handleOpenAddModal}
          className="h-10 gap-2 bg-orange-600 hover:bg-orange-500 text-white font-bold cursor-pointer shadow-sm transition-all"
        >
          <UserPlus className="h-4 w-4" />
          <span>Add New Admin</span>
        </Button>
      </div>

      {error && (
        <div className="flex items-center gap-3 rounded-xl bg-red-50 border border-red-200 p-4 font-semibold text-red-800 dark:bg-red-950/20 dark:border-red-900 dark:text-red-400 shadow-sm">
          <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Admin Accounts Table / List */}
      <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
        <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-4 px-6">
          <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-orange-500" />
              <span className="uppercase tracking-wider font-extrabold">
                Registered Admin Accounts
              </span>
            </div>
            <span className=" font-semibold px-2.5 py-0.5 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900">
              {admins.length} {admins.length === 1 ? "Admin" : "Admins"} Active
            </span>
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12 text-zinc-500 gap-2.5 font-medium text-sm">
              <Loader2 className="h-5 w-5 text-orange-500 animate-spin" />
              <span>Loading admin accounts from MongoDB...</span>
            </div>
          ) : admins.length === 0 ? (
            <div className="text-center py-12 text-zinc-500 space-y-2">
              <User className="h-10 w-10 text-zinc-300 dark:text-zinc-700 mx-auto" />
              <p className="font-semibold text-sm">
                No admin accounts found in database.
              </p>
              <p className=" text-zinc-400">
                Click &quot;Add New Admin&quot; to create the first account.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left  border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60 text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-5">Admin Name</th>
                    <th className="py-3.5 px-5">Email Address</th>
                    <th className="py-3.5 px-5">Phone Number</th>
                    <th className="py-3.5 px-5">Role</th>
                    <th className="py-3.5 px-5">Created On</th>
                    <th className="py-3.5 px-5 ">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-medium">
                  {admins.map((admin) => (
                    <tr
                      key={admin._id}
                      className="hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40 transition-colors"
                    >
                      {/* Name */}
                      <td className="py-4 px-5 text-zinc-900 dark:text-white font-bold text-sm">
                        <div className="flex items-center gap-2.5">
                          <div className="h-8 w-8 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center font-black  border border-orange-500/20">
                            {admin.name
                              ? admin.name.charAt(0).toUpperCase()
                              : "A"}
                          </div>
                          <span>{admin.name || "Admin"}</span>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="py-4 px-5 text-zinc-600 dark:text-zinc-300">
                        <div className="flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5 text-zinc-400" />
                          <span>{admin.email}</span>
                        </div>
                      </td>

                      {/* Number */}
                      <td className="py-4 px-5 text-zinc-600 dark:text-zinc-300">
                        <div className="flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-zinc-400" />
                          <span>{admin.number || "N/A"}</span>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="py-4 px-5">
                        <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 uppercase">
                          {admin.role || "Admin"}
                        </span>
                      </td>

                      {/* Created Date */}
                      <td className="py-4 px-5 text-zinc-500 dark:text-zinc-400 text-[11px]">
                        {admin.createdAt
                          ? new Date(admin.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              },
                            )
                          : "N/A"}
                      </td>

                      {/* Action Buttons: View, Edit, Delete */}
                      <td className="py-4 px-5 text-right space-x-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleOpenViewModal(admin)}
                          className="h-8 px-2.5  font-semibold gap-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5 text-blue-500" />
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleOpenEditModal(admin)}
                          className="h-8 px-2.5  font-semibold gap-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 cursor-pointer"
                        >
                          <Edit2 className="h-3.5 w-3.5 text-orange-500" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenDeleteModal(admin)}
                          className="h-8 px-2.5  font-semibold gap-1 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── VIEW ADMIN DETAILS MODAL ───────────────────────────────────────── */}
      {showViewModal && selectedAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden space-y-0">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40">
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-orange-500" />
                <h3 className="font-bold text-base text-zinc-900 dark:text-white">
                  Admin Account Details
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowViewModal(false);
                  setSelectedAdmin(null);
                }}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Profile Card Header */}
              <div className="flex items-center gap-3.5 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                <div className="h-12 w-12 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center font-black text-lg border border-orange-500/20">
                  {selectedAdmin.name
                    ? selectedAdmin.name.charAt(0).toUpperCase()
                    : "A"}
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-zinc-900 dark:text-white">
                    {selectedAdmin.name || "Admin"}
                  </h4>
                  <span className="inline-block mt-0.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 uppercase">
                    {selectedAdmin.role || "Admin"}
                  </span>
                </div>
              </div>

              {/* Details List */}
              <div className="space-y-3 ">
                <div className="flex flex-col gap-1 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-800/60">
                  <span className="font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-orange-500" /> Email
                    Address
                  </span>
                  <span className="font-semibold text-zinc-900 dark:text-white text-sm">
                    {selectedAdmin.email}
                  </span>
                </div>

                <div className="flex flex-col gap-1 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-800/60">
                  <span className="font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-orange-500" /> Phone /
                    Contact Number
                  </span>
                  <span className="font-semibold text-zinc-900 dark:text-white text-sm">
                    {selectedAdmin.number || "Not provided"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-800/60">
                    <span className="font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider text-[10px]">
                      Account ID
                    </span>
                    <span className="font-mono text-[11px] text-zinc-700 dark:text-zinc-300 truncate">
                      {selectedAdmin._id}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-800/60">
                    <span className="font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider text-[10px]">
                      Created On
                    </span>
                    <span className="font-semibold text-zinc-900 dark:text-white text-[11px]">
                      {selectedAdmin.createdAt
                        ? new Date(selectedAdmin.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            },
                          )
                        : "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowViewModal(false);
                    setSelectedAdmin(null);
                  }}
                  className="cursor-pointer font-bold"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── ADD NEW ADMIN MODAL ────────────────────────────────────────── */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden space-y-0">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40">
              <div className="flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-orange-500" />
                <h3 className="font-bold text-base text-zinc-900 dark:text-white">
                  Add New Admin Account
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-orange-500" />
                  <span>Full Name</span>{" "}
                  <span className="text-orange-500">*</span>
                </label>
                <Input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g. Sarah Jenkins"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-orange-500" />
                  <span>Email Address</span>{" "}
                  <span className="text-orange-500">*</span>
                </label>
                <Input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="e.g. sarah@soltrix.net"
                />
              </div>

              {/* Number */}
              <div className="flex flex-col gap-1.5">
                <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-orange-500" />
                  <span>Phone / Contact Number</span>
                </label>
                <Input
                  value={formData.number}
                  onChange={(e) =>
                    setFormData({ ...formData, number: e.target.value })
                  }
                  placeholder="e.g. +1 (555) 234-5678"
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-orange-500" />
                  <span>Account Password</span>{" "}
                  <span className="text-orange-500">*</span>
                </label>
                <Input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="Enter strong password..."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowAddModal(false)}
                  className="cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="bg-orange-600 hover:bg-orange-500 text-white font-bold cursor-pointer min-w-28 shadow-sm"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin text-white" />
                  ) : (
                    "Create Admin"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── EDIT ADMIN MODAL ─────────────────────────────────────────── */}
      {showEditModal && selectedAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden space-y-0">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40">
              <div className="flex items-center gap-2">
                <Edit2 className="h-5 w-5 text-orange-500" />
                <h3 className="font-bold text-base text-zinc-900 dark:text-white">
                  Edit Admin Account
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedAdmin(null);
                }}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-orange-500" />
                  <span>Full Name</span>{" "}
                  <span className="text-orange-500">*</span>
                </label>
                <Input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Full name..."
                />
              </div>

              {/* Email (Immutable in Edit) */}
              <div className="flex flex-col gap-1.5">
                <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-orange-500" />
                  <span>Email Address</span>
                </label>
                <Input
                  type="email"
                  disabled
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="Email address..."
                  className="bg-zinc-100 dark:bg-zinc-800/60 cursor-not-allowed opacity-75 text-zinc-500 dark:text-zinc-400"
                />
                <span className="text-[11px] text-zinc-400">
                  Email address cannot be changed after account creation.
                </span>
              </div>

              {/* Number */}
              <div className="flex flex-col gap-1.5">
                <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-orange-500" />
                  <span>Phone / Contact Number</span>
                </label>
                <Input
                  value={formData.number}
                  onChange={(e) =>
                    setFormData({ ...formData, number: e.target.value })
                  }
                  placeholder="Phone number..."
                />
              </div>

              {/* Password (Optional in Edit) */}
              <div className="flex flex-col gap-1.5">
                <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-orange-500" />
                  <span>New Password (Leave blank to keep existing)</span>
                </label>
                <Input
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="Enter new password if changing..."
                />
              </div>

              {/* Old Password (Required if changing password) */}
              {formData.password ? (
                <div className="flex flex-col gap-1.5">
                  <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-orange-500" />
                    <span>Old Password</span>{" "}
                    <span className="text-orange-500">*</span>
                  </label>
                  <Input
                    type="password"
                    required
                    value={formData.oldPassword}
                    onChange={(e) =>
                      setFormData({ ...formData, oldPassword: e.target.value })
                    }
                    placeholder="Enter current old password to confirm..."
                  />
                </div>
              ) : null}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedAdmin(null);
                  }}
                  className="cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="bg-orange-600 hover:bg-orange-500 text-white font-bold cursor-pointer min-w-28 shadow-sm"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin text-white" />
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── DELETE CONFIRMATION MODAL ────────────────────────────────────── */}
      {showDeleteModal && selectedAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-sm bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto border border-red-200 dark:border-red-900">
              <Trash2 className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-lg text-zinc-900 dark:text-white">
                Delete Admin Account?
              </h3>
              <p className=" text-zinc-500 dark:text-zinc-400">
                Are you sure you want to delete{" "}
                <span className="font-bold text-zinc-900 dark:text-white">
                  {selectedAdmin.name || selectedAdmin.email}
                </span>
                ? This action cannot be undone.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedAdmin(null);
                }}
                className="cursor-pointer font-semibold"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleDeleteSubmit}
                disabled={submitting}
                className="bg-red-600 hover:bg-red-500 text-white font-bold cursor-pointer min-w-24 shadow-sm"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                ) : (
                  "Delete Account"
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />
    </div>
  );
}
