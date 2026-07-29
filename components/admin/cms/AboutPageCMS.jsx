"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Info, Sparkles, FileText, Target, Loader2, Save } from "lucide-react";
import Toast from "@/components/ui/toast";
import { getAboutPageCMSAction, saveCMSAction } from "@/actions/cms";

// const DEFAULT_MISSION_STEPS = [
//   {
//     title: "Architectural Precision",
//     description:
//       "Clear migration strategies that protect end-user uptime and align to core business goals.",
//   },
//   {
//     title: "Technical Excellence",
//     description:
//       "Battle-tested platform upgrades built to scale reliably across thousands of seats.",
//   },
//   {
//     title: "Knowledge Transfer",
//     description:
//       "Your team completely owns the workflow, with complete documentation and long-term control.",
//   },
// ];

export default function AboutPageCMS(props) {
  // Local states for direct/uncontrolled mode
  const [localData, setLocalData] = useState({
    aboutHeroHeading: "",
    aboutHeroSubheading: "",
    aboutTitle: "",
    aboutParagraph1: "",
    aboutParagraph2: "",
    missionSteps: [],
    missionText: "",
    visionText: "",
    coreValues: "",
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // Determine if component is operating with props from parent
  const isControlled = props.setAboutHeroHeading !== undefined;

  useEffect(() => {
    // If not controlled by parent props, fetch live About Page CMS data directly
    if (!isControlled) {
      async function loadAboutData() {
        setLoading(true);
        try {
          const res = await getAboutPageCMSAction();
          if (res.success && res.data) {
            setLocalData((prev) => ({
              ...prev,
              ...res.data,
              missionSteps:
                Array.isArray(res.data.missionSteps) &&
                res.data.missionSteps.length > 0
                  ? res.data.missionSteps
                  : [],
            }));
          }
        } catch (err) {
          console.error("Error fetching About Page CMS data:", err);
        } finally {
          setLoading(false);
        }
      }
      loadAboutData();
    }
  }, [isControlled]);

  // Values resolution (Props override local state)
  const aboutHeroHeading = isControlled
    ? props.aboutHeroHeading
    : localData.aboutHeroHeading;
  const setAboutHeroHeading = isControlled
    ? props.setAboutHeroHeading
    : (val) => setLocalData((prev) => ({ ...prev, aboutHeroHeading: val }));

  const aboutHeroSubheading = isControlled
    ? props.aboutHeroSubheading
    : localData.aboutHeroSubheading;
  const setAboutHeroSubheading = isControlled
    ? props.setAboutHeroSubheading
    : (val) => setLocalData((prev) => ({ ...prev, aboutHeroSubheading: val }));

  const aboutTitle = isControlled ? props.aboutTitle : localData.aboutTitle;
  const setAboutTitle = isControlled
    ? props.setAboutTitle
    : (val) => setLocalData((prev) => ({ ...prev, aboutTitle: val }));

  const aboutParagraph1 = isControlled
    ? props.aboutParagraph1
    : localData.aboutParagraph1;
  const setAboutParagraph1 = isControlled
    ? props.setAboutParagraph1
    : (val) => setLocalData((prev) => ({ ...prev, aboutParagraph1: val }));

  const aboutParagraph2 = isControlled
    ? props.aboutParagraph2
    : localData.aboutParagraph2;
  const setAboutParagraph2 = isControlled
    ? props.setAboutParagraph2
    : (val) => setLocalData((prev) => ({ ...prev, aboutParagraph2: val }));

  const missionSteps = isControlled
    ? props.missionSteps || []
    : localData.missionSteps || [];

  const handleMissionStepChange = isControlled
    ? props.handleMissionStepChange
    : (index, field, value) => {
        setLocalData((prev) => {
          const updatedSteps = [...(prev.missionSteps || [])];
          updatedSteps[index] = {
            ...(updatedSteps[index] || { title: "", description: "" }),
            [field]: value,
          };
          return { ...prev, missionSteps: updatedSteps };
        });
      };

  const handleSaveAll = async () => {
    setSaving(true);
    setToast((prev) => ({ ...prev, show: false }));
    try {
      const payload = isControlled
        ? {
            aboutHeroHeading: props.aboutHeroHeading,
            aboutHeroSubheading: props.aboutHeroSubheading,
            aboutTitle: props.aboutTitle,
            aboutParagraph1: props.aboutParagraph1,
            aboutParagraph2: props.aboutParagraph2,
            missionSteps: props.missionSteps || [],
          }
        : {
            aboutHeroHeading: localData.aboutHeroHeading,
            aboutHeroSubheading: localData.aboutHeroSubheading,
            aboutTitle: localData.aboutTitle,
            aboutParagraph1: localData.aboutParagraph1,
            aboutParagraph2: localData.aboutParagraph2,
            missionSteps: localData.missionSteps || [],
          };

      const res = await saveCMSAction(payload);
      if (res.success) {
        setToast({
          show: true,
          type: "success",
          message:
            res.message || "About Page CMS saved successfully to database!",
        });
      } else {
        setToast({
          show: true,
          type: "error",
          message: res.error || "Failed to save About Page CMS.",
        });
      }
    } catch (err) {
      console.error("Save About Page CMS error:", err);
      setToast({
        show: true,
        type: "error",
        message: "An error occurred while saving About Page CMS.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-zinc-500 gap-2.5 font-medium text-sm">
        <Loader2 className="h-5 w-5 text-orange-500 animate-spin" />
        <span>Loading About Page CMS data from database...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* ── TOP ACTION BAR ───────────────────────────────────────────── */}
      <div className="pb-2">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
          About Page Content Management
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Edit text content for the About Page hero, story narrative, and
          mission cards.
        </p>
      </div>

      {/* ── SECTION 1: ABOUT PAGE HERO BANNER EDITOR ────────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-6">
          <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Section 1: About Page Hero Banner
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="flex flex-col gap-1.5 w-full">
            <label
              htmlFor="aboutHeroHeading"
              className="font-medium font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5"
            >
              <FileText className="h-3.5 w-3.5 text-orange-500" />
              <span>Hero Headline Title (Heading)</span>{" "}
              <span className="text-orange-500">*</span>
            </label>
            <Input
              id="aboutHeroHeading"
              value={aboutHeroHeading || ""}
              onChange={(e) => setAboutHeroHeading(e.target.value)}
              placeholder="e.g. We help enterprises transition workflows at scale."
              required
              className="font-semibold text-zinc-900 dark:text-white"
            />
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label
              htmlFor="aboutHeroSubheading"
              className="font-medium font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
            >
              Hero Subheadline Paragraph (Subheading / Description)
            </label>
            <textarea
              id="aboutHeroSubheading"
              rows={3}
              value={aboutHeroSubheading || ""}
              onChange={(e) => setAboutHeroSubheading(e.target.value)}
              placeholder="Enter about hero subheadline description..."
              required
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </CardContent>
      </Card>

      {/* ── SECTION 2: ABOUT SOLTRIX NARRATIVE (LEFT TITLE & 2 PARAGRAPHS) ─── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-6">
          <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Info className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Section 2: About Soltrix Narrative (Left Title & 2 Paragraphs)
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="flex flex-col gap-1.5 w-full">
            <label
              htmlFor="aboutTitle"
              className="font-medium font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5"
            >
              <FileText className="h-3.5 w-3.5 text-orange-500" />
              <span>Left Side Narrative Title (Heading)</span>{" "}
              <span className="text-orange-500">*</span>
            </label>
            <Input
              id="aboutTitle"
              value={aboutTitle || ""}
              onChange={(e) => setAboutTitle(e.target.value)}
              placeholder="e.g. Turning complex workflows into reliable, high-performance systems."
              required
              className="font-semibold text-zinc-900 dark:text-white"
            />
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label
              htmlFor="aboutParagraph1"
              className="font-medium font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
            >
              First Narrative Paragraph (Paragraph 1)
            </label>
            <textarea
              id="aboutParagraph1"
              rows={4}
              value={aboutParagraph1 || ""}
              onChange={(e) => setAboutParagraph1(e.target.value)}
              placeholder="Enter first narrative paragraph..."
              required
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label
              htmlFor="aboutParagraph2"
              className="font-medium font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
            >
              Second Narrative Paragraph (Paragraph 2)
            </label>
            <textarea
              id="aboutParagraph2"
              rows={4}
              value={aboutParagraph2 || ""}
              onChange={(e) => setAboutParagraph2(e.target.value)}
              placeholder="Enter second narrative paragraph..."
              required
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </CardContent>
      </Card>

      {/* ── SECTION 3: OUR MISSION 3-STEP CONTENT EDITOR ───────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-6">
          <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-orange-500" />
              <span className="uppercase tracking-wider font-extrabold">
                Section 3: Our Mission — 3 Steps Title & Content Editor
              </span>
            </div>
            <span className="font-semibold px-2.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900 text-xs">
              3 Mission Steps (Fixed)
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((idx) => {
              const step = missionSteps?.[idx] || { title: "", description: "" };
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-4 relative"
                >
                  <div className="flex items-center gap-2 pb-2 border-b border-zinc-200 dark:border-zinc-800">
                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-orange-500 text-white font-black text-xs">
                      0{idx + 1}
                    </span>
                    <span className="font-bold uppercase tracking-wider text-zinc-900 dark:text-white text-xs">
                      Mission Step #{idx + 1}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="font-medium font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5 text-xs">
                      <FileText className="h-3.5 w-3.5 text-orange-500" />
                      <span>Step Title</span>{" "}
                      <span className="text-orange-500">*</span>
                    </label>
                    <Input
                      value={step.title || ""}
                      onChange={(e) =>
                        handleMissionStepChange(idx, "title", e.target.value)
                      }
                      placeholder="e.g. Architectural Precision"
                      required
                      className="font-semibold text-zinc-900 dark:text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="font-medium font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 text-xs">
                      Step Content Description
                    </label>
                    <textarea
                      rows={4}
                      value={step.description || ""}
                      onChange={(e) =>
                        handleMissionStepChange(
                          idx,
                          "description",
                          e.target.value,
                        )
                      }
                      placeholder="Enter mission step description content..."
                      required
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* ── SAVE ALL CHANGES BOTTOM BAR ─────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="flex items-center gap-3">
          <Save className="h-6 w-6 text-orange-500 shrink-0" />
          <span className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
            Save changes to persist all About Page CMS updates directly to
            database.
          </span>
        </div>
        <Button
          type="button"
          disabled={saving}
          onClick={() => setShowConfirmModal(true)}
          className="bg-orange-600 hover:bg-orange-500 text-white font-bold text-lg px-8 py-3 h-12 gap-2.5 cursor-pointer shadow-md w-full sm:w-auto shrink-0"
        >
          {saving ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="h-5 w-5" />
              <span>Save Changes</span>
            </>
          )}
        </Button>
      </div>

      {/* ── CONFIRMATION MODAL ────────────────────────────────────────────── */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-sm bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 flex items-center justify-center mx-auto border border-orange-200 dark:border-orange-900">
              <Save className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-lg text-zinc-900 dark:text-white">
                Confirm Save Changes?
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Are you sure to confirm changes? If saved, changes will go live.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowConfirmModal(false)}
                className="cursor-pointer font-semibold"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  handleSaveAll();
                }}
                disabled={saving}
                className="bg-orange-600 hover:bg-orange-500 text-white font-bold cursor-pointer min-w-24 shadow-sm"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                ) : (
                  "Yes, Confirm"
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
