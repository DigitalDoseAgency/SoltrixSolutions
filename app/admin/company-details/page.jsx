"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Toast from "@/components/ui/toast";
import {
  Building2,
  Save,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import CompanyDetailsCMS from "@/components/admin/companyDetails/CompanyDetails";
import OurTeamCMS from "@/components/admin/companyDetails/OurTeamCMS";
import {
  getCompanyDetailsAction,
  saveCompanyDetailsAction,
} from "@/actions/companyDetails";

export default function CompanyDetailsPage() {
  const [supportEmail, setSupportEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [twitterUrl, setTwitterUrl] = useState("");
  const [facebookUrl, setFacebookUrl] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");

  const [initialLoading, setInitialLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [dbError, setDbError] = useState("");
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // Load existing company details from dedicated MongoDB CompanyDetails model
  useEffect(() => {
    async function loadCompanyData() {
      setInitialLoading(true);
      try {
        const res = await getCompanyDetailsAction();
        if (res.success && res.data) {
          const data = res.data;
          if (data.supportEmail) setSupportEmail(data.supportEmail);
          if (data.phoneNumber) setPhoneNumber(data.phoneNumber);
          if (data.address1) setAddress1(data.address1);
          if (data.address2) setAddress2(data.address2);
          if (data.linkedinUrl) setLinkedinUrl(data.linkedinUrl);
          if (data.twitterUrl) setTwitterUrl(data.twitterUrl);
          if (data.facebookUrl) setFacebookUrl(data.facebookUrl);
          if (data.instagramUrl) setInstagramUrl(data.instagramUrl);
          if (data.youtubeUrl) setYoutubeUrl(data.youtubeUrl);
        } else if (res.error) {
          setDbError(res.error);
        }
      } catch (err) {
        console.error("Failed to load company details from MongoDB:", err);
        setDbError("Could not connect to MongoDB database.");
      } finally {
        setInitialLoading(false);
      }
    }
    loadCompanyData();
  }, []);

  const handleSave = async (e) => {
    if (e) e.preventDefault();

    setSaving(true);
    setSuccess(false);
    setDbError("");

    const payload = {
      supportEmail,
      phoneNumber,
      address1,
      address2,
      linkedinUrl,
      twitterUrl,
      facebookUrl,
      instagramUrl,
      youtubeUrl,
    };

    try {
      const res = await saveCompanyDetailsAction(payload);
      setSaving(false);
      if (res?.success) {
        const msg = res?.message;
        setSuccess(true);
        setSuccessMessage(msg);
        setToast({
          show: true,
          type: "success",
          message: msg,
        });
      } else {
        setDbError(res?.error || "Failed to save company details to MongoDB.");
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Database save failed.",
        });
      }
    } catch (err) {
      setSaving(false);
      setDbError(err?.message || "An error occurred while saving.");
      setToast({
        show: true,
        type: "error",
        message: err?.message || "Error saving to database.",
      });
    }
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="pb-2 border-b border-zinc-200 dark:border-zinc-800">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2.5">
          <Building2 className="h-6 w-6 text-orange-500" />
          <span>Company Details & Team Management</span>
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm">
          Manage company contact channels, office locations, social media links,
          and team member profiles.
        </p>
      </div>

      {initialLoading && (
        <div className="flex items-center gap-3 rounded-xl bg-orange-50 border border-orange-200 p-4 font-semibold text-orange-800 dark:bg-orange-950/20 dark:border-orange-900 dark:text-orange-400 shadow-sm animate-pulse">
          <Loader2 className="h-5 w-5 text-orange-500 animate-spin shrink-0" />
          <span>Loading live company details from CompanyDetails model...</span>
        </div>
      )}

      {dbError && (
        <div className="flex items-center gap-3 rounded-xl bg-red-50 border border-red-200 p-4 font-semibold text-red-800 dark:bg-red-950/20 dark:border-red-900 dark:text-red-400 shadow-sm">
          <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0" />
          <span>Database Error: {dbError}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4 font-semibold text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900 dark:text-emerald-400 shadow-sm">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <CompanyDetailsCMS
          supportEmail={supportEmail}
          setSupportEmail={setSupportEmail}
          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
          address1={address1}
          setAddress1={setAddress1}
          address2={address2}
          setAddress2={setAddress2}
          linkedinUrl={linkedinUrl}
          setLinkedinUrl={setLinkedinUrl}
          twitterUrl={twitterUrl}
          setTwitterUrl={setTwitterUrl}
          facebookUrl={facebookUrl}
          setFacebookUrl={setFacebookUrl}
          instagramUrl={instagramUrl}
          setInstagramUrl={setInstagramUrl}
          youtubeUrl={youtubeUrl}
          setYoutubeUrl={setYoutubeUrl}
        />

        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            className="min-w-48 h-11 gap-2 bg-orange-600 hover:bg-orange-500 text-white font-bold cursor-pointer transition-all shadow-md disabled:opacity-75"
            disabled={saving || initialLoading}
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-white" />
                <span>Saving to MongoDB...</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Save Company Details</span>
              </>
            )}
          </Button>
        </div>
      </form>

      <hr className="border-zinc-200 dark:border-zinc-800" />

      {/* Embedded Team Members Section */}
      <OurTeamCMS />

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />
    </div>
  );
}
