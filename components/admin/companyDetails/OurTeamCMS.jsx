"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Toast from "@/components/ui/toast";
import {
  Users,
  Plus,
  Trash2,
  User,
  Briefcase,
  Image as ImageIcon,
  Upload,
  RefreshCw,
  FileText,
  Loader2,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  getAllTeamMembersAction,
  saveCompanyDetailsAction,
  addTeamMemberAction,
  deleteTeamMemberAction,
} from "@/actions/companyDetails";

export default function OurTeamCMS({ hideSaveButton = false }) {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // Fetch live team members directly from CompanyDetails MongoDB model on mount
  const fetchTeamMembers = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getAllTeamMembersAction();
      if (res.success && Array.isArray(res.data)) {
        setTeamMembers(res.data);
      } else {
        setTeamMembers([]);
      }
    } catch (err) {
      console.error(
        "Error loading team members from CompanyDetails model:",
        err,
      );
      setError("Failed to load team members from database.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    getAllTeamMembersAction()
      .then((res) => {
        if (isMounted) {
          if (res.success && Array.isArray(res.data)) {
            setTeamMembers(res.data);
          } else {
            setTeamMembers([]);
          }
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.error(
            "Error loading team members from CompanyDetails model:",
            err,
          );
          setError("Failed to load team members from database.");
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

  // Add new empty team member slot
  const handleAddMember = () => {
    setTeamMembers((prev) => [
      ...prev,
      {
        name: "",
        role: "",
        bio: "",
        image: "",
      },
    ]);
  };

  // Remove team member slot
  const handleRemoveMember = async (index, memberId) => {
    if (memberId) {
      setSaving(true);
      try {
        const res = await deleteTeamMemberAction(memberId);
        if (res.success) {
          setToast({
            show: true,
            type: "success",
            message: res.message || "Team member deleted successfully!",
          });
          fetchTeamMembers();
        } else {
          setToast({
            show: true,
            type: "error",
            message: res.error || "Failed to delete team member.",
          });
        }
      } catch (err) {
        setToast({
          show: true,
          type: "error",
          message: err?.message || "Error deleting team member.",
        });
      } finally {
        setSaving(false);
      }
    } else {
      setTeamMembers((prev) => prev.filter((_, idx) => idx !== index));
    }
  };

  // Change field value for member
  const handleMemberChange = (index, field, value) => {
    setTeamMembers((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  // Save all team members to CompanyDetails model with Cloudinary image upload
  const handleSaveTeam = async (e) => {
    if (e) e.preventDefault();

    setSaving(true);
    setSuccess(false);
    setError("");

    try {
      const res = await saveCompanyDetailsAction({ team: teamMembers });
      setSaving(false);
      if (res.success) {
        setSuccess(true);
        const msg =
          res.message ||
          "Team profiles saved and images uploaded successfully!";
        setSuccessMessage(msg);
        setToast({
          show: true,
          type: "success",
          message: msg,
        });
        if (res.data && Array.isArray(res.data.team)) {
          setTeamMembers(res.data.team);
        }
      } else {
        setError(res.error || "Failed to save team profiles.");
        setToast({
          show: true,
          type: "error",
          message: res.error || "Database save failed.",
        });
      }
    } catch (err) {
      setSaving(false);
      setError(err?.message || "An unexpected error occurred.");
      setToast({
        show: true,
        type: "error",
        message: err?.message || "Error saving team profiles.",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-2 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-orange-500" />
          <div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white leading-none">
              Our Team — Leadership & Member Profiles Manager
            </h2>
            <p className=" text-zinc-500 dark:text-zinc-400 mt-1">
              Add, edit, or remove team members. Profile images are uploaded to
              Cloudinary.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className=" font-semibold px-2.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900">
            {teamMembers.length} Team Members
          </span>
          <Button
            type="button"
            onClick={handleAddMember}
            className="bg-orange-600 hover:bg-orange-500 text-white font-bold  h-9 px-3.5 gap-1.5 cursor-pointer transition-all shadow-sm"
          >
            <Plus className="h-4 w-4" />
            <span>Add Team Member</span>
          </Button>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12 text-zinc-500 gap-2.5 font-medium text-sm">
          <Loader2 className="h-5 w-5 text-orange-500 animate-spin" />
          <span>Loading live team profiles from CompanyDetails model...</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-3 rounded-xl bg-red-50 border border-red-200 p-4 font-semibold text-red-800 dark:bg-red-950/20 dark:border-red-900 dark:text-red-400 shadow-sm">
          <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4 font-semibold text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900 dark:text-emerald-400 shadow-sm">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {!loading && (
        <form onSubmit={handleSaveTeam} className="space-y-6">
          {teamMembers.length === 0 ? (
            <div className="text-center py-12 text-zinc-500 space-y-2 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/50 dark:bg-zinc-950/40">
              <Users className="h-10 w-10 text-zinc-300 dark:text-zinc-700 mx-auto" />
              <p className="font-semibold text-sm">
                No team members found in database.
              </p>
              <p className=" text-zinc-400">
                Click &quot;Add Team Member&quot; to create the first profile.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member, idx) => (
                <Card
                  key={member._id || member.id || idx}
                  className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm hover:border-orange-500/40 transition-all flex flex-col justify-between"
                >
                  <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-6">
                    <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-orange-500 text-white  font-black">
                          0{idx + 1}
                        </span>
                        <span className="font-extrabold uppercase tracking-wider text-zinc-900 dark:text-white truncate max-w-[150px]">
                          {member.name || `Member #${idx + 1}`}
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveMember(idx, member._id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30  font-semibold gap-1 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </Button>
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-3">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5 w-full">
                        <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-orange-500" />
                          <span>Full Name</span>{" "}
                          <span className="text-orange-500">*</span>
                        </label>
                        <Input
                          value={member.name || ""}
                          onChange={(e) =>
                            handleMemberChange(idx, "name", e.target.value)
                          }
                          placeholder="e.g. Alex Mercer"
                          required
                          className="font-semibold text-zinc-900 dark:text-white "
                        />
                      </div>

                      {/* Role */}
                      <div className="flex flex-col gap-1.5 w-full">
                        <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                          <Briefcase className="h-3.5 w-3.5 text-zinc-400" />
                          <span>Role / Designation</span>
                        </label>
                        <Input
                          value={member.role || ""}
                          onChange={(e) =>
                            handleMemberChange(idx, "role", e.target.value)
                          }
                          placeholder="e.g. Chief Architect"
                          className=""
                        />
                      </div>
                    </div>

                    {/* Bio */}
                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-zinc-400" />
                        <span>Member Bio / Summary</span>
                      </label>
                      <textarea
                        rows={3}
                        value={member.bio || ""}
                        onChange={(e) =>
                          handleMemberChange(idx, "bio", e.target.value)
                        }
                        placeholder="Enter short member background bio..."
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2  outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 leading-relaxed"
                      />
                    </div>

                    {/* Profile Photo Upload for Cloudinary */}
                    <div className="p-4 rounded-xl bg-zinc-50/80 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="font-medium  font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                          <ImageIcon className="h-4 w-4 text-orange-500" />
                          <span>Profile Photo (Cloudinary)</span>
                        </label>
                      </div>

                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            handleMemberChange(
                              idx,
                              "image",
                              event.target?.result || "",
                            );
                          };
                          reader.readAsDataURL(file);
                        }}
                        className="hidden"
                        id={`team-file-input-${idx}`}
                      />

                      {member.image ? (
                        <div className="flex items-center gap-4">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={member.image}
                            alt={member.name || "Team Member"}
                            className="h-16 w-16 rounded-xl object-cover border-2 border-orange-500 shadow-sm"
                          />
                          <div className="flex flex-col gap-1.5">
                            <Button
                              type="button"
                              variant="secondary"
                              size="sm"
                              onClick={() => {
                                const input = document.getElementById(
                                  `team-file-input-${idx}`,
                                );
                                if (input) input.click();
                              }}
                              className=" font-bold gap-1 cursor-pointer"
                            >
                              <RefreshCw className="h-3.5 w-3.5" />
                              <span>Change Photo</span>
                            </Button>
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              onClick={() =>
                                handleMemberChange(idx, "image", "")
                              }
                              className=" font-bold gap-1 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Remove Photo</span>
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div
                          onClick={() => {
                            const input = document.getElementById(
                              `team-file-input-${idx}`,
                            );
                            if (input) input.click();
                          }}
                          className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-orange-500 dark:hover:border-orange-500 rounded-xl p-4 text-center cursor-pointer transition-all bg-white dark:bg-zinc-900/50 flex flex-col items-center justify-center gap-1.5"
                        >
                          <Upload className="h-5 w-5 text-orange-500" />
                          <p className=" font-bold text-zinc-900 dark:text-white">
                            Click to select & upload photo
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!hideSaveButton && (
            <div className="flex justify-end pt-2">
              <Button
                type="submit"
                className="min-w-48 h-11 gap-2 bg-orange-600 hover:bg-orange-500 text-white font-bold cursor-pointer transition-all shadow-md disabled:opacity-75"
                disabled={saving || loading}
              >
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-white" />
                    <span>Saving & Uploading to Cloudinary...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save Team Members</span>
                  </>
                )}
              </Button>
            </div>
          )}
        </form>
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
