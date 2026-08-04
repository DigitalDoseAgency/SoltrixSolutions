"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { getCompanyDetailsAction } from "@/actions/companyDetails";
import { MapPin, Phone, Mail, ChevronRight } from "lucide-react";

export default function Footer() {
  const [companyDetails, setCompanyDetails] = useState({
    supportEmail: "",
    phoneNumber: "",
    address1: "",
    address2: "",
    linkedinUrl: "#",
    twitterUrl: "#",
    facebookUrl: "#",
    instagramUrl: "#",
    youtubeUrl: "#",
  });

  useEffect(() => {
    async function fetchCompanyData() {
      try {
        const res = await getCompanyDetailsAction();
        if (res?.success && res?.data) {
          setCompanyDetails((prev) => ({
            ...prev,
            supportEmail: res.data.supportEmail || prev.supportEmail,
            phoneNumber: res.data.phoneNumber || prev.phoneNumber,
            address1: res.data.address1 || prev.address1,
            address2: res.data.address2 || prev.address2,
            linkedinUrl: res.data.linkedinUrl || prev.linkedinUrl,
            twitterUrl: res.data.twitterUrl || prev.twitterUrl,
            facebookUrl: res.data.facebookUrl || prev.facebookUrl,
            instagramUrl: res.data.instagramUrl || prev.instagramUrl,
            youtubeUrl: res.data.youtubeUrl || prev.youtubeUrl,
          }));
        }
      } catch (err) {
        console.error("Failed to fetch company details in Footer:", err);
      }
    }
    fetchCompanyData();
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-zinc-200/80 dark:border-zinc-800/80 bg-slate-50/60 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 backdrop-blur-xl transition-colors duration-300">
      {/* Subtle Top Accent Line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

      {/* Decorative background glow elements */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-orange-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-amber-500/15 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-orange-400/5 blur-[120px]" />
      </div>

      {/* Futuristic pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-50 pointer-events-none" />

      <div className="relative mx-auto max-w-8xl px-4 py-14 sm:px-6 lg:px-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Logo Section */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2 space-y-5">
            <div className="inline-block transition-transform hover:scale-[1.02] duration-300">
              <Image
                src="/Soltrix_Logo.png"
                alt="Soltrix Logo"
                width={320}
                height={72}
                sizes="160px"
                className="object-contain filter drop-shadow-xs"
                style={{ width: "auto", height: "48px" }}
                unoptimized
              />
            </div>
            <p className="max-w-sm  leading-relaxed text-zinc-600 dark:text-zinc-400 font-normal">
              Soltrix Technology Solutions, a ServiceNow® partner since 2007,
              specializes in ITSM, ITIL, and Azure. With 90% repeat business and
              60% referrals, we ensure high-value implementations. Let’s
              connect!
            </p>

            <div className="flex items-center gap-3 pt-1">
              {/* ServiceNow Badge */}
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-orange-500/10 px-3.5 py-1.5  font-semibold text-orange-600 dark:text-orange-400 ring-1 ring-inset ring-orange-500/25 shadow-xs backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                Service Now
              </span>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-2.5">
              {/* Facebook */}
              <a
                href={companyDetails.facebookUrl || "#"}
                target={
                  companyDetails.facebookUrl &&
                  companyDetails.facebookUrl !== "#"
                    ? "_blank"
                    : undefined
                }
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="group p-2.5 rounded-xl bg-white dark:bg-zinc-900/80 text-blue-600 dark:text-blue-400 border border-zinc-200/80 dark:border-zinc-800/80 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white hover:border-blue-600 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 shadow-xs"
              >
                <svg
                  className="h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898v-2.89h2.54V9.845c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33V21.88C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href={companyDetails.linkedinUrl || "#"}
                target={
                  companyDetails.linkedinUrl &&
                  companyDetails.linkedinUrl !== "#"
                    ? "_blank"
                    : undefined
                }
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group p-2.5 rounded-xl bg-white dark:bg-zinc-900/80 text-sky-600 dark:text-sky-400 border border-zinc-200/80 dark:border-zinc-800/80 hover:bg-sky-600 hover:text-white dark:hover:bg-sky-600 dark:hover:text-white hover:border-sky-600 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/20 transition-all duration-300 shadow-xs"
              >
                <svg
                  className="h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              {/* X / Twitter */}
              <a
                href={companyDetails.twitterUrl || "#"}
                target={
                  companyDetails.twitterUrl && companyDetails.twitterUrl !== "#"
                    ? "_blank"
                    : undefined
                }
                rel="noopener noreferrer"
                aria-label="X"
                className="group p-2.5 rounded-xl bg-white dark:bg-zinc-900/80 text-zinc-900 dark:text-zinc-100 border border-zinc-200/80 dark:border-zinc-800/80 hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-zinc-900 hover:border-zinc-900 hover:-translate-y-1 hover:shadow-lg hover:shadow-zinc-500/20 transition-all duration-300 shadow-xs"
              >
                <svg
                  className="h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* YouTube */}
              <a
                href={companyDetails.youtubeUrl || "#"}
                target={
                  companyDetails.youtubeUrl && companyDetails.youtubeUrl !== "#"
                    ? "_blank"
                    : undefined
                }
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="group p-2.5 rounded-xl bg-white dark:bg-zinc-900/80 text-red-600 dark:text-red-400 border border-zinc-200/80 dark:border-zinc-800/80 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 dark:hover:text-white hover:border-red-600 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300 shadow-xs"
              >
                <svg
                  className="h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href={companyDetails.instagramUrl || "#"}
                target={
                  companyDetails.instagramUrl &&
                  companyDetails.instagramUrl !== "#"
                    ? "_blank"
                    : undefined
                }
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="group p-2.5 rounded-xl bg-white dark:bg-zinc-900/80 text-pink-600 dark:text-pink-400 border border-zinc-200/80 dark:border-zinc-800/80 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 hover:text-white dark:hover:text-white hover:border-transparent hover:-translate-y-1 hover:shadow-lg hover:shadow-pink-500/20 transition-all duration-300 shadow-xs"
              >
                <svg
                  className="h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className=" font-bold tracking-widest text-zinc-900 dark:text-zinc-100 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 inline-block"></span>
              Company
            </h3>
            <ul className="mt-5 space-y-3 ">
              <li>
                <Link
                  href="/"
                  className="group relative inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors duration-200"
                >
                  <ChevronRight className="h-3.5 w-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-orange-500 transition-all duration-300" />
                  <span className="relative transition-transform duration-200 group-hover:translate-x-0.5">
                    Home
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="group relative inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors duration-200"
                >
                  <ChevronRight className="h-3.5 w-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-orange-500 transition-all duration-300" />
                  <span className="relative transition-transform duration-200 group-hover:translate-x-0.5">
                    About Us
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/career"
                  className="group relative inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors duration-200"
                >
                  <ChevronRight className="h-3.5 w-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-orange-500 transition-all duration-300" />
                  <span className="relative transition-transform duration-200 group-hover:translate-x-0.5">
                    Careers
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="group relative inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors duration-200"
                >
                  <ChevronRight className="h-3.5 w-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-orange-500 transition-all duration-300" />
                  <span className="relative transition-transform duration-200 group-hover:translate-x-0.5">
                    Contact
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* India Office */}
          <div>
            <h3 className=" font-bold tracking-widest text-zinc-900 dark:text-zinc-100 uppercase flex items-center gap-2">
              <span className="p-1 rounded-md bg-orange-500/10 text-orange-500 ring-1 ring-orange-500/20">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
              </span>
              India
            </h3>
            <ul className="mt-5 space-y-3  text-zinc-600 dark:text-zinc-400">
              <li className="leading-relaxed whitespace-pre-line  sm:">
                {companyDetails.address1}
              </li>
              {/* <li className="flex items-center gap-2 pt-1">
                <Phone className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                <a
                  href={`tel:${companyDetails.phoneNumber}`}
                  className="hover:text-orange-500 transition-colors duration-200"
                >
                  {companyDetails.phoneNumber}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                <a
                  href={`mailto:${companyDetails.supportEmail}`}
                  className="hover:text-orange-500 transition-colors duration-200 break-all"
                >
                  {companyDetails.supportEmail}
                </a>
              </li> */}
            </ul>
          </div>

          {/* USA Office */}
          <div>
            <h3 className=" font-bold tracking-widest text-zinc-900 dark:text-zinc-100 uppercase flex items-center gap-2">
              <span className="p-1 rounded-md bg-orange-500/10 text-orange-500 ring-1 ring-orange-500/20">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
              </span>
              USA
            </h3>
            <ul className="mt-5 space-y-3  text-zinc-600 dark:text-zinc-400">
              <li className="leading-relaxed whitespace-pre-line  sm:">
                {companyDetails.address2}
              </li>
              {/* <li className="flex items-center gap-2 pt-1">
                <Phone className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                <a
                  href="tel:+917428417676"
                  className="hover:text-orange-500 transition-colors duration-200"
                >
                  +91 74284 17676
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                <a
                  href="mailto:infoindia@soltrix.net"
                  className="hover:text-orange-500 transition-colors duration-200 break-all"
                >
                  infoindia@soltrix.net
                </a>
              </li> */}
            </ul>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left  sm:">
          <p className="text-zinc-500 dark:text-zinc-400 font-medium">
            &copy; {new Date().getFullYear()} Soltrix Solutions. All rights
            reserved.
          </p>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium">
            Designed &amp; Developed by{" "}
            <span className="font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent hover:brightness-110 transition-all duration-300">
              DigitalDose
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
