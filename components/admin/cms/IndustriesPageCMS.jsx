"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Factory,
  FileText,
  Layers,
  Heading,
  Eye,
  Sliders,
  Sparkles,
  Plus,
  Trash2,
  LayoutGrid,
  Loader2,
} from "lucide-react";
import { getIndustriesPageCMSAction } from "@/actions/cms";

export default function IndustriesPageCMS(props) {
  const isControlled = props.handleIndustryChange !== undefined;

  const [localData, setLocalData] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isControlled) {
      async function loadIndustriesData() {
        setLoading(true);
        try {
          const res = await getIndustriesPageCMSAction();
          if (res.success && res.data) {
            setLocalData(res.data);
          }
        } catch (err) {
          console.error("Error fetching Industries Page CMS data:", err);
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

  const industryKeys = Object.keys(industriesCMSData);
  const [activeIndustryTab, setActiveIndustryTab] = useState(
    industryKeys[0] || "financial-services",
  );

  useEffect(() => {
    if (industryKeys.length > 0 && !industryKeys.includes(activeIndustryTab)) {
      setActiveIndustryTab(industryKeys[0]);
    }
  }, [industriesCMSData]);

  const activeIndustry = industriesCMSData[activeIndustryTab] || {
    name: "Industry",
    heroTitle: "",
    heroSubtitle: "",
    section3Cards: [],
  };

  const section3Cards = activeIndustry.section3Cards || [];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-zinc-500 gap-2.5 font-medium text-sm">
        <Loader2 className="h-5 w-5 text-orange-500 animate-spin" />
        <span>Loading Industries Page CMS data from database...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* ── INDUSTRY SELECTOR TOP BAR ────────────────────────────────────── */}
      <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <Factory className="h-5 w-5 text-orange-500" />
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            Industries Page Content Manager
          </h2>
        </div>
        <span className=" font-semibold px-2.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900">
          {industryKeys.length > 0 ? industryKeys.length : 5} Industries Managed
        </span>
      </div>

      {/* Industry Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 space-x-2 overflow-x-auto pb-px">
        {[
          { key: "financial-services", label: "Financial Services" },
          {
            key: "healthcare-life-sciences",
            label: "Healthcare & Life Sciences",
          },
          { key: "telecommunications-media", label: "Telecom & Media" },
          {
            key: "manufacturing-logistics",
            label: "Manufacturing & Logistics",
          },
          { key: "public-sector", label: "Public Sector" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveIndustryTab(tab.key)}
            className={`px-4 py-2.5  font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeIndustryTab === tab.key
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
              Hero Section — [{activeIndustryTab}]
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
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
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </CardContent>
      </Card>

      {/* ── SECTION 2: INDUSTRY-SPECIFIC CAPABILITIES ───────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-6 flex flex-row items-center justify-between">
          <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <LayoutGrid className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Industry Specific Solutions & Capabilities
            </span>
          </CardTitle>
          <Button
            type="button"
            size="sm"
            onClick={() => handleAddIndustrySection3Card(activeIndustryTab)}
            className="bg-orange-600 hover:bg-orange-500 text-white font-bold  h-8 px-3 gap-1 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Capability Card</span>
          </Button>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          {section3Cards.length === 0 ? (
            <p className=" text-zinc-400 italic text-center py-4">
              No capability cards configured for this industry. Click "Add
              Capability Card" to create one.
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
                      Capability #{idx + 1}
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
                      rows={3}
                      value={card.desc || ""}
                      onChange={(e) =>
                        handleIndustrySection3CardChange(
                          activeIndustryTab,
                          idx,
                          "desc",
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
    </div>
  );
}
