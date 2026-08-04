"use client";
import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  FileText,
  Heading,
  Footprints,
  Sparkles,
  LayoutGrid,
  Loader2,
  Save,
  Trash2,
  Plus,
} from "lucide-react";
import { getServicesPageCMSAction, saveCMSAction } from "@/actions/cms";
import { servicesData as baseServicesData } from "@/app/(client)/services/_data/service";
import Toast from "@/components/ui/toast";

function getInitialServicesCMSData(dbData = {}) {
  const merged = {};
  const baseKeys = Object.keys(baseServicesData || {});

  baseKeys.forEach((key) => {
    const base = baseServicesData[key] || {};
    const db = dbData[key] || {};

    const defaultSteps = base.sectionSixSteps
      ? base.sectionSixSteps.map((s) => ({
          title: s.title || "",
          description: s.description || "",
        }))
      : [];

    const defaultSectionFourTabs = base.sectionFourTabs
      ? base.sectionFourTabs.map((t) => ({
          title: t.title || "",
          description: t.description || "",
        }))
      : [];

    merged[key] = {
      name: db.name || key,
      hero: {
        heading: db.hero?.heading || "",
        description: db.hero?.description || "",
      },
      sectionFourTabs:
        db.sectionFourTabs && db.sectionFourTabs.length > 0
          ? db.sectionFourTabs
          : defaultSectionFourTabs,
      steps:
        db.steps ||
        (db.sectionSixSteps
          ? db.sectionSixSteps.map((s) => ({
              title: s.title,
              description: s.description,
            }))
          : defaultSteps),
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

export default function ServicesPageCMS(props) {
  const isControlled = props.handleServiceHeroChange !== undefined;

  const [localData, setLocalData] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    if (!isControlled) {
      async function loadServicesData() {
        setLoading(true);
        try {
          const res = await getServicesPageCMSAction();
          const dbData = res?.success && res?.data ? res.data : {};
          setLocalData(getInitialServicesCMSData(dbData));
        } catch (err) {
          console.error("Error fetching Services Page CMS data:", err);
          setLocalData(getInitialServicesCMSData({}));
        } finally {
          setLoading(false);
        }
      }
      loadServicesData();
    }
  }, [isControlled]);

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, message: "", type: "success" });
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const servicesCMSData = isControlled
    ? props.servicesCMSData || {}
    : localData || {};

  const handleServiceHeroChange = isControlled
    ? props.handleServiceHeroChange
    : (serviceSlug, field, value) => {
        setLocalData((prev) => ({
          ...prev,
          [serviceSlug]: {
            ...prev[serviceSlug],
            hero: {
              ...prev[serviceSlug]?.hero,
              [field]: value,
            },
          },
        }));
      };

  const handleSectionFourTabChange = isControlled
    ? props.handleSectionFourTabChange
    : (serviceSlug, tabIdx, field, value) => {
        setLocalData((prev) => {
          const currentService = prev[serviceSlug] || {};
          const currentTabs = currentService.sectionFourTabs || [];
          const updatedTabs = [...currentTabs];

          if (!updatedTabs[tabIdx]) {
            updatedTabs[tabIdx] = {};
          }

          if (field === "title") {
            updatedTabs[tabIdx] = {
              ...updatedTabs[tabIdx],
              title: value,
            };
          } else {
            updatedTabs[tabIdx] = { ...updatedTabs[tabIdx], [field]: value };
          }

          return {
            ...prev,
            [serviceSlug]: {
              ...currentService,
              sectionFourTabs: updatedTabs,
            },
          };
        });
      };

  const handleAddSectionFourTab = isControlled
    ? props.handleAddSectionFourTab
    : (serviceSlug) => {
        setLocalData((prev) => {
          const currentService = prev[serviceSlug] || {};
          const currentTabs = currentService.sectionFourTabs || [];
          if (currentTabs.length >= 6) return prev;

          const newTab = {
            title: `New Feature Tab ${currentTabs.length + 1}`,
            description: "",
          };

          return {
            ...prev,
            [serviceSlug]: {
              ...currentService,
              sectionFourTabs: [...currentTabs, newTab],
            },
          };
        });
      };

  const handleRemoveSectionFourTab = isControlled
    ? props.handleRemoveSectionFourTab
    : (serviceSlug, tabIdx) => {
        setLocalData((prev) => {
          const currentService = prev[serviceSlug] || {};
          const currentTabs = currentService.sectionFourTabs || [];
          if (currentTabs.length <= 1) return prev;

          const updatedTabs = currentTabs.filter((_, idx) => idx !== tabIdx);

          return {
            ...prev,
            [serviceSlug]: {
              ...currentService,
              sectionFourTabs: updatedTabs,
            },
          };
        });
      };

  const handleServiceStepCardChange = isControlled
    ? props.handleServiceStepCardChange
    : (serviceSlug, cardIdx, field, value) => {
        setLocalData((prev) => {
          const currentService = prev[serviceSlug] || {};
          const currentStep = currentService.steps || [];
          const updatedCards = [...currentStep];

          if (!updatedCards[cardIdx]) {
            updatedCards[cardIdx] = {};
          }
          updatedCards[cardIdx] = { ...updatedCards[cardIdx], [field]: value };

          return {
            ...prev,
            [serviceSlug]: {
              ...currentService,
              steps: updatedCards,
            },
          };
        });
      };

  const handleAddSteps = (serviceSlug) => {
    setLocalData((prev) => {
      const currentService = prev[serviceSlug] || {};
      const currentStep = currentService.steps || [];
      if (currentStep.length >= 6) return prev;

      const newStep = {
        title: `Step ${currentStep.length + 1}`,
        description: "",
      };

      return {
        ...prev,
        [serviceSlug]: {
          ...currentService,
          steps: [...currentStep, newStep],
        },
      };
    });
  };

  const handleRemoveSteps = (serviceSlug, stepIdx) => {
    setLocalData((prev) => {
      const currentService = prev[serviceSlug] || {};
      const currentSteps = currentService.steps || [];
      if (currentSteps.length <= 3) return prev;

      const updatedCards = currentSteps.filter((_, idx) => idx !== stepIdx);

      return {
        ...prev,
        [serviceSlug]: {
          ...currentService,
          steps: updatedCards,
        },
      };
    });
  };

  const handleSaveAll = async () => {
    setSaving(true);

    setToast((prev) => ({ ...prev, show: false }));
    try {
      const res = await saveCMSAction({ servicesCMSData: localData });
      if (res.success) {
        setToast({
          show: true,
          type: "success",
          message:
            res.message || "Services Page CMS saved successfully to MongoDB!",
        });
      } else {
        setToast({
          show: true,
          type: "error",
          message: res.error || "Failed to save Services Page CMS.",
        });
      }
    } catch (err) {
      console.error("Save Services CMS error:", err);
      setToast({
        show: true,
        type: "error",
        message: "An error occurred while saving Services CMS.",
      });
    } finally {
      setSaving(false);
    }
  };

  const serviceKeys = Object.keys(servicesCMSData);
  const [activeServiceTab, setActiveServiceTab] = useState(
    "consulting-strategy",
  );

  const effectiveTab =
    serviceKeys.length > 0 && serviceKeys.includes(activeServiceTab)
      ? activeServiceTab
      : serviceKeys[0] || "consulting-strategy";

  const activeService = servicesCMSData[effectiveTab] || {
    name: "Service",
    hero: {
      heading: "Strategic ServiceNow Architecture",
      description: "Transform your enterprise workflows.",
    },
    steps: [],
  };

  const steps = activeService.steps || [];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-zinc-500 gap-2.5 font-medium ">
        <Loader2 className="h-5 w-5 text-orange-500 animate-spin" />
        <span>Loading Services Page CMS data from database...</span>
      </div>
    );
  }

  const tabLabels = {
    "consulting-strategy": "Consulting & Strategy",
    "implementation-integration": "Implementation & Integration",
    "managed-services": "Managed Services",
    "enterprise-workflows": "Enterprise Workflows",
    "security-risk-operations": "Security & Risk Operations",
    remediation: "Remediation",
  };

  return (
    <div className="space-y-8">
      {/* Service Tabs */}
      <div className="flex  dark:border-zinc-800 space-x-1 overflow-x-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-px">
        {serviceKeys.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveServiceTab(key)}
            className={`px-2 py-2.5 font-semibold text-lg border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              effectiveTab === key
                ? "border-orange-500 text-orange-600 dark:text-orange-400"
                : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400"
            }`}
          >
            {servicesCMSData[key]?.name || tabLabels[key] || key}
          </button>
        ))}
      </div>

      {/* ── SECTION 1: HERO BANNER ────────────────────────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className="border-b border-zinc-200/80 dark:border-zinc-800/80  px-6">
          <CardTitle className=" font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Hero Section — [{tabLabels[effectiveTab] || effectiveTab}]
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-6 py-3 space-y-4">
          <div className="flex flex-col gap-1.5 w-full">
            <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5">
                <Heading className="h-3.5 w-3.5 text-orange-500" />
                <span>Hero Heading Title</span>
              </div>
              <span className="text-sm font-medium">
                {activeService.hero?.heading?.length || 0} / 80
              </span>
            </label>
            <Input
              value={activeService.hero?.heading || ""}
              onChange={(e) =>
                handleServiceHeroChange(effectiveTab, "heading", e.target.value)
              }
              placeholder="e.g. Strategic ServiceNow Architecture"
              className="font-semibold text-zinc-900 dark:text-white"
              maxLength={80}
            />
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5 text-orange-500" />
                <span>Hero Description Subtitle</span>
              </div>
              <span className="text-sm font-medium">
                {activeService.hero?.description?.length || 0} / 200
              </span>
            </label>
            <textarea
              rows={3}
              maxLength={200}
              value={activeService.hero?.description || ""}
              onChange={(e) =>
                handleServiceHeroChange(
                  effectiveTab,
                  "description",
                  e.target.value,
                )
              }
              placeholder="Enter hero description..."
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2  outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </CardContent>
      </Card>

      {/* ── SECTION 4: WHY CHOOSE SOLTRIX (SHOWCASE TABS) ────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90">
        <CardHeader className=" border-b border-zinc-200/80 dark:border-zinc-800/80 py-2 px-6 flex flex-row items-center justify-between">
          <CardTitle className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <LayoutGrid className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Section 4: Why Choose Soltrix (Feature Tabs) — [
              {tabLabels[effectiveTab] || effectiveTab}]
            </span>
          </CardTitle>
          <Button
            type="button"
            size="sm"
            onClick={() => handleAddSectionFourTab(effectiveTab)}
            disabled={(activeService.sectionFourTabs || []).length >= 6}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Tab ({(activeService.sectionFourTabs || []).length}/6)</span>
          </Button>
        </CardHeader>
        <CardContent className="px-6 py-2 space-y-4">
          {/* Showcase Tabs List */}
          <div>
            <label className="font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 block mb-3">
              Why Choose Showcase Tabs
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(activeService.sectionFourTabs || []).map((tab, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-3"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center justify-center h-7 w-7 rounded-full bg-orange-500 text-white font-bold text-xs">
                        0{idx + 1}
                      </span>
                      <span className="font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                        Tab #{idx + 1}
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveSectionFourTab(effectiveTab, idx)}
                      disabled={(activeService.sectionFourTabs || []).length <= 1}
                      className="text-red-500 hover:text-red-700 h-7 px-2 font-semibold flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </Button>
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label className=" font-bold uppercase text-zinc-500 flex items-center justify-between">
                      <span>Tab Heading</span>
                      <span className=" font-medium">
                        {tab.title.length} / 45
                      </span>
                    </label>
                    <Input
                      value={tab.title}
                      onChange={(e) =>
                        handleSectionFourTabChange(
                          effectiveTab,
                          idx,
                          "title",
                          e.target.value,
                        )
                      }
                      placeholder="e.g. Vendor-Neutral Recommendations"
                      className="font-semibold"
                      maxLength={45}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label className=" font-bold uppercase text-zinc-500">
                      Tab Description
                    </label>
                    <textarea
                      rows={3}
                      value={tab.description || ""}
                      onChange={(e) =>
                        handleSectionFourTabChange(
                          effectiveTab,
                          idx,
                          "description",
                          e.target.value,
                        )
                      }
                      placeholder="Enter tab description..."
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── SECTION 6: OUR APPROACH STEPS ────────────────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90">
        <CardHeader className="border-b border-zinc-200/80 dark:border-zinc-800/80 py-2 px-6 flex flex-row items-center justify-between">
          <CardTitle className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Footprints className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Section 6: Our Approach Steps — [
              {tabLabels[effectiveTab] || effectiveTab}]
            </span>
          </CardTitle>
          <Button
            type="button"
            size="sm"
            onClick={() => handleAddSteps(effectiveTab)}
            disabled={steps.length >= 6}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold  px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Step ({steps.length}/6)</span>
          </Button>
        </CardHeader>
        <CardContent className="px-6 py-2 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {steps.map((card, idx) => (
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
                      Step #{idx + 1}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveSteps(effectiveTab, idx)}
                    disabled={steps.length <= 3}
                    title={
                      steps.length <= 3
                        ? "Minimum 3 steps required"
                        : "Remove Step"
                    }
                    className="p-1 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-zinc-400 disabled:hover:bg-transparent cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-col gap-1.5 w-full">
                  <label className="font-bold uppercase text-zinc-500 ">
                    Step Title
                  </label>
                  <Input
                    value={card.title || ""}
                    onChange={(e) =>
                      handleServiceStepCardChange(
                        effectiveTab,
                        idx,
                        "title",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. Discovery & Audit"
                    className="font-semibold"
                  />
                </div>

                <div className="flex flex-col gap-1.5 w-full">
                  <label className="font-bold uppercase text-zinc-500 ">
                    Step Description
                  </label>
                  <textarea
                    rows={5}
                    value={card.description || ""}
                    onChange={(e) =>
                      handleServiceStepCardChange(
                        effectiveTab,
                        idx,
                        "description",
                        e.target.value,
                      )
                    }
                    placeholder="Enter step description..."
                    className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ── STICKY SAVE ALL CHANGES BUTTON ────────────────────────────────────── */}
      <div className="sticky bottom-4 z-40 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 rounded-xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200/90 dark:border-zinc-800/90 shadow-2xl ring-1 ring-black/5 dark:ring-white/5 transition-all">
        <div className="flex items-center gap-3">
          <Save className="h-5 w-5 text-orange-500 shrink-0" />
          <span className="text-sm sm:text-base font-semibold text-zinc-800 dark:text-zinc-200">
            Save changes to persist all Services Page CMS updates directly to
            database.
          </span>
        </div>
        <Button
          type="button"
          disabled={saving}
          onClick={() => setShowConfirmModal(true)}
          className="bg-orange-600 hover:bg-orange-500 text-white font-bold text-base sm:text-lg px-6 py-2.5 h-11 gap-2 cursor-pointer shadow-lg w-full sm:w-auto shrink-0 transition-all active:scale-95"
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

      {/* ── CONFIRM SAVE MODAL ────────────────────────────────────────── */}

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
