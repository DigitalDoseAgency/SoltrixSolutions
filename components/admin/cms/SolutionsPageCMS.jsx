"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Workflow,
  FileText,
  Layers,
  Heading,
  Eye,
  Sliders,
  Sparkles,
  Footprints,
  Plus,
  Trash2,
  LayoutGrid,
  Loader2,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { getSolutionsPageCMSAction, saveCMSAction } from "@/actions/cms";
import baseSolutionsData from "@/app/(client)/solutions/_data/solution.json";

function getInitialSolutionsCMSData(dbData = {}) {
  const merged = {};
  const baseKeys = Object.keys(baseSolutionsData || {});

  baseKeys.forEach((key) => {
    const base = baseSolutionsData[key] || {};
    const db = dbData[key] || {};

    merged[key] = {
      name: db.name || db.title || base.title || key,
      hero: {
        title: db.hero?.title || db.whyChooseTitle || base.whyChooseTitle || "",
        subtitle: db.hero?.subtitle || db.sectionFourSubheading || base.sectionFourSubheading || "",
        tagline: db.hero?.tagline || db.badge || base.badge || "Enterprise Solution",
      },
      slides: db.slides || base.slides || [],
      steps: db.steps || base.steps || [],
      section3Cards: db.section3Cards || (base.detailedRows ? base.detailedRows.map(r => ({ title: r.title, desc: r.description })) : []),
      ...db,
    };
  });

  Object.keys(dbData || {}).forEach((key) => {
    if (!merged[key]) {
      merged[key] = dbData[key];
    }
  });

  return merged;
}

