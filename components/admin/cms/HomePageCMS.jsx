"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Sparkles,
  Link as LinkIcon,
  Type,
  FileText,
  Image as ImageIcon,
  Upload,
  Trash2,
  MessageSquareQuote,
  Quote,
  Plus,
  Loader2,
  Workflow,
  Save,
} from "lucide-react";
import Toast from "@/components/ui/toast";
import {
  getHomePageCMSAction,
  uploadCMSImageAction,
  saveCMSAction,
} from "@/actions/cms";

export default function HomePageCMS(props) {
  const isControlled =
    props.handleHeroSlideChange !== undefined ||
    props.handleSlideChange !== undefined;

  // Direct React state variables (No localData wrapper object)
  const [stateHeroSlides, setStateHeroSlides] = useState([]);
  const [stateSolutionsData, setStateSolutionsData] = useState([]);
  const [stateCeoBadgeTitle, setStateCeoBadgeTitle] = useState("");
  const [stateCeoQuoteTitle, setStateCeoQuoteTitle] = useState("");
  const [stateCeoMessage, setStateCeoMessage] = useState("");
  const [stateFeedbacks, setStateFeedbacks] = useState([]);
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
      async function loadHomeData() {
        setLoading(true);
        try {
          const res = await getHomePageCMSAction();
          if (res.success && res.data) {
            const data = res.data;
            if (Array.isArray(data.heroSlides) && data.heroSlides.length > 0) {
              setStateHeroSlides(data.heroSlides);
            }
            if (
              Array.isArray(data.solutionsData) &&
              data.solutionsData.length > 0
            ) {
              setStateSolutionsData(data.solutionsData);
            } else {
              setStateSolutionsData([]);
            }
            if (data.ceoBadgeTitle) setStateCeoBadgeTitle(data.ceoBadgeTitle);
            if (data.ceoQuoteTitle) setStateCeoQuoteTitle(data.ceoQuoteTitle);
            if (data.ceoMessage) setStateCeoMessage(data.ceoMessage);
            if (Array.isArray(data.feedbacks))
              setStateFeedbacks(data.feedbacks);
          } else {
            setStateSolutionsData([]);
          }
        } catch (err) {
          console.error("Error fetching HomePage CMS data:", err);
          setStateSolutionsData([]);
        } finally {
          setLoading(false);
        }
      }
      loadHomeData();
    }
  }, [isControlled]);

  // Resolved values (Controlled vs Uncontrolled)
  const heroSlides = isControlled ? props.heroSlides || [] : stateHeroSlides;
  const handleSlideChange = isControlled
    ? props.handleHeroSlideChange || props.handleSlideChange
    : (index, field, value) => {
        setStateHeroSlides((prev) => {
          const updated = [...prev];
          updated[index] = { ...updated[index], [field]: value };
          return updated;
        });
      };

  const solutionsData = isControlled
    ? props.solutionsData || []
    : stateSolutionsData.length > 0
      ? stateSolutionsData
      : [];

  const handleSolutionChange = isControlled
    ? props.handleSolutionChange
    : (index, field, value) => {
        setStateSolutionsData((prev) => {
          const base = prev.length > 0 ? prev : [];
          const updated = [...base];
          updated[index] = { ...updated[index], [field]: value };
          return updated;
        });
      };

  const handleUspChange = isControlled
    ? props.handleUspChange
    : (solIndex, uspIndex, field, value) => {
        setStateSolutionsData((prev) => {
          const base = prev.length > 0 ? prev : [];
          const updated = [...base];
          const sol = { ...updated[solIndex] };
          const usps = Array.isArray(sol.usps) ? [...sol.usps] : [];
          while (usps.length <= uspIndex) {
            usps.push({ label: "", text: "" });
          }
          usps[uspIndex] = { ...usps[uspIndex], [field]: value };
          sol.usps = usps;
          updated[solIndex] = sol;
          return updated;
        });
      };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const payload = {
        heroSlides,
        solutionsData,
        ceoBadgeTitle,
        ceoQuoteTitle,
        ceoMessage,
        feedbacks,
      };
      const res = await saveCMSAction(payload);
      if (res.success) {
        setToast({
          show: true,
          type: "success",
          message:
            res.message || "Home Page CMS saved successfully to database!",
        });
      } else {
        setToast({
          show: true,
          type: "error",
          message: res.error || "Failed to save Home Page CMS.",
        });
      }
    } catch (err) {
      console.error("Save CMS error:", err);
      setToast({
        show: true,
        type: "error",
        message: "An error occurred while saving CMS data.",
      });
    } finally {
      setSaving(false);
    }
  };

  const ceoBadgeTitle = isControlled ? props.ceoBadgeTitle : stateCeoBadgeTitle;
  const setCeoBadgeTitle = isControlled
    ? props.setCeoBadgeTitle
    : setStateCeoBadgeTitle;

  const ceoQuoteTitle = isControlled ? props.ceoQuoteTitle : stateCeoQuoteTitle;
  const setCeoQuoteTitle = isControlled
    ? props.setCeoQuoteTitle
    : setStateCeoQuoteTitle;

  const ceoMessage = isControlled ? props.ceoMessage : stateCeoMessage;
  const setCeoMessage = isControlled ? props.setCeoMessage : setStateCeoMessage;

  const feedbacks = isControlled ? props.feedbacks || [] : stateFeedbacks;
  const handleFeedbackChange = isControlled
    ? props.handleFeedbackChange
    : (index, field, value) => {
        setStateFeedbacks((prev) => {
          const updated = [...prev];
          updated[index] = { ...updated[index], [field]: value };
          return updated;
        });
      };

  const handleAddFeedback = isControlled
    ? (e) => {
        if (feedbacks.length >= 6) {
          setToast({
            show: true,
            type: "error",
            message: "Maximum 6 client feedbacks allowed.",
          });
          return;
        }
        if (props.handleAddFeedback) props.handleAddFeedback(e);
      }
    : () => {
        if (feedbacks.length >= 6) {
          setToast({
            show: true,
            type: "error",
            message: "Maximum 6 client feedbacks allowed.",
          });
          return;
        }
        setStateFeedbacks((prev) => [
          ...prev,
          {
            id: Date.now(),
            quote: "Enter client testimonial quote...",
            author: "Client Name",
            role: "Client Title",
            company: "Company Name",
            rating: 5,
          },
        ]);
      };

  const handleRemoveFeedback = isControlled
    ? props.handleRemoveFeedback
    : (index) => {
        setStateFeedbacks((prev) => prev.filter((_, idx) => idx !== index));
      };

  const [uploadingIdx, setUploadingIdx] = useState(null);

  const handleImageFileSelect = async (idx, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingIdx(idx);
    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64 = event.target?.result || "";
        if (base64) {
          const res = await uploadCMSImageAction(base64, "homepage_hero");
          if (res.success && res.url) {
            handleSlideChange(idx, "image", res.url);
          } else {
            handleSlideChange(idx, "image", base64);
          }
        }
        setUploadingIdx(null);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error("Cloudinary image upload error:", err);
      setUploadingIdx(null);
    } finally {
      if (e.target) e.target.value = "";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-zinc-500 gap-2.5 font-medium text-sm">
        <Loader2 className="h-5 w-5 text-orange-500 animate-spin" />
        <span>Loading Home Page CMS data from database...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* ── HERO BANNER SLIDES SECTION ───────────────────────────────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
              Hero Banner - 3 Slider Content Set Editor
            </h2>
          </div>
          <span className=" font-semibold px-2.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900">
            {heroSlides.length} Slides Configured
          </span>
        </div>

        {/* 3 Slider Design Cards in 1 Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {heroSlides.map((slide, idx) => (
            <Card
              key={slide.id || idx}
              className="border-zinc-200/90 dark:border-zinc-800/90  hover:border-orange-500/40 transition-all flex flex-col justify-between"
            >
              <CardHeader className="py-2 px-6 border-b">
                <CardTitle className="font-semibold text-zinc-900 dark:text-white flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex items-center justify-center h-8 w-8 rounded-full bg-orange-500 text-white">
                      0{idx + 1}
                    </span>
                    <span className="font-bold uppercase text-lg text-zinc-900 dark:text-white">
                      Hero Slide #{idx + 1}
                    </span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="px-3 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex flex-col gap-1.5 w-full">
                    <div className="flex items-center justify-between">
                      <label className="font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                        <Type className="h-3.5 w-3.5 text-orange-500" />
                        <span>Main Headline</span>
                      </label>
                      <span className=" font-semibold text-zinc-400">
                        {(slide.headline || "").length}/60
                      </span>
                    </div>
                    <textarea
                      rows={2}
                      maxLength={60}
                      value={slide.headline || ""}
                      onChange={(e) =>
                        handleSlideChange(
                          idx,
                          "headline",
                          e.target.value.slice(0, 60),
                        )
                      }
                      placeholder="e.g. Accelerate Digital Transformation"
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 font-semibold text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-orange-500" />
                      <span>Accent Highlight Word</span>
                    </label>
                    <Input
                      value={slide.accentWord || ""}
                      onChange={(e) =>
                        handleSlideChange(idx, "accentWord", e.target.value)
                      }
                      placeholder="e.g. Accelerate"
                      className="font-semibold text-zinc-900 dark:text-white "
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <div className="flex items-center justify-between">
                      <label className="font-medium font-bold uppercase  text-zinc-600 dark:text-zinc-400">
                        Subheadline Description Paragraph
                      </label>
                      <span className="text-[10px] font-semibold text-zinc-400">
                        {(slide.subheadline || slide.subtitle || "").length}/200
                      </span>
                    </div>
                    <textarea
                      rows={5}
                      maxLength={200}
                      value={slide.subheadline || slide.subtitle || ""}
                      onChange={(e) =>
                        handleSlideChange(
                          idx,
                          "subheadline",
                          e.target.value.slice(0, 200),
                        )
                      }
                      placeholder="Enter hero subheadline description..."
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-orange-500" />
                        <span>Button Label</span>
                      </label>
                      <Input
                        value={slide.ctaText || slide.primaryBtnText || ""}
                        onChange={(e) =>
                          handleSlideChange(idx, "ctaText", e.target.value)
                        }
                        placeholder="e.g. Explore Solutions"
                        className="font-semibold text-zinc-900 dark:text-white "
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                        <LinkIcon className="h-3.5 w-3.5 text-orange-500" />
                        <span>Button Link</span>
                      </label>
                      <Input
                        value={slide.ctaLink || slide.primaryBtnLink || ""}
                        onChange={(e) =>
                          handleSlideChange(idx, "ctaLink", e.target.value)
                        }
                        placeholder="e.g. /solutions"
                        className="font-semibold text-zinc-900 dark:text-white "
                      />
                    </div>
                  </div>

                  {/* Banner Image Upload */}
                  <div className="p-3.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-2">
                    <label className="font-medium  font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                      <ImageIcon className="h-4 w-4 text-orange-500" />
                      <span>Background Image (Upload)</span>
                    </label>

                    <div className="flex flex-col gap-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageFileSelect(idx, e)}
                        className="hidden"
                        id={`slide-file-${idx}`}
                      />

                      {slide.image && (
                        <div className="relative rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 h-36">
                          <Image
                            src={slide.image}
                            alt={`Slide ${idx + 1}`}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                      )}

                      <Button
                        type="button"
                        variant="secondary"
                        disabled={uploadingIdx === idx}
                        onClick={() => {
                          const input = document.getElementById(
                            `slide-file-${idx}`,
                          );
                          if (input) input.click();
                        }}
                        className="w-full gap-2 font-semibold cursor-pointer hover:border-orange-500"
                      >
                        {uploadingIdx === idx ? (
                          <>
                            <Loader2 className="h-4 w-4 text-orange-500 animate-spin" />
                            <span>Uploading...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="h-4 w-4 text-orange-500" />
                            <span>
                              {slide.image ? "Change Image" : "Upload File"}
                            </span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* ── OUR SOLUTIONS SECTION EDITOR ─────────────────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90">
        <CardHeader className="border-b border-zinc-200/80 dark:border-zinc-800/80 py-2 px-6">
          <CardTitle className=" text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Workflow className="h-6 w-6 text-orange-500" />
            <span className="text-xl uppercase tracking-wider">
              Section 2: Our Solutions Content Editor (Left Side & Right Side
              Content)
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 py-4 space-y-4">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
            {solutionsData.map((sol, solIdx) => (
              <div
                key={solIdx}
                className="p-4 sm:p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-4 flex flex-col justify-between h-full"
              >
                <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className="h-8 w-8 text-lg rounded-full bg-orange-500 text-white font-bold flex items-center justify-center">
                      {solIdx + 1}
                    </span>
                    <span className="font-bold uppercase  tracking-wider text-zinc-900 dark:text-white">
                      Solution #{solIdx + 1}
                    </span>
                  </div>
                  {sol.type && (
                    <span className="px-3 py-1  uppercase tracking-wider rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900">
                      {sol.type}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 flex-1 flex flex-col justify-between">
                  {/* Left Side Content (Row 1 inside card) */}
                  <div className="space-y-3 p-4 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/80">
                    <h4 className=" font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center ">
                      Left Side Content
                    </h4>

                    <div className="flex flex-col gap-1 w-full">
                      <div className="flex items-center justify-between">
                        <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                          Solution Headline
                        </label>
                        <span className=" text-zinc-400">
                          {(sol.heading || "").length}/60
                        </span>
                      </div>
                      <textarea
                        rows={2}
                        maxLength={60}
                        value={sol.heading || ""}
                        onChange={(e) =>
                          handleSolutionChange(
                            solIdx,
                            "heading",
                            e.target.value.slice(0, 60),
                          )
                        }
                        placeholder="e.g. PROACTIVE WORKFLOW ENGINES FOR DIGITAL OPERATIONS"
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white resize-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1 w-full">
                      <div className="flex items-center justify-between">
                        <label className=" font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                          Description Paragraph
                        </label>
                        <span className=" text-zinc-400">
                          {(sol.description || "").length}/135
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        maxLength={135}
                        value={sol.description || ""}
                        onChange={(e) =>
                          handleSolutionChange(
                            solIdx,
                            "description",
                            e.target.value.slice(0, 135),
                          )
                        }
                        placeholder="Enter solution description..."
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2  outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                      />
                    </div>
                  </div>

                  {/* Right Side Content (Row 2 inside card: 2 Fixed Title & Content Pairs) */}
                  <div className="space-y-3.5 p-4 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/80">
                    <h4 className=" font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-1.5">
                      <span>Right Side Content</span>
                    </h4>

                    {/* Title 1  */}
                    <div className="p-3 rounded-md bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/70 dark:border-zinc-800/70 space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="flex flex-col gap-1 sm:col-span-1">
                          <div className="flex items-center justify-between">
                            <label className=" font-bold uppercase text-zinc-600 dark:text-zinc-400">
                              Title 1
                            </label>
                            <span className=" text-zinc-400">
                              {(sol.usps?.[0]?.label || "").length}/8
                            </span>
                          </div>
                          <Input
                            maxLength={8}
                            value={sol.usps?.[0]?.label || ""}
                            onChange={(e) =>
                              handleUspChange(
                                solIdx,
                                0,
                                "label",
                                e.target.value.slice(0, 8),
                              )
                            }
                            placeholder="e.g. 1 Click or 100%"
                            className="font-bold text-zinc-900 dark:text-white "
                          />
                        </div>
                        <div className="flex flex-col gap-1 sm:col-span-2">
                          <div className="flex items-center justify-between">
                            <label className=" font-bold uppercase text-zinc-600 dark:text-zinc-400">
                              Content 1
                            </label>
                            <span className=" text-zinc-400">
                              {(sol.usps?.[0]?.text || "").length}/90
                            </span>
                          </div>
                          <Input
                            maxLength={90}
                            value={sol.usps?.[0]?.text || ""}
                            onChange={(e) =>
                              handleUspChange(
                                solIdx,
                                0,
                                "text",
                                e.target.value.slice(0, 90),
                              )
                            }
                            placeholder="e.g. Operation for your team to order tech..."
                            className="text-zinc-900 dark:text-white "
                          />
                        </div>
                      </div>
                    </div>

                    {/* Title 2 & Content 2 */}
                    <div className="p-3 rounded-md bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/70 dark:border-zinc-800/70 space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="flex flex-col gap-1 sm:col-span-1">
                          <div className="flex items-center justify-between">
                            <label className=" font-bold uppercase text-zinc-600 dark:text-zinc-400">
                              Title 2
                            </label>
                            <span className=" text-zinc-400">
                              {(sol.usps?.[1]?.label || "").length}/8
                            </span>
                          </div>
                          <Input
                            maxLength={8}
                            value={sol.usps?.[1]?.label || ""}
                            onChange={(e) =>
                              handleUspChange(
                                solIdx,
                                1,
                                "label",
                                e.target.value.slice(0, 8),
                              )
                            }
                            placeholder="e.g. 10 Days or 99%"
                            className="font-bold text-zinc-900 dark:text-white "
                          />
                        </div>
                        <div className="flex flex-col gap-1 sm:col-span-2">
                          <div className="flex items-center justify-between">
                            <label className=" font-bold uppercase text-zinc-600 dark:text-zinc-400">
                              Content 2
                            </label>
                            <span className=" text-zinc-400">
                              {(sol.usps?.[1]?.text || "").length}/90
                            </span>
                          </div>
                          <Input
                            maxLength={90}
                            value={sol.usps?.[1]?.text || ""}
                            onChange={(e) =>
                              handleUspChange(
                                solIdx,
                                1,
                                "text",
                                e.target.value.slice(0, 90),
                              )
                            }
                            placeholder="e.g. Ahead of schedule execution achieved..."
                            className="text-zinc-900 dark:text-white "
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ── CEO QUOTE SECTION EDITOR ────────────────────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90">
        <CardHeader className=" border-b border-zinc-200/80 dark:border-zinc-800/80 py-2 px-6">
          <CardTitle className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Quote className="h-6 w-6 text-orange-500" />
            <span className=" text-xl uppercase tracking-wider font-bold">
              Section 3: Leadership Quote / CEO Message Editor
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="col-span-4 gap-1.5 w-full">
              <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                Badge Subtitle Header
              </label>
              <Input
                value={ceoBadgeTitle || ""}
                onChange={(e) => setCeoBadgeTitle(e.target.value)}
                placeholder="e.g. 15+ Years of ServiceNow Mastery"
              />
            </div>

            <div className="col-span-8 gap-1.5 w-full">
              <div className="flex items-center justify-between">
                <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  Main Quote Title Headline
                </label>
                <span className=" text-zinc-400">
                  {(ceoQuoteTitle || "").length}/115
                </span>
              </div>
              <Input
                maxLength={115}
                value={ceoQuoteTitle || ""}
                onChange={(e) => setCeoQuoteTitle(e.target.value.slice(0, 115))}
                placeholder="e.g. Engineered for Resilience, Built for Scale"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <div className="flex items-center justify-between">
              <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                CEO Message Body Content
              </label>
              <span className=" text-zinc-400">
                {(ceoMessage || "").length}/220
              </span>
            </div>
            <textarea
              rows={3}
              maxLength={220}
              value={ceoMessage || ""}
              onChange={(e) => setCeoMessage(e.target.value.slice(0, 220))}
              placeholder="Enter message body content..."
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 outline-none transition-all placeholder:text-zinc-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        </CardContent>
      </Card>

      {/* ── CLIENT FEEDBACKS / TESTIMONIALS SECTION ─────────────────────── */}
      <Card className="border-zinc-200/90 dark:border-zinc-800/90 shadow-sm">
        <CardHeader className="bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-6 flex flex-row items-center justify-between">
          <CardTitle className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <MessageSquareQuote className="h-4 w-4 text-orange-500" />
            <span className="uppercase tracking-wider font-extrabold">
              Section 4: Client Feedback & Testimonials Editor
            </span>
          </CardTitle>
          <Button
            type="button"
            size="sm"
            onClick={handleAddFeedback}
            disabled={feedbacks.length >= 6}
            className="bg-orange-600 hover:bg-orange-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold h-8 px-3 gap-1 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Feedback ({feedbacks.length}/6)</span>
          </Button>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          {feedbacks.length === 0 ? (
            <p className=" text-zinc-400 italic text-center py-4">
              No feedback testimonials configured. Click &quot;Add
              Feedback&quot; to create one.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {feedbacks.map((fb, idx) => (
                <div
                  key={fb.id || idx}
                  className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-3"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                    <span className=" font-bold uppercase tracking-wider text-orange-500">
                      Testimonial #{idx + 1}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveFeedback(idx)}
                      className="text-red-500 hover:text-red-700 h-7 px-2  font-semibold gap-1 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </Button>
                  </div>

                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="font-medium  font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                      Quote Text
                    </label>
                    <textarea
                      rows={3}
                      value={fb.quote || ""}
                      onChange={(e) =>
                        handleFeedbackChange(idx, "quote", e.target.value)
                      }
                      placeholder="Enter client testimonial quote..."
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2  outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1 w-full">
                      <label className=" font-bold uppercase text-zinc-500">
                        Author Name
                      </label>
                      <Input
                        value={fb.author || ""}
                        onChange={(e) =>
                          handleFeedbackChange(idx, "author", e.target.value)
                        }
                        placeholder="e.g. David Sterling"
                        className=""
                      />
                    </div>
                    <div className="flex flex-col gap-1 w-full">
                      <label className=" font-bold uppercase text-zinc-500">
                        Role / Title
                      </label>
                      <Input
                        value={fb.role || ""}
                        onChange={(e) =>
                          handleFeedbackChange(idx, "role", e.target.value)
                        }
                        placeholder="e.g. VP Infrastructure"
                        className=""
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── STICKY SAVE ALL CHANGES BAR ────────────────────────────────────── */}
      <div className="sticky bottom-4 z-40 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 rounded-xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200/90 dark:border-zinc-800/90 shadow-2xl ring-1 ring-black/5 dark:ring-white/5 transition-all">
        <div className="flex items-center gap-3">
          <Save className="h-5 w-5 text-orange-500 shrink-0" />
          <span className="text-sm sm:text-base font-semibold text-zinc-800 dark:text-zinc-200">
            Save changes to persist all Home Page CMS updates to database.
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
                Are you sure you want to save all Home Page CMS updates? Changes
                will persist directly to the database.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowConfirmModal(false)}
                className="cursor-pointer font-semibold text-zinc-700 dark:text-zinc-300"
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
