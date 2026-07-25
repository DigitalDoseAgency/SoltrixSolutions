"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Toast from "@/components/ui/toast";

export default function CMSPage() {
  const [heroTitle, setHeroTitle] = useState(
    "Build scalable products with Soltrix",
  );
  const [heroDesc, setHeroDesc] = useState(
    "We design, build, and scale custom web applications using modern methodologies. Accelerate your digital output with senior-level code.",
  );
  const [aboutText, setAboutText] = useState(
    "Soltrix Solutions began with a singular focus: to close the architectural gap between complex business specifications and high-performance, maintainable software systems.",
  );

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (!heroTitle.trim() || !heroDesc.trim()) {
      setToast({
        show: true,
        type: "error",
        message: "Please fill in all required content fields.",
      });
      return;
    }

    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setToast({
        show: true,
        type: "success",
        message: "CMS changes saved successfully!",
      });
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Site Content Editor (CMS)
        </h1>
        <p className="text-zinc-550 dark:text-zinc-400 mt-1">
          Customize content displayed across public-facing client pages.
        </p>
      </div>

      {success && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4 font-semibold text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900 dark:text-emerald-400">
          Changes successfully deployed to production!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-bold text-zinc-900 dark:text-white leading-none">
              Homepage Copy Setup
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-1.5 w-full">
              <label
                htmlFor="heroTitle"
                className="font-medium text-zinc-700 dark:text-zinc-300"
              >
                Hero Headline Title{" "}
                <span className="text-red-550 ml-0.5">*</span>
              </label>
              <Input
                id="heroTitle"
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label
                htmlFor="heroDesc"
                className="font-medium text-zinc-700 dark:text-zinc-355"
              >
                Hero Paragraph Description
              </label>
              <textarea
                id="heroDesc"
                rows={3}
                value={heroDesc}
                onChange={(e) => setHeroDesc(e.target.value)}
                required
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 outline-none transition-all placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-100 dark:focus:ring-zinc-900"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-bold text-zinc-900 dark:text-white leading-none">
              About Us Page Setup
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-1.5 w-full">
              <label
                htmlFor="aboutText"
                className="font-medium text-zinc-700 dark:text-zinc-355"
              >
                Corporate History/Bio
              </label>
              <textarea
                id="aboutText"
                rows={4}
                value={aboutText}
                onChange={(e) => setAboutText(e.target.value)}
                required
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 outline-none transition-all placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-100 dark:focus:ring-zinc-900"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button
            type="submit"
            className="w-36 h-11 cursor-pointer"
            disabled={saving}
          >
            {saving ? "Saving Changes..." : "Publish Changes"}
          </Button>
        </div>
      </form>

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />
    </div>
  );
}
