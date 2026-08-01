"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { getCompanyDetailsAction } from "@/actions/companyDetails";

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
    <footer className="relative overflow-hidden border-t border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
      {/* Decorative background element */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.02]">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-orange-500 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo Section */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2">
            <div className="inline-block transition-transform hover:scale-102 duration-300">
              <Image
                src="/Soltrix_Logo.png"
                alt="Soltrix Logo"
                width={320}
                height={72}
                sizes="160px"
                className="object-contain"
                style={{ width: "auto", height: "48px" }}
                unoptimized
              />
            </div>
            <p className="mt-4 max-w-xs  leading-relaxed text-zinc-500 dark:text-zinc-400">
              Soltrix Technology Solutions, a ServiceNow® partner since 2007,
              specializes in ITSM, ITIL, and Azure. With 90% repeat business and
              60% referrals, we ensure high-value implementations. Let’s
              connect!
            </p>
            <div className="mt-4 flex items-center gap-3 ">
              {/* service now Badge */}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50/60 px-2.5 py-1  font-medium text-orange-600 dark:bg-orange-950/30 dark:text-orange-400 ring-1 ring-inset ring-orange-500/10">
                Service Now
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-semibold tracking-wider text-zinc-900 uppercase dark:text-zinc-300 ">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="group relative inline-flex items-center hover:text-orange-500 transition-colors duration-250"
                >
                  <span className="relative">
                    Home
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full" />
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="group relative inline-flex items-center hover:text-orange-500 transition-colors duration-250"
                >
                  <span className="relative">
                    About Us
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full" />
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="group relative inline-flex items-center hover:text-orange-500 transition-colors duration-250"
                >
                  <span className="relative">
                    Contact
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full" />
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* USA Office */}
          <div>
            <h3 className="font-semibold tracking-wider text-zinc-900 uppercase dark:text-zinc-300  flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-orange-500 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-2.003 3.5-4.697 3.5-8.327a8 8 0 10-16 0c0 3.63 1.556 6.326 3.5 8.327a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                  clipRule="evenodd"
                />
              </svg>
              Indis
            </h3>
            <ul className="mt-4 space-y-2  text-zinc-500 dark:text-zinc-400">
              <li className="leading-relaxed whitespace-pre-line">
                {companyDetails.address1}
              </li>
              <li>
                <a
                  href={`tel:${companyDetails.phoneNumber}`}
                  className="hover:text-orange-500 transition-colors duration-200"
                >
                  {companyDetails.phoneNumber}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${companyDetails.supportEmail}`}
                  className="hover:text-orange-500 transition-colors duration-200"
                >
                  {companyDetails.supportEmail}
                </a>
              </li>
            </ul>
          </div>

          {/* India Office */}
          <div>
            <h3 className="font-semibold tracking-wider text-zinc-900 uppercase dark:text-zinc-300  flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-orange-500 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-2.003 3.5-4.697 3.5-8.327a8 8 0 10-16 0c0 3.63 1.556 6.326 3.5 8.327a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                  clipRule="evenodd"
                />
              </svg>
              USA
            </h3>
            <ul className="mt-4 space-y-2  text-zinc-500 dark:text-zinc-400">
              <li className="leading-relaxed whitespace-pre-line">
                {companyDetails.address2}
              </li>
              <li>
                <a
                  href="tel:+917428417676"
                  className="hover:text-orange-500 transition-colors duration-200"
                >
                  +91 74284 17676
                </a>
              </li>
              <li>
                <a
                  href="mailto:infoindia@soltrix.net"
                  className="hover:text-orange-500 transition-colors duration-200"
                >
                  infoindia@soltrix.net
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className=" text-zinc-400 dark:text-zinc-500">
            &copy; {new Date().getFullYear()} Soltrix Solutions. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            {/* Facebook */}
            <a
              href={companyDetails.facebookUrl || "#"}
              target={
                companyDetails.facebookUrl && companyDetails.facebookUrl !== "#"
                  ? "_blank"
                  : undefined
              }
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-zinc-400 hover:text-orange-500 dark:text-zinc-500 dark:hover:text-orange-400 transition-colors duration-200"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898v-2.89h2.54V9.845c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33V21.88C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href={companyDetails.linkedinUrl || "#"}
              target={
                companyDetails.linkedinUrl && companyDetails.linkedinUrl !== "#"
                  ? "_blank"
                  : undefined
              }
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-400 hover:text-orange-500 dark:text-zinc-500 dark:hover:text-orange-400 transition-colors duration-200"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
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
              className="text-zinc-400 hover:text-orange-500 dark:text-zinc-500 dark:hover:text-orange-400 transition-colors duration-200"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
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
              className="text-zinc-400 hover:text-orange-500 dark:text-zinc-500 dark:hover:text-orange-400 transition-colors duration-200"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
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
              className="text-zinc-400 hover:text-orange-500 dark:text-zinc-500 dark:hover:text-orange-400 transition-colors duration-200"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