export default function SolutionsPageCMS(props) {
  const isControlled = props.handleSolutionHeroChange !== undefined;

  const [localData, setLocalData] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState(null);

  useEffect(() => {
    if (!isControlled) {
      async function loadSolutionsData() {
        setLoading(true);
        try {
          const res = await getSolutionsPageCMSAction();
          const dbData = res?.success && res?.data ? res.data : {};
          setLocalData(getInitialSolutionsCMSData(dbData));
        } catch (err) {
          console.error("Error fetching Solutions Page CMS data:", err);
          setLocalData(getInitialSolutionsCMSData({}));
        } finally {
          setLoading(false);
        }
      }
      loadSolutionsData();
    }
  }, [isControlled]);

  const solutionsCMSData = isControlled
    ? props.solutionsCMSData || {}
    : localData || {};

  const handleSolutionHeroChange = isControlled
    ? props.handleSolutionHeroChange
    : (solutionSlug, field, value) => {
        setLocalData((prev) => ({
          ...prev,
          [solutionSlug]: {
            ...prev[solutionSlug],
            hero: {
              ...prev[solutionSlug]?.hero,
              [field]: value,
            },
          },
        }));
      };

  const handleSolutionSlideChange = isControlled
    ? props.handleSolutionSlideChange
    : (solutionSlug, slideIdx, field, value) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentSlides = currentSolution.slides || [];
          const updatedSlides = [...currentSlides];

          if (!updatedSlides[slideIdx]) {
            updatedSlides[slideIdx] = {};
          }
          updatedSlides[slideIdx] = {
            ...updatedSlides[slideIdx],
            [field]: value,
          };

          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              slides: updatedSlides,
            },
          };
        });
      };

  const handleSolutionStepChange = isControlled
    ? props.handleSolutionStepChange
    : (solutionSlug, stepIdx, field, value) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentSteps = currentSolution.steps || [];
          const updatedSteps = [...currentSteps];

          if (!updatedSteps[stepIdx]) {
            updatedSteps[stepIdx] = {};
          }
          updatedSteps[stepIdx] = { ...updatedSteps[stepIdx], [field]: value };

          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              steps: updatedSteps,
            },
          };
        });
      };

  const handleAddSolutionStep = isControlled
    ? props.handleAddSolutionStep
    : (solutionSlug) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentSteps = currentSolution.steps || [];
          const newStep = {
            num: String(currentSteps.length + 1).padStart(2, "0"),
            title: "New Process Step",
            desc: "Describe step details...",
          };
          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              steps: [...currentSteps, newStep],
            },
          };
        });
      };

  const handleRemoveSolutionStep = isControlled
    ? props.handleRemoveSolutionStep
    : (solutionSlug, stepIdx) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentSteps = currentSolution.steps || [];
          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              steps: currentSteps.filter((_, idx) => idx !== stepIdx),
            },
          };
        });
      };

  const handleSolutionSection3CardChange = isControlled
    ? props.handleSolutionSection3CardChange
    : (solutionSlug, cardIdx, field, value) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentCards = currentSolution.section3Cards || [];
          const updatedCards = [...currentCards];

          if (!updatedCards[cardIdx]) {
            updatedCards[cardIdx] = {};
          }
          updatedCards[cardIdx] = { ...updatedCards[cardIdx], [field]: value };

          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              section3Cards: updatedCards,
            },
          };
        });
      };

  const handleSaveAll = async () => {
    setSaving(true);
    setSaveMsg(null);
    try {
      const res = await saveCMSAction({ solutionsCMSData: localData });
      if (res.success) {
        setSaveMsg({
          type: "success",
          text: res.message || "Solutions Page CMS saved successfully to MongoDB!",
        });
      } else {
        setSaveMsg({
          type: "error",
          text: res.error || "Failed to save Solutions Page CMS.",
        });
      }
    } catch (err) {
      console.error("Save Solutions CMS error:", err);
      setSaveMsg({
        type: "error",
        text: "An error occurred while saving Solutions CMS.",
      });
    } finally {
      setSaving(false);
    }
  };

  const solutionKeys = Object.keys(solutionsCMSData);
  const [activeSolutionTab, setActiveSolutionTab] = useState("it-workflows");

  const effectiveTab =
    solutionKeys.length > 0 && solutionKeys.includes(activeSolutionTab)
      ? activeSolutionTab
      : solutionKeys[0] || "it-workflows";

  const activeSolution = solutionsCMSData[effectiveTab] || {
    name: "Solution",
    hero: {
      tag: "Enterprise Capability",
      title: "ServiceNow Workflows",
      subtitle: "Transform service delivery.",
    },
    slides: [],
    steps: [],
    section3Cards: [],
  };

  const slides = activeSolution.slides || [];
  const steps = activeSolution.steps || [];
  const section3Cards = activeSolution.section3Cards || [];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-zinc-500 gap-2.5 font-medium text-sm">
        <Loader2 className="h-5 w-5 text-orange-500 animate-spin" />
        <span>Loading Solutions Page CMS data from database...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* ── SOLUTION SELECTOR TOP BAR ────────────────────────────────────── */}
      <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <Workflow className="h-5 w-5 text-orange-500" />
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            Solutions Page Content Manager
          </h2>
        </div>
        <span className=" font-semibold px-2.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900">
          {solutionKeys.length > 0 ? solutionKeys.length : 4} Solutions Managed
        </span>
      </div>

      {/* Solution Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 space-x-2 overflow-x-auto pb-px">
        {[
          { key: "itsm", label: "IT Service Management (ITSM)" },
          { key: "itom", label: "IT Operations (ITOM)" },
          { key: "csm", label: "Customer Service (CSM)" },
          { key: "spm", label: "Strategic Portfolio (SPM)" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveSolutionTab(tab.key)}
            className={`px-4 py-2.5  font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeSolutionTab === tab.key
                ? "border-orange-500 text-orange-600 dark:text-orange-400"
                : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── SECTION 1: HERO BANNER ────────────────────────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-6">
          <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Hero Section — [{activeSolutionTab}]
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 w-full">
              <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-orange-500" />
                <span>Hero Tag / Badge</span>
              </label>
              <Input
                value={activeSolution.hero?.tag || ""}
                onChange={(e) =>
                  handleSolutionHeroChange(
                    activeSolutionTab,
                    "tag",
                    e.target.value,
                  )
                }
                placeholder="e.g. Enterprise Capability"
                className="font-semibold text-zinc-900 dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                <Heading className="h-3.5 w-3.5 text-orange-500" />
                <span>Hero Heading Title</span>
              </label>
              <Input
                value={activeSolution.hero?.heading || ""}
                onChange={(e) =>
                  handleSolutionHeroChange(
                    activeSolutionTab,
                    "heading",
                    e.target.value,
                  )
                }
                placeholder="e.g. ServiceNow IT Service Management"
                className="font-semibold text-zinc-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-orange-500" />
              <span>Hero Subtitle Description</span>
            </label>
            <textarea
              rows={3}
              value={activeSolution.hero?.description || ""}
              onChange={(e) =>
                handleSolutionHeroChange(
                  activeSolutionTab,
                  "description",
                  e.target.value,
                )
              }
              placeholder="Enter hero description..."
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </CardContent>
      </Card>

      {/* ── SECTION 2: CAPABILITY CARDS / SLIDES ─────────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-6">
          <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Layers className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Section 2: Solution Core Features & Capabilities
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {slides.map((slide, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-3"
              >
                <div className="flex items-center gap-2 pb-2 border-b border-zinc-200 dark:border-zinc-800">
                  <span className="flex items-center justify-center h-6 w-6 rounded-full bg-orange-500 text-white  font-black">
                    0{idx + 1}
                  </span>
                  <span className="font-bold  uppercase tracking-wider text-zinc-900 dark:text-white">
                    Feature #{idx + 1}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 w-full">
                  <label className="text-[10px] font-bold uppercase text-zinc-500">
                    Feature Title
                  </label>
                  <Input
                    value={slide.title || ""}
                    onChange={(e) =>
                      handleSolutionSlideChange(
                        activeSolutionTab,
                        idx,
                        "title",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. Incident Management"
                    className="font-semibold "
                  />
                </div>

                <div className="flex flex-col gap-1.5 w-full">
                  <label className="text-[10px] font-bold uppercase text-zinc-500">
                    Feature Description
                  </label>
                  <textarea
                    rows={3}
                    value={slide.desc || ""}
                    onChange={(e) =>
                      handleSolutionSlideChange(
                        activeSolutionTab,
                        idx,
                        "desc",
                        e.target.value,
                      )
                    }
                    placeholder="Enter description..."
                    className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2  outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ── SECTION 3: PROCESS STEPS ─────────────────────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-6 flex flex-row items-center justify-between">
          <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Footprints className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Section 3: Implementation Process Steps
            </span>
          </CardTitle>
          <Button
            type="button"
            size="sm"
            onClick={() => handleAddSolutionStep(activeSolutionTab)}
            className="bg-orange-600 hover:bg-orange-500 text-white font-bold  h-8 px-3 gap-1 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Step</span>
          </Button>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          {steps.length === 0 ? (
            <p className=" text-zinc-400 italic text-center py-4">
              No steps configured. Click &quot;Add Step&quot; to create one.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-3"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                    <span className=" font-bold uppercase tracking-wider text-orange-500">
                      Step #{idx + 1}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        handleRemoveSolutionStep(activeSolutionTab, idx)
                      }
                      className="text-red-500 hover:text-red-700 h-7 px-2  font-semibold gap-1 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </Button>
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="text-[10px] font-bold uppercase text-zinc-500">
                      Step Title
                    </label>
                    <Input
                      value={step.title || ""}
                      onChange={(e) =>
                        handleSolutionStepChange(
                          activeSolutionTab,
                          idx,
                          "title",
                          e.target.value,
                        )
                      }
                      placeholder="e.g. Discovery & Blueprint"
                      className="font-semibold "
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="text-[10px] font-bold uppercase text-zinc-500">
                      Step Description
                    </label>
                    <textarea
                      rows={2}
                      value={step.desc || ""}
                      onChange={(e) =>
                        handleSolutionStepChange(
                          activeSolutionTab,
                          idx,
                          "desc",
                          e.target.value,
                        )
                      }
                      placeholder="Enter step details..."
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2  outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── SAVE ALL CHANGES BUTTON ────────────────────────────────────── */}
      {!isControlled && (
        <Card className="border-orange-200 dark:border-orange-950/60 bg-gradient-to-r from-orange-500/5 via-amber-500/5 to-orange-500/5 shadow-md">
          <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Save className="h-6 w-6 text-orange-500 shrink-0" />
              <div>
                <h4 className="font-bold text-zinc-900 dark:text-white text-sm">
                  Save Solutions Content Changes
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Persist all solution titles, hero banners, slides, and process steps to MongoDB.
                </p>
              </div>
            </div>

            <Button
              type="button"
              disabled={saving}
              onClick={handleSaveAll}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer shrink-0"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  <span>Save Changes</span>
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {saveMsg && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 border ${
            saveMsg.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-300"
              : "bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-300"
          }`}
        >
          {saveMsg.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 text-rose-500 shrink-0" />
          )}
          <span className="text-sm font-semibold">{saveMsg.text}</span>
        </div>
      )}
    </div>
  );
}
