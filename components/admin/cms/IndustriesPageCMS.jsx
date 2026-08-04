"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  FileText,
  Heading,
  Sparkles,
  Plus,
  Trash2,
  LayoutGrid,
  Loader2,
  Save,
} from "lucide-react";
import Toast from "@/components/ui/toast";
import { getIndustriesPageCMSAction, saveCMSAction } from "@/actions/cms";
import { industriesData as baseIndustriesData } from "@/app/(client)/industries/_data/industries";

function getInitialIndustriesCMSData(dbData = {}) {
  const merged = {};
  const baseKeys = Object.keys(baseIndustriesData || {});

  baseKeys.forEach((key) => {
    const base = baseIndustriesData[key] || {};
    const db = dbData[key] || {};

    const defaultCards = base.section3?.solutions
      ? base.section3.solutions.map((s) => ({
          title: s.title || "",
          desc: s.description || "",
        }))
      : [];

    merged[key] = {
      name: db.name,
      heroTitle: db.heroTitle,
      heroSubtitle: db.heroSubtitle,
      section3Cards: db.section3Cards,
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

export default function IndustriesPageCMS(props) {
  const isControlled = props.handleIndustryChange !== undefined;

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
      async function loadIndustriesData() {
        setLoading(true);
        try {
          const res = await getIndustriesPageCMSAction();
          const dbData = res?.success && res?.data ? res.data : {};
          setLocalData(getInitialIndustriesCMSData(dbData));
        } catch (err) {
          console.error("Error fetching Industries Page CMS data:", err);
          setLocalData(getInitialIndustriesCMSData({}));
        } finally {
          setLoading(false);
        }
      }
      loadIndustriesData();
    }
  }, [isControlled]);

  const industriesCMSData = isControlled
    ? props.industriesCMSData || {}
    : localData || {};

  const handleIndustryChange = isControlled
    ? props.handleIndustryChange
    : (industrySlug, field, value) => {
        setLocalData((prev) => ({
          ...prev,
          [industrySlug]: {
            ...prev[industrySlug],
            [field]: value,
          },
        }));
      };

  const handleIndustrySection3CardChange = isControlled
    ? props.handleIndustrySection3CardChange
    : (industrySlug, cardIdx, field, value) => {
        setLocalData((prev) => {
          const currentIndustry = prev[industrySlug] || {};
          const currentCards = currentIndustry.section3Cards || [];
          const updatedCards = [...currentCards];

          if (!updatedCards[cardIdx]) {
            updatedCards[cardIdx] = {};
          }
          updatedCards[cardIdx] = { ...updatedCards[cardIdx], [field]: value };

          return {
            ...prev,
            [industrySlug]: {
              ...currentIndustry,
              section3Cards: updatedCards,
            },
          };
        });
      };

  const handleAddIndustrySection3Card = isControlled
    ? props.handleAddIndustrySection3Card
    : (industrySlug) => {
        setLocalData((prev) => {
          const currentIndustry = prev[industrySlug] || {};
          const currentCards = currentIndustry.section3Cards || [];

          if (currentCards.length >= 4) {
            setToast({
              show: true,
              type: "error",
              message: "Maximum 4 capability cards allowed per industry.",
            });
            return prev;
          }

          const newCard = {
            title: "New Industry Capability",
            desc: "Describe industry-specific capability...",
          };
          return {
            ...prev,
            [industrySlug]: {
              ...currentIndustry,
              section3Cards: [...currentCards, newCard],
            },
          };
        });
      };

  const handleRemoveIndustrySection3Card = isControlled
    ? props.handleRemoveIndustrySection3Card
    : (industrySlug, cardIdx) => {
        setLocalData((prev) => {
          const currentIndustry = prev[industrySlug] || {};
          const currentCards = currentIndustry.section3Cards || [];
          return {
            ...prev,
            [industrySlug]: {
              ...currentIndustry,
              section3Cards: currentCards.filter((_, idx) => idx !== cardIdx),
            },
          };
        });
      };

  const handleSaveAll = async () => {
    setSaving(true);
    setToast((prev) => ({ ...prev, show: false }));
    try {
      const res = await saveCMSAction({ industriesCMSData: localData });
      if (res.success) {
        setToast({
          show: true,
          type: "success",
          message:
            res.message || "Industries Page CMS saved successfully to MongoDB!",
        });
      } else {
        setToast({
          show: true,
          type: "error",
          message: res.error || "Failed to save Industries Page CMS.",
        });
      }
    } catch (err) {
      console.error("Save Industries CMS error:", err);
      setToast({
        show: true,
        type: "error",
        message: "An error occurred while saving Industries CMS.",
      });
    } finally {
      setSaving(false);
    }
  };

  const industryKeys = Object.keys(industriesCMSData);
  const [activeIndustryTab, setActiveIndustryTab] =
    useState("financial-services");

  const effectiveTab =
    industryKeys.length > 0 && industryKeys.includes(activeIndustryTab)
      ? activeIndustryTab
      : industryKeys[0] || "financial-services";

  const activeIndustry = industriesCMSData[effectiveTab] || {
    name: "Industry",
    heroTitle: "",
    heroSubtitle: "",
    section3Cards: [],
  };

  const section3Cards = activeIndustry.section3Cards || [];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-zinc-500 gap-2.5 font-medium ">
        <Loader2 className="h-5 w-5 text-orange-500 animate-spin" />
        <span>Loading Industries Page CMS data from database...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Industry Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 space-x-2 overflow-x-auto pb-px">
        {[
          { key: "financial-services", label: "Financial Services" },
          { key: "public-sector", label: "Public Sector" },
          { key: "healthcare", label: "Healthcare" },
          { key: "higher-education", label: "Higher Education" },
          { key: "manufacturing", label: "Manufacturing" },
          { key: "retail", label: "Retail" },
          { key: "non-profit", label: "Non-Profit" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveIndustryTab(tab.key)}
            className={`px-4 py-2.5 font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              effectiveTab === tab.key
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
        <CardHeader className=" border-b border-zinc-200/80 dark:border-zinc-800/80 py-2 px-6">
          <CardTitle className=" font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Hero Section — [{activeIndustryTab}]
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-6 py-2 space-y-4">
          <div className="flex flex-col gap-1.5 w-full">
            <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
              <Heading className="h-3.5 w-3.5 text-orange-500" />
              <span>Hero Heading Title</span>
            </label>
            <Input
              value={activeIndustry.heroTitle || ""}
              onChange={(e) =>
                handleIndustryChange(
                  activeIndustryTab,
                  "heroTitle",
                  e.target.value,
                )
              }
              placeholder="e.g. Financial Services Workflows"
              className="font-semibold text-zinc-900 dark:text-white"
            />
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-orange-500" />
              <span>Hero Subtitle Description</span>
            </label>
            <textarea
              rows={3}
              value={activeIndustry.heroSubtitle || ""}
              onChange={(e) =>
                handleIndustryChange(
                  activeIndustryTab,
                  "heroSubtitle",
                  e.target.value,
                )
              }
              placeholder="Enter hero subtitle description..."
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2  outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </CardContent>
      </Card>

      {/* ── SECTION 2: INDUSTRY-SPECIFIC CAPABILITIES ───────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className=" border-b border-zinc-200/80 dark:border-zinc-800/80 py-2 px-6 flex flex-row items-center justify-between">
          <CardTitle className=" font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <LayoutGrid className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Industry Specific Solutions & Capabilities (ZIG ZAG design)
            </span>
          </CardTitle>
          <Button
            type="button"
            size="sm"
            disabled={section3Cards.length >= 4}
            onClick={() => handleAddIndustrySection3Card(activeIndustryTab)}
            className={`font-bold h-8 px-3 gap-1 transition-all ${
              section3Cards.length >= 4
                ? "opacity-50 cursor-not-allowed bg-zinc-300 dark:bg-zinc-800 text-zinc-500"
                : "bg-orange-600 hover:bg-orange-500 text-white cursor-pointer"
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Capability Card ({section3Cards.length}/4)</span>
          </Button>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          {section3Cards.length === 0 ? (
            <p className=" text-zinc-400 italic text-center py-4">
              No capability cards configured for this industry. Click &quot;Add
              Capability Card&quot; to create one.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {section3Cards.map((card, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-3"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                    <span className=" font-bold uppercase tracking-wider text-orange-500">
                      SOLUTION #{idx + 1}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        handleRemoveIndustrySection3Card(activeIndustryTab, idx)
                      }
                      className="text-red-500 hover:text-red-700 h-7 px-2  font-semibold gap-1 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </Button>
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="text-[10px] font-bold uppercase text-zinc-500">
                      Capability Title
                    </label>
                    <Input
                      value={card.title || ""}
                      onChange={(e) =>
                        handleIndustrySection3CardChange(
                          activeIndustryTab,
                          idx,
                          "title",
                          e.target.value,
                        )
                      }
                      placeholder="e.g. Regulatory Compliance Automation"
                      className="font-semibold "
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="text-[10px] font-bold uppercase text-zinc-500">
                      Capability Description
                    </label>
                    <textarea
                      rows={5}
                      value={card.description || ""}
                      onChange={(e) =>
                        handleIndustrySection3CardChange(
                          activeIndustryTab,
                          idx,
                          "description",
                          e.target.value,
                        )
                      }
                      placeholder="Enter capability description..."
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2  outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── STICKY SAVE ALL CHANGES BUTTON ────────────────────────────────────── */}
      <div className="sticky bottom-4 z-40 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 rounded-xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200/90 dark:border-zinc-800/90 shadow-2xl ring-1 ring-black/5 dark:ring-white/5 transition-all">
        <div className="flex items-center gap-3">
          <Save className="h-5 w-5 text-orange-500 shrink-0" />
          <span className="text-sm sm:text-base font-semibold text-zinc-800 dark:text-zinc-200">
            Save changes to persist all Industries Page CMS updates directly to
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
