"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Info, Sparkles, FileText, Target, Loader2 } from "lucide-react";
import { getAboutPageCMSAction } from "@/actions/cms";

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
              missionSteps: Array.isArray(res.data.missionSteps)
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
            ...updatedSteps[index],
            [field]: value,
          };
          return { ...prev, missionSteps: updatedSteps };
        });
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
              className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5"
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
              className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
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
              className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5"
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
              className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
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
              className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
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
            <span className=" font-semibold px-2.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900">
              {missionSteps.length} Mission Steps Configured
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {missionSteps.map((step, idx) => (
              <div
                key={step.id || idx}
                className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-4"
              >
                <div className="flex items-center gap-2 pb-2 border-b border-zinc-200 dark:border-zinc-800">
                  <span className="flex items-center justify-center h-6 w-6 rounded-full bg-orange-500 text-white  font-black">
                    0{idx + 1}
                  </span>
                  <span className="font-bold  uppercase tracking-wider text-zinc-900 dark:text-white">
                    Mission Step #{idx + 1}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 w-full">
                  <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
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
                  <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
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
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
