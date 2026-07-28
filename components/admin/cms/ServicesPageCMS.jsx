"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  FileText,
  Layers,
  Heading,
  Eye,
  Sliders,
  Footprints,
  Plus,
  Trash2,
  Sparkles,
  Loader2,
} from "lucide-react";
import { getServicesPageCMSAction } from "@/actions/cms";

export default function ServicesPageCMS(props) {
  const isControlled = props.handleServiceHeroChange !== undefined;

  const [localData, setLocalData] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isControlled) {
      async function loadServicesData() {
        setLoading(true);
        try {
          const res = await getServicesPageCMSAction();
          if (res.success && res.data) {
            setLocalData(res.data);
          }
        } catch (err) {
          console.error("Error fetching Services Page CMS data:", err);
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

  const serviceKeys = Object.keys(servicesCMSData);
  const [activeServiceTab, setActiveServiceTab] = useState(
    serviceKeys[0] || "consulting-strategy",
  );

  useEffect(() => {
    if (serviceKeys.length > 0 && !serviceKeys.includes(activeServiceTab)) {
      setActiveServiceTab(serviceKeys[0]);
    }
  }, [servicesCMSData]);

  const activeService = servicesCMSData[activeServiceTab] || {
    name: "Service",
    hero: {
      tag: "Enterprise Consulting",
      heading: "Strategic ServiceNow Architecture & Digital Roadmap",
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
        <span className=" font-semibold px-2.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900">
          {serviceKeys.length > 0 ? serviceKeys.length : 5} Services Managed
        </span>
      </div>

      {/* Service Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 space-x-2 overflow-x-auto pb-px">
        {[
          { key: "consulting-strategy", label: "Consulting & Strategy" },
          { key: "implementation-customization", label: "Implementation" },
          { key: "managed-services", label: "Managed Services" },
          { key: "integration-automation", label: "Integration & AI" },
          { key: "training-adoption", label: "Training & Adoption" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveServiceTab(tab.key)}
            className={`px-4 py-2.5  font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeServiceTab === tab.key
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
              Hero Section — [{activeServiceTab}]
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
                value={activeService.hero?.tag || ""}
                onChange={(e) =>
                  handleServiceHeroChange(
                    activeServiceTab,
                    "tag",
                    e.target.value,
                  )
                }
                placeholder="e.g. Enterprise Consulting"
                className="font-semibold text-zinc-900 dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                <Heading className="h-3.5 w-3.5 text-orange-500" />
                <span>Hero Heading Title</span>
              </label>
              <Input
                value={activeService.hero?.heading || ""}
                onChange={(e) =>
                  handleServiceHeroChange(
                    activeServiceTab,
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
            <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-orange-500" />
              <span>Hero Description Subtitle</span>
            </label>
            <textarea
              rows={3}
              value={activeService.hero?.description || ""}
              onChange={(e) =>
                handleServiceHeroChange(
                  activeServiceTab,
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {approachCards.map((card, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-3"
              >
                <div className="flex items-center gap-2 pb-2 border-b border-zinc-200 dark:border-zinc-800">
                  <span className="flex items-center justify-center h-6 w-6 rounded-full bg-orange-500 text-white  font-black">
                    0{idx + 1}
                  </span>
                  <span className="font-bold  uppercase tracking-wider text-zinc-900 dark:text-white">
                    Approach Card #{idx + 1}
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
                        activeServiceTab,
                        idx,
                        "title",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. Discovery & Audit"
                    className="font-semibold "
                  />
                </div>

                <div className="flex flex-col gap-1.5 w-full">
                  <label className="text-[10px] font-bold uppercase text-zinc-500">
                    Card Description
                  </label>
                  <textarea
                    rows={3}
                    value={card.desc || ""}
                    onChange={(e) =>
                      handleServiceApproachCardChange(
                        activeServiceTab,
                        idx,
                        "desc",
                        e.target.value,
                      )
                    }
                    placeholder="Enter card description..."
                    className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2  outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
