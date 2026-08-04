"use client";

import { useState } from "react";
import { Home, Info, Briefcase, Workflow, Factory } from "lucide-react";
import HomePageCMS from "@/components/admin/cms/HomePageCMS";
import AboutPageCMS from "@/components/admin/cms/AboutPageCMS";
import ServicesPageCMS from "@/components/admin/cms/ServicesPageCMS";
import SolutionsPageCMS from "@/components/admin/cms/SolutionsPageCMS";
import IndustriesPageCMS from "@/components/admin/cms/IndustriesPageCMS";

export default function CMSPage() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="pb-2 border-b border-zinc-200 dark:border-zinc-800">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Website Content Management System (CMS)
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm">
          Customize website content across pages. Changes persist directly to
          database.
        </p>
      </div>

      {/* Main Navigation Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 space-x-1 sm:space-x-4 overflow-x-auto pb-px">
        <button
          type="button"
          onClick={() => setActiveTab("home")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "home"
              ? "border-orange-500 text-orange-600 dark:text-orange-400"
              : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
          }`}
        >
          <Home className="h-4 w-4" />
          <span>Home Page</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("about")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "about"
              ? "border-orange-500 text-orange-600 dark:text-orange-400"
              : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
          }`}
        >
          <Info className="h-4 w-4" />
          <span>About Page</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("services")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "services"
              ? "border-orange-500 text-orange-600 dark:text-orange-400"
              : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
          }`}
        >
          <Briefcase className="h-4 w-4" />
          <span>Service Page</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("solutions")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "solutions"
              ? "border-orange-500 text-orange-600 dark:text-orange-400"
              : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
          }`}
        >
          <Workflow className="h-4 w-4" />
          <span>Solution Page</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("industries")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "industries"
              ? "border-orange-500 text-orange-600 dark:text-orange-400"
              : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
          }`}
        >
          <Factory className="h-4 w-4" />
          <span>Industries Page</span>
        </button>
      </div>

      {/* Tab Content Panels */}
      <div className="pt-2">
        {activeTab === "home" && <HomePageCMS />}
        {activeTab === "about" && <AboutPageCMS />}
        {activeTab === "services" && <ServicesPageCMS />}
        {activeTab === "solutions" && <SolutionsPageCMS />}
        {activeTab === "industries" && <IndustriesPageCMS />}
      </div>
    </div>
  );
}
