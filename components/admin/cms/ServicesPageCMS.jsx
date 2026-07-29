"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  FileText,
  Heading,
  Footprints,
  Sparkles,
  Loader2,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { getServicesPageCMSAction, saveCMSAction } from "@/actions/cms";
import { servicesData as baseServicesData } from "@/app/(client)/services/_data/service";

function getInitialServicesCMSData(dbData = {}) {
  const merged = {};
  const baseKeys = Object.keys(baseServicesData || {});

  baseKeys.forEach((key) => {
    const base = baseServicesData[key] || {};
    const db = dbData[key] || {};

    const defaultApproach = base.sectionSixSteps
      ? base.sectionSixSteps.map((s) => ({
          title: s.title || s.stepTitle || "",
          desc: s.description || "",
        }))
      : [];

    merged[key] = {
      name: db.name || db.title || base.title || key,
      hero: {
        tag: db.hero?.tag || db.badge || base.badge || "Service Capability",
        heading: db.hero?.heading || db.hero?.tagline || db.tagline || base.tagline || base.title || "",
        description: db.hero?.description || db.description || base.description || "",
      },
      approachCards: db.approachCards || (db.sectionSixSteps ? db.sectionSixSteps.map(s => ({ title: s.title || s.stepTitle, desc: s.description })) : defaultApproach),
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
  const [saveMsg, setSaveMsg] = useState(null);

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

  const handleServiceApproachCardChange = isControlled
    ? props.handleServiceApproachCardChange
    : (serviceSlug, cardIdx, field, value) => {
        setLocalData((prev) => {
          const currentService = prev[serviceSlug] || {};
          const currentApproach = currentService.approachCards || [];
          const updatedCards = [...currentApproach];

          if (!updatedCards[cardIdx]) {
            updatedCards[cardIdx] = {};
          }
          updatedCards[cardIdx] = { ...updatedCards[cardIdx], [field]: value };

          return {
            ...prev,
            [serviceSlug]: {
              ...currentService,
              approachCards: updatedCards,
            },
          };
        });
      };

  const handleSaveAll = async () => {
    setSaving(true);
    setSaveMsg(null);
    try {
      const res = await saveCMSAction({ servicesCMSData: localData });
      if (res.success) {
        setSaveMsg({
          type: "success",
          text: res.message || "Services Page CMS saved successfully to MongoDB!",
        });
      } else {
        setSaveMsg({
          type: "error",
          text: res.error || "Failed to save Services Page CMS.",
        });
      }
    } catch (err) {
      console.error("Save Services CMS error:", err);
      setSaveMsg({
        type: "error",
        text: "An error occurred while saving Services CMS.",
      });
    } finally {
      setSaving(false);
    }
  };

  const serviceKeys = Object.keys(servicesCMSData);
  const [activeServiceTab, setActiveServiceTab] = useState("consulting-strategy");

  const effectiveTab =
    serviceKeys.length > 0 && serviceKeys.includes(activeServiceTab)
      ? activeServiceTab
      : serviceKeys[0] || "consulting-strategy";

  const activeService = servicesCMSData[effectiveTab] || {
    name: "Service",
    hero: {
      tag: "Enterprise Advisory",
      heading: "Strategic ServiceNow Architecture",
      description: "Transform your enterprise workflows.",
    },
    approachCards: [],
  };

  const approachCards = activeService.approachCards || [];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-zinc-500 gap-2.5 font-medium text-sm">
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
    "remediation": "Remediation",
  };

  return (
    <div className="space-y-8">
      {/* ── SERVICE SELECTOR TOP BAR ─────────────────────────────────────── */}
      <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-orange-500" />
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            Services Page Content Manager
          </h2>
        </div>
        <span className="font-semibold px-2.5 py-1 text-xs rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900">
          {serviceKeys.length} Services Managed
        </span>
      </div>

      {/* Service Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 space-x-2 overflow-x-auto pb-px">
        {serviceKeys.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveServiceTab(key)}
            className={`px-4 py-2.5 font-bold text-xs border-b-2 transition-all cursor-pointer whitespace-nowrap ${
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
        <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-6">
          <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Hero Section — [{tabLabels[effectiveTab] || effectiveTab}]
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-orange-500" />
                <span>Hero Tag / Badge</span>
              </label>
              <Input
                value={activeService.hero?.tag || ""}
                onChange={(e) =>
                  handleServiceHeroChange(
                    effectiveTab,
                    "tag",
                    e.target.value,
                  )
                }
                placeholder="e.g. Strategic Advisory"
                className="font-semibold text-zinc-900 dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                <Heading className="h-3.5 w-3.5 text-orange-500" />
                <span>Hero Heading Title</span>
              </label>
              <Input
                value={activeService.hero?.heading || ""}
                onChange={(e) =>
                  handleServiceHeroChange(
                    effectiveTab,
                    "heading",
                    e.target.value,
                  )
                }
                placeholder="e.g. Strategic ServiceNow Architecture"
                className="font-semibold text-zinc-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-orange-500" />
              <span>Hero Description Subtitle</span>
            </label>
            <textarea
              rows={3}
              value={activeService.hero?.description || ""}
              onChange={(e) =>
                handleServiceHeroChange(
                  effectiveTab,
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

      {/* ── SECTION 2: OUR APPROACH CARDS ────────────────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-6">
          <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Footprints className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Section 2: Our Approach Feature Cards
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {approachCards.map((card, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-3"
              >
                <div className="flex items-center gap-2 pb-2 border-b border-zinc-200 dark:border-zinc-800">
                  <span className="flex items-center justify-center h-6 w-6 rounded-full bg-orange-500 text-white text-xs font-black">
                    0{idx + 1}
                  </span>
                  <span className="font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-white">
                    Card #{idx + 1}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 w-full">
                  <label className="text-[10px] font-bold uppercase text-zinc-500">
                    Card Title
                  </label>
                  <Input
                    value={card.title || ""}
                    onChange={(e) =>
                      handleServiceApproachCardChange(
                        effectiveTab,
                        idx,
                        "title",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. Discovery & Audit"
                    className="font-semibold text-xs"
                  />
                </div>

                <div className="flex flex-col gap-1.5 w-full">
                  <label className="text-[10px] font-bold uppercase text-zinc-500">
                    Card Description
                  </label>
                  <textarea
                    rows={3}
                    value={card.desc || card.description || ""}
                    onChange={(e) =>
                      handleServiceApproachCardChange(
                        effectiveTab,
                        idx,
                        "desc",
                        e.target.value,
                      )
                    }
                    placeholder="Enter card description..."
                    className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>
              </div>
            ))}
          </div>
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
                  Save Services Content Changes
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Persist all service titles, hero badges, headings, and approach cards to MongoDB.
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
