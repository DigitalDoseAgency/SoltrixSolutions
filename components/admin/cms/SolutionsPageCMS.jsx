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
import Toast from "@/components/ui/toast";

function getInitialSolutionsCMSData(dbData = {}) {
  const merged = {};
  const baseKeys = Object.keys(baseSolutionsData || {});

  baseKeys.forEach((key) => {
    const base = baseSolutionsData[key] || {};
    const db = dbData[key] || {};

    const baseSlides = base.slides || [];
    const dbSlides = db.slides || [];
    const mergedSlides =
      dbSlides.length > 0
        ? dbSlides.map((s) => ({
            title: s.title || "",
            desc: s.desc || s.description || "",
            description: s.description || s.desc || "",
          }))
        : baseSlides.map((s) => ({
            title: s.title || "",
            desc: s.description || s.desc || "",
            description: s.description || s.desc || "",
          }));

    const baseSteps = base.steps || [];
    const dbSteps = db.steps || [];
    const mergedSteps =
      dbSteps.length > 0
        ? dbSteps.map((s) => ({
            label: s.label || s.stepTitle || "",
            title: s.title || "",
            desc: s.desc || s.description || "",
            description: s.description || s.desc || "",
          }))
        : baseSteps.map((s) => ({
            label: s.label || s.stepTitle || "",
            title: s.title || "",
            desc: s.description || s.desc || "",
            description: s.description || s.desc || "",
          }));

    merged[key] = {
      ...base,
      ...db,
      name: db.name || db.title || base.title || key,
      hero: {
        heading:
          db.hero?.heading ||
          db.hero?.title ||
          db.whyChooseTitle ||
          base.whyChooseTitle ||
          "",
        title:
          db.hero?.title ||
          db.hero?.heading ||
          db.whyChooseTitle ||
          base.whyChooseTitle ||
          "",
        description: db.hero?.description || db.hero?.subtitle || "",
        subtitle: db.hero?.subtitle || db.hero?.description || "",
      },
      slides: mergedSlides,
      steps: mergedSteps,
      section3Cards:
        db.section3Cards ||
        (base.detailedRows
          ? base.detailedRows.map((r) => ({
              title: r.title || "",
              desc: r.description || "",
            }))
          : []),
      sectionFourHeading:
        db.sectionFourHeading !== undefined
          ? db.sectionFourHeading
          : base.sectionFourHeading || "",
      sectionFourSubheading:
        db.sectionFourSubheading !== undefined
          ? db.sectionFourSubheading
          : base.sectionFourSubheading || "",
      tabs:
        db.tabs && db.tabs.length > 0
          ? db.tabs.map((t) => ({
              menuName: t.menuName || t.name || "",
              title: t.title || "",
              desc: t.desc || t.description || "",
              description: t.description || t.desc || "",
            }))
          : base.tabs
            ? base.tabs.map((t) => ({
                menuName: t.menuName || t.name || "",
                title: t.title || "",
                desc: t.description || t.desc || "",
                description: t.description || t.desc || "",
              }))
            : [],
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
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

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
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentHero = currentSolution.hero || {};
          const updatedHero = {
            ...currentHero,
            [field]: value,
          };
          if (field === "heading") {
            updatedHero.title = value;
          }
          if (field === "title") {
            updatedHero.heading = value;
          }
          if (field === "description") {
            updatedHero.subtitle = value;
          }
          if (field === "subtitle") {
            updatedHero.description = value;
          }

          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              hero: updatedHero,
              whyChooseTitle:
                field === "heading" || field === "title"
                  ? value
                  : currentSolution.whyChooseTitle,
              sectionFourSubheading:
                field === "description" || field === "subtitle"
                  ? value
                  : currentSolution.sectionFourSubheading,
            },
          };
        });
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

          const finalVal =
            field === "title"
              ? value.slice(0, 70)
              : field === "desc" || field === "description"
                ? value.slice(0, 170)
                : value;

          if (field === "desc" || field === "description") {
            updatedSlides[slideIdx] = {
              ...updatedSlides[slideIdx],
              desc: finalVal,
              description: finalVal,
            };
          } else {
            updatedSlides[slideIdx] = {
              ...updatedSlides[slideIdx],
              [field]: finalVal,
            };
          }

          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              slides: updatedSlides,
            },
          };
        });
      };

  const handleAddSolutionSlide = isControlled
    ? props.handleAddSolutionSlide
    : (solutionSlug) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentSlides = currentSolution.slides || [];

          if (currentSlides.length >= 3) {
            setToast({
              show: true,
              type: "error",
              message: "Maximum 3 slides allowed for Hero section.",
            });
            return prev;
          }

          const newSlide = {
            title: "New Hero Slide Title",
            desc: "Describe workflow features and benefits...",
            description: "Describe workflow features and benefits...",
          };
          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              slides: [...currentSlides, newSlide],
            },
          };
        });
      };

  const handleRemoveSolutionSlide = isControlled
    ? props.handleRemoveSolutionSlide
    : (solutionSlug, slideIdx) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentSlides = currentSolution.slides || [];

          if (currentSlides.length <= 1) {
            setToast({
              show: true,
              type: "error",
              message: "Minimum 1 slide is required for Hero section.",
            });
            return prev;
          }

          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              slides: currentSlides.filter((_, idx) => idx !== slideIdx),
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
          if (field === "desc" || field === "description") {
            updatedSteps[stepIdx] = {
              ...updatedSteps[stepIdx],
              desc: value,
              description: value,
            };
          } else {
            updatedSteps[stepIdx] = {
              ...updatedSteps[stepIdx],
              [field]: value,
            };
          }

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

          if (currentSteps.length >= 6) {
            setToast({
              show: true,
              type: "error",
              message: "Maximum 6 steps allowed for process section.",
            });
            return prev;
          }

          const newStep = {
            label: `Step 0${currentSteps.length + 1}`,
            title: "New Process Step",
            desc: "Describe step details...",
            description: "Describe step details...",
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

          if (currentSteps.length <= 3) {
            setToast({
              show: true,
              type: "error",
              message: "Minimum 3 steps are required for process section.",
            });
            return prev;
          }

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
          const currentCards =
            currentSolution.section3Cards || currentSolution.detailedRows || [];
          const updatedCards = [...currentCards];

          if (!updatedCards[cardIdx]) {
            updatedCards[cardIdx] = {};
          }
          if (field === "desc" || field === "description") {
            updatedCards[cardIdx] = {
              ...updatedCards[cardIdx],
              desc: value,
              description: value,
            };
          } else {
            updatedCards[cardIdx] = {
              ...updatedCards[cardIdx],
              [field]: value,
            };
          }

          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              section3Cards: updatedCards,
              detailedRows: updatedCards,
            },
          };
        });
      };

  const handleAddSolutionSection3Card = isControlled
    ? props.handleAddSolutionSection3Card
    : (solutionSlug) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentCards =
            currentSolution.section3Cards || currentSolution.detailedRows || [];

          if (currentCards.length >= 4) {
            setToast({
              show: true,
              type: "error",
              message: "Maximum 4 feature cards allowed for Section 3.",
            });
            return prev;
          }

          const newCard = {
            title: "New Solution Feature Overview",
            desc: "Describe workflow design, architecture and benefits...",
            description:
              "Describe workflow design, architecture and benefits...",
            image: "",
          };
          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              section3Cards: [...currentCards, newCard],
              detailedRows: [...currentCards, newCard],
            },
          };
        });
      };

  const handleRemoveSolutionSection3Card = isControlled
    ? props.handleRemoveSolutionSection3Card
    : (solutionSlug, cardIdx) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentCards =
            currentSolution.section3Cards || currentSolution.detailedRows || [];

          if (currentCards.length <= 2) {
            setToast({
              show: true,
              type: "error",
              message: "Minimum 2 feature cards are required for Section 3.",
            });
            return prev;
          }

          const updated = currentCards.filter((_, idx) => idx !== cardIdx);
          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              section3Cards: updated,
              detailedRows: updated,
            },
          };
        });
      };

  const handleSolutionTabChange = isControlled
    ? props.handleSolutionTabChange
    : (solutionSlug, tabIdx, field, value) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentTabs = currentSolution.tabs || [];
          const updatedTabs = [...currentTabs];

          if (!updatedTabs[tabIdx]) {
            updatedTabs[tabIdx] = {};
          }
          if (field === "desc" || field === "description") {
            updatedTabs[tabIdx] = {
              ...updatedTabs[tabIdx],
              desc: value,
              description: value,
            };
          } else if (field === "title") {
            updatedTabs[tabIdx] = {
              ...updatedTabs[tabIdx],
              title: value,
              menuName: value,
            };
          } else {
            updatedTabs[tabIdx] = {
              ...updatedTabs[tabIdx],
              [field]: value,
            };
          }

          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              tabs: updatedTabs,
            },
          };
        });
      };

  const handleAddSolutionTab = isControlled
    ? props.handleAddSolutionTab
    : (solutionSlug) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentTabs = currentSolution.tabs || [];

          if (currentTabs.length >= 4) {
            setToast({
              show: true,
              type: "error",
              message: "Maximum 4 tabs allowed for Section 4.",
            });
            return prev;
          }

          const newTab = {
            menuName: `New Tab 0${currentTabs.length + 1}`,
            title: "New Feature Tab Title",
            desc: "Describe interactive workflow features and benefits...",
            description:
              "Describe interactive workflow features and benefits...",
          };
          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              tabs: [...currentTabs, newTab],
            },
          };
        });
      };

  const handleRemoveSolutionTab = isControlled
    ? props.handleRemoveSolutionTab
    : (solutionSlug, tabIdx) => {
        setLocalData((prev) => {
          const currentSolution = prev[solutionSlug] || {};
          const currentTabs = currentSolution.tabs || [];

          if (currentTabs.length <= 1) {
            setToast({
              show: true,
              type: "error",
              message: "Minimum 1 tab is required for Section 4.",
            });
            return prev;
          }

          const updated = currentTabs.filter((_, idx) => idx !== tabIdx);
          return {
            ...prev,
            [solutionSlug]: {
              ...currentSolution,
              tabs: updated,
            },
          };
        });
      };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const res = await saveCMSAction({ solutionsCMSData: localData });
      if (res?.success) {
        setToast({
          show: true,
          type: "success",
          message:
            res.message || "Solutions Page CMS saved successfully to MongoDB!",
        });
      } else {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to save Solutions Page CMS.",
        });
      }
    } catch (err) {
      console.error("Save Solutions CMS error:", err);
      setToast({
        show: true,
        type: "error",
        message: "An error occurred while saving Solutions CMS.",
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
      heading: "ServiceNow Workflows",
      description: "Transform service delivery.",
    },
    slides: [],
    steps: [],
    section3Cards: [],
  };

  const slides = activeSolution.slides || [];
  const steps = activeSolution.steps || [];
  const section3Cards =
    activeSolution.section3Cards || activeSolution.detailedRows || [];
  const tabs = activeSolution.tabs || [];

  const getTabLabel = (key) => {
    const customLabels = {
      "it-workflows": "IT Workflows",
      "hr-workflows": "HR Workflows",
      "customer-workflows": "Customer Workflows",
      automation: "Automation Workflows",
    };
    if (customLabels[key]) return customLabels[key];
    const dataObj = solutionsCMSData[key];
    if (dataObj?.name) return dataObj.name;
    if (dataObj?.title) return dataObj.title;
    return key
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-zinc-500 gap-2.5 font-medium ">
        <Loader2 className="h-5 w-5 text-orange-500 animate-spin" />
        <span>Loading Solutions Page CMS data from database...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />

      {/* Solution Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 space-x-2 overflow-x-auto pb-px">
        {solutionKeys.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveSolutionTab(key)}
            className={`px-4 py-2.5 font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              effectiveTab === key
                ? "border-orange-500 text-orange-600 dark:text-orange-400"
                : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400"
            }`}
          >
            {getTabLabel(key)}
          </button>
        ))}
      </div>

      {/* ── SECTION 1: HERO SECTION SLIDES CAROUSEL ──────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 ">
        <CardHeader className=" border-b border-zinc-200/80 dark:border-zinc-800/80 py-2 px-6 flex flex-row items-center justify-between">
          <CardTitle className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Hero Section Carousel Slides — [{getTabLabel(effectiveTab)}]
            </span>
          </CardTitle>
          <Button
            type="button"
            size="sm"
            disabled={slides.length >= 3}
            onClick={() => handleAddSolutionSlide(effectiveTab)}
            className={`font-bold h-8 px-3 gap-1 transition-all ${
              slides.length >= 3
                ? "opacity-50 cursor-not-allowed bg-zinc-300 dark:bg-zinc-800 text-zinc-500"
                : "bg-orange-600 hover:bg-orange-500 text-white cursor-pointer"
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Hero Slide ({slides.length}/3)</span>
          </Button>
        </CardHeader>
        <CardContent className="px-6 py-2 space-y-6">
          <div className="space-y-4">
            <h4 className=" font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
              <Layers className="h-4 w-4 text-orange-500" />
              <span>Hero Carousel Slides ({slides.length}/3)</span>
            </h4>

            {slides.length === 0 ? (
              <p className="text-zinc-400 italic text-center py-4">
                No hero slides configured. Click &quot;Add Hero Slide&quot; to
                create one.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {slides.map((slide, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-3"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                      <div className="flex items-center gap-2">
                        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-orange-500 text-white font-black ">
                          0{idx + 1}
                        </span>
                        <span className="font-bold uppercase tracking-wider text-zinc-900 dark:text-white ">
                          Slide #{idx + 1}
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={slides.length <= 1}
                        onClick={() =>
                          handleRemoveSolutionSlide(effectiveTab, idx)
                        }
                        className={`h-7 px-2 font-semibold gap-1 transition-all ${
                          slides.length <= 1
                            ? "opacity-40 cursor-not-allowed text-zinc-400"
                            : "text-red-500 hover:text-red-700 cursor-pointer"
                        }`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </Button>
                    </div>

                    <div className="flex flex-col gap-1.5 w-full">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-bold uppercase text-zinc-500">
                          Slide Heading Title
                        </label>
                        <span
                          className={`text-sm font-mono font-bold ${
                            (slide.title || "").length >= 70
                              ? "text-amber-500 dark:text-amber-400"
                              : "text-zinc-400"
                          }`}
                        >
                          {(slide.title || "").length}/70
                        </span>
                      </div>
                      <Input
                        maxLength={70}
                        value={slide.title || ""}
                        onChange={(e) =>
                          handleSolutionSlideChange(
                            effectiveTab,
                            idx,
                            "title",
                            e.target.value.slice(0, 70),
                          )
                        }
                        placeholder="e.g. Modern HR Begins with Connected Workflows"
                        className="font-semibold"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 w-full">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-bold uppercase text-zinc-500">
                          Slide Subtitle / Description
                        </label>
                        <span
                          className={`text-sm font-mono font-bold ${
                            (slide.desc || slide.description || "").length >=
                            170
                              ? "text-amber-500 dark:text-amber-400"
                              : "text-zinc-400"
                          }`}
                        >
                          {(slide.desc || slide.description || "").length}/170
                        </span>
                      </div>
                      <textarea
                        rows={5}
                        maxLength={170}
                        value={slide.desc || slide.description || ""}
                        onChange={(e) =>
                          handleSolutionSlideChange(
                            effectiveTab,
                            idx,
                            "desc",
                            e.target.value.slice(0, 170),
                          )
                        }
                        placeholder="Enter slide description..."
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2  outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* ── SECTION 3: SOLUTION OVERVIEW & FEATURES (ZIG-ZAG ROWS) ──────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 ">
        <CardHeader className=" border-b border-zinc-200/80 dark:border-zinc-800/80 py-2 px-6 flex flex-row items-center justify-between">
          <CardTitle className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <LayoutGrid className="h-5 w-5 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Section 3: Overview & Feature Rows — [{getTabLabel(effectiveTab)}]
            </span>
          </CardTitle>
          <Button
            type="button"
            size="sm"
            disabled={section3Cards.length >= 4}
            onClick={() => handleAddSolutionSection3Card(effectiveTab)}
            className={`font-bold h-8 px-3 gap-1 transition-all ${
              section3Cards.length >= 4
                ? "opacity-50 cursor-not-allowed bg-zinc-300 dark:bg-zinc-800 text-zinc-500"
                : "bg-orange-600 hover:bg-orange-500 text-white cursor-pointer"
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Feature Card ({section3Cards.length}/4)</span>
          </Button>
        </CardHeader>
        <CardContent className="px-6 py-2 space-y-6">
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
              <Layers className="h-4 w-4 text-orange-500" />
              <span>Overview & Feature Rows ({section3Cards.length}/4)</span>
            </h4>

            {section3Cards.length === 0 ? (
              <p className="text-zinc-400 italic text-center py-4">
                No feature cards configured. Click &quot;Add Feature Card&quot;
                to create one.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {section3Cards.map((card, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-3"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                      <span className="font-bold uppercase tracking-wider text-orange-500">
                        Feature Card #{idx + 1}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={section3Cards.length <= 2}
                        onClick={() =>
                          handleRemoveSolutionSection3Card(effectiveTab, idx)
                        }
                        className={`h-7 px-2 font-semibold gap-1 transition-all ${
                          section3Cards.length <= 2
                            ? "opacity-40 cursor-not-allowed text-zinc-400"
                            : "text-red-500 hover:text-red-700 cursor-pointer"
                        }`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </Button>
                    </div>

                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="text-sm font-bold uppercase text-zinc-500">
                        Feature Title
                      </label>
                      <Input
                        value={card.title || ""}
                        onChange={(e) =>
                          handleSolutionSection3CardChange(
                            effectiveTab,
                            idx,
                            "title",
                            e.target.value,
                          )
                        }
                        placeholder="e.g. Intelligent Incident Management"
                        className="font-semibold"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="text-sm font-bold uppercase text-zinc-500">
                        Feature Description
                      </label>
                      <textarea
                        rows={3}
                        value={card.desc || card.description || ""}
                        onChange={(e) =>
                          handleSolutionSection3CardChange(
                            effectiveTab,
                            idx,
                            "desc",
                            e.target.value,
                          )
                        }
                        placeholder="Enter feature description..."
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* ── SECTION 4: DEMO ACTION TABS ─────────────────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className="border-b border-zinc-200/80 dark:border-zinc-800/80 py-2 px-6 flex flex-row items-center justify-between">
          <CardTitle className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Sliders className="h-5 w-5 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Section 4: Demo Action Tabs — [{getTabLabel(effectiveTab)}]
            </span>
          </CardTitle>
          <Button
            type="button"
            size="sm"
            disabled={tabs.length >= 4}
            onClick={() => handleAddSolutionTab(effectiveTab)}
            className={`font-bold h-8 px-3 gap-1 transition-all ${
              tabs.length >= 4
                ? "opacity-50 cursor-not-allowed bg-zinc-300 dark:bg-zinc-800 text-zinc-500"
                : "bg-orange-600 hover:bg-orange-500 text-white cursor-pointer"
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Tab ({tabs.length}/4)</span>
          </Button>
        </CardHeader>
        <CardContent className="px-6 py-2 space-y-6">
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
              <Layers className="h-4 w-4 text-orange-500" />
              <span>Tab Content Items ({tabs.length}/4)</span>
            </h4>

            {tabs.length === 0 ? (
              <p className="text-zinc-400 italic text-center py-4">
                No tabs configured. Click &quot;Add Tab&quot; to create one.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tabs.map((tab, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-3"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                      <span className="font-bold uppercase tracking-wider text-orange-500 text-xs">
                        Tab #{idx + 1}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={tabs.length <= 1}
                        onClick={() =>
                          handleRemoveSolutionTab(effectiveTab, idx)
                        }
                        className={`h-7 px-2 font-semibold gap-1 transition-all ${
                          tabs.length <= 1
                            ? "opacity-40 cursor-not-allowed text-zinc-400"
                            : "text-red-500 hover:text-red-700 cursor-pointer"
                        }`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </Button>
                    </div>

                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="text-sm font-bold uppercase text-zinc-500">
                        Tab Heading Title
                      </label>
                      <Input
                        value={tab.title || ""}
                        onChange={(e) =>
                          handleSolutionTabChange(
                            effectiveTab,
                            idx,
                            "title",
                            e.target.value,
                          )
                        }
                        placeholder="e.g. AI Control Tower"
                        className="font-semibold"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="text-sm font-bold uppercase text-zinc-500">
                        Tab Content Description
                      </label>
                      <textarea
                        rows={3}
                        value={tab.desc || tab.description || ""}
                        onChange={(e) =>
                          handleSolutionTabChange(
                            effectiveTab,
                            idx,
                            "desc",
                            e.target.value,
                          )
                        }
                        placeholder="Enter tab description..."
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* ── SECTION 5: PROCESS STEPS ─────────────────────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className=" border-b border-zinc-200/80 dark:border-zinc-800/80 py-2 px-6 flex flex-row items-center justify-between">
          <CardTitle className=" font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Footprints className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Section 3: Implementation Process Steps ({steps.length}/6)
            </span>
          </CardTitle>
          <Button
            type="button"
            size="sm"
            disabled={steps.length >= 6}
            onClick={() => handleAddSolutionStep(effectiveTab)}
            className={`font-bold h-8 px-3 gap-1 transition-all ${
              steps.length >= 6
                ? "opacity-50 cursor-not-allowed bg-zinc-300 dark:bg-zinc-800 text-zinc-500"
                : "bg-orange-600 hover:bg-orange-500 text-white cursor-pointer"
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Step ({steps.length}/6)</span>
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
                      disabled={steps.length <= 3}
                      onClick={() =>
                        handleRemoveSolutionStep(effectiveTab, idx)
                      }
                      className={`h-7 px-2 font-semibold gap-1 transition-all ${
                        steps.length <= 3
                          ? "opacity-40 cursor-not-allowed text-zinc-400"
                          : "text-red-500 hover:text-red-700 cursor-pointer"
                      }`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </Button>
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="text-sm font-bold uppercase text-zinc-500">
                      Step Title
                    </label>
                    <Input
                      value={step.title || ""}
                      onChange={(e) =>
                        handleSolutionStepChange(
                          effectiveTab,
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
                    <label className="text-sm font-bold uppercase text-zinc-500">
                      Step Description
                    </label>
                    <textarea
                      rows={4}
                      value={step.desc || step.description || ""}
                      onChange={(e) =>
                        handleSolutionStepChange(
                          effectiveTab,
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
