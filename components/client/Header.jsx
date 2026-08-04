"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Mail,
  Phone,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Wrench,
  Clock,
  Briefcase,
  Cpu,
  Headphones,
  Terminal,
  Users,
  MessageSquare,
  Layers,
  Coins,
  Landmark,
  HeartPulse,
  GraduationCap,
  Factory,
  ShoppingBag,
  HeartHandshake,
} from "lucide-react";
import { getCompanyDetailsAction } from "@/actions/companyDetails";

const announcements = [
  {
    text: "Next-Gen Enterprise Workflows & Automation",
    icon: Sparkles,
    iconColor: "text-amber-400",
  },
  {
    text: "Enterprise IT, HR & Security Operations",
    icon: ShieldCheck,
    iconColor: "text-orange-400",
  },
  {
    text: "24/7 Dedicated Managed Services & Support",
    icon: Clock,
    iconColor: "text-amber-500",
  },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [companyDetails, setCompanyDetails] = useState({
    supportEmail: "info@soltrix.net",
    phoneNumber: "+1 (774) 293-1293",
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const interval = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % announcements.length);
    }, 4500);

    async function fetchCompanyData() {
      try {
        const res = await getCompanyDetailsAction();
        if (res?.success && res?.data) {
          setCompanyDetails({
            supportEmail: res.data.supportEmail || "info@soltrix.net",
            phoneNumber: res.data.phoneNumber || "+1 (774) 293-1293",
          });
        }
      } catch (err) {
        console.error("Failed to fetch company details in Header:", err);
      }
    }
    fetchCompanyData();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    {
      name: "Services",
      href: "/services",
      id: "services",
      submenu: [
        {
          name: "Consulting & Strategy",
          href: "/services/consulting-strategy",
          desc: "Tailored IT roadmap design and ServiceNow advisory services.",
          icon: Briefcase,
        },
        {
          name: "Implementation & Integration",
          href: "/services/implementation-integration",
          desc: "Seamless enterprise deployment and integration with existing tools.",
          icon: Cpu,
        },
        {
          name: "Managed Services",
          href: "/services/managed-services",
          desc: "24/7 proactive platform administration, ongoing maintenance, and optimization.",
          icon: Headphones,
        },
        {
          name: "Enterprise Workflows",
          href: "/services/enterprise-workflows",
          desc: "End-to-end process automation connecting ITSM, HRSD, and CSM.",
          icon: Layers,
        },
        {
          name: "Security & Risk Operations",
          href: "/services/security-risk-operations",
          desc: "Integrated SecOps, risk management, and automated compliance governance.",
          icon: ShieldCheck,
        },
        {
          name: "Remediation",
          href: "/services/remediation",
          desc: "Automated vulnerability remediation, patch management, and rapid threat containment.",
          icon: Wrench,
        },
      ],
    },
    {
      name: "Solutions",
      href: "/solutions",
      id: "solutions",
      submenu: [
        {
          name: "IT Workflows",
          href: "/solutions/it-workflows",
          desc: "Streamline operations with modern ITSM, ITOM, and SPM.",
          icon: Terminal,
        },
        {
          name: "HR Workflows",
          href: "/solutions/hr-workflows",
          desc: "Optimize employee lifecycle management and self-service portals.",
          icon: Users,
        },
        {
          name: "Customer Workflows",
          href: "/solutions/customer-workflows",
          desc: "Enhance support delivery with unified CSM and case tracking.",
          icon: MessageSquare,
        },
        {
          name: "Automation",
          href: "/solutions/automation",
          desc: "Design elegant employee & customer interfaces.",
          icon: Layers,
        },
      ],
    },
    {
      name: "Industries",
      href: "/industries",
      id: "industries",
      submenu: [
        {
          name: "Financial Services",
          href: "/industries/financial-services",
          desc: "Secure operations and automated compliance processes.",
          icon: Coins,
        },
        {
          name: "Public Sector",
          href: "/industries/public-sector",
          desc: "Modern citizen services and cross-agency workflows.",
          icon: Landmark,
        },
        {
          name: "Healthcare",
          href: "/industries/healthcare",
          desc: "HIPAA-aligned service delivery and medical asset management.",
          icon: HeartPulse,
        },
        {
          name: "Higher Education",
          href: "/industries/higher-education",
          desc: "Frictionless student administration and registrar requests.",
          icon: GraduationCap,
        },
        {
          name: "Manufacturing",
          href: "/industries/manufacturing",
          desc: "Supply chain orchestration and shop floor IT/OT support.",
          icon: Factory,
        },
        {
          name: "Retail",
          href: "/industries/retail",
          desc: "Omnichannel inventory, store operations, and customer workflow automation.",
          icon: ShoppingBag,
        },
        {
          name: "Non-Profit",
          href: "/industries/non-profit",
          desc: "Donor engagement, volunteer management, and mission-driven operational efficiency.",
          icon: HeartHandshake,
        },
      ],
    },

    { name: "Blog", href: "/blog" },
    { name: "Career", href: "/career" },
  ];

  // True when we're on the homepage and haven't scrolled past the hero
  const isHeroTransparent = pathname === "/" && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isHeroTransparent
          ? "bg-transparent backdrop-blur-none shadow-none"
          : "bg-white/90 backdrop-blur-md dark:bg-zinc-955/90 shadow-lg shadow-zinc-900/5 dark:shadow-zinc-955/30"
      }`}
    >
      {/* Top utility row — hidden on homepage hero, visible once scrolled or on other pages */}
      <div
        className={`hidden lg:block bg-transparent overflow-hidden transition-all duration-500  bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 ${
          isHeroTransparent
            ? "max-h-0 py-0 opacity-0"
            : "max-h-14 py-2 opacity-100"
        }`}
      >
        <div className="mx-auto  px-4 sm:px-6 lg:px-8">
          <div className="w-full flex items-center justify-between text-white shadow-md shadow-orange-500/10 ">
            {/* Left Side: Animated Ticker */}
            <div className="flex items-center gap-2 w-full lg:w-auto justify-center lg:justify-start">
              <div className="relative h-5 w-[320px] sm:w-[360px] overflow-hidden flex items-center">
                <div
                  key={announcementIndex}
                  className="absolute flex items-center gap-1.5 whitespace-nowrap transition-all duration-350"
                >
                  {(() => {
                    const Icon = announcements[announcementIndex].icon;
                    return (
                      <>
                        <Icon className="h-4 w-4 text-white" />
                        <span className="font-semibold text-white">
                          {announcements[announcementIndex].text}
                        </span>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* Right Side: Quick Contacts & Actions (hidden on mobile) */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Email Contact Pill */}
              <a
                href={`mailto:${companyDetails.supportEmail}`}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 hover:border-white/40 hover:bg-white/25 text-white/95 transition-all duration-300 group  font-semibold backdrop-blur-sm shadow-sm"
              >
                <Mail className="h-3.5 w-3.5 text-amber-200 group-hover:text-white transition-colors" />
                <span>{companyDetails.supportEmail}</span>
              </a>

              {/* Phone Contact Pill */}
              <a
                href={`tel:${companyDetails.phoneNumber}`}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 hover:border-white/40 hover:bg-white/25 text-white/95 transition-all duration-300 group  font-semibold backdrop-blur-sm shadow-sm"
              >
                <Phone className="h-3.5 w-3.5 text-amber-200 group-hover:text-white transition-colors" />
                <span>{companyDetails.phoneNumber}</span>
              </a>

              {/* Topbar Contact Us CTA (Attractive Dark Glass & Gradient Glow) */}
              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-2 bg-zinc-950/90 hover:bg-zinc-950 text-white font-bold uppercase tracking-wider px-4 py-1.5 rounded-full border border-white/30 shadow-lg shadow-black/20 hover:border-white/60 hover:shadow-xl hover:shadow-orange-500/20 hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-orange-500/30 via-amber-500/30 to-orange-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <span className="relative z-10">Contact Us</span>
                <ArrowRight className="relative z-10 h-3.5 w-3.5 text-amber-400 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto  px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/Soltrix_Logo.png"
                alt="Soltrix Logo"
                width={420}
                height={90}
                className="object-contain"
                style={{ width: "auto", height: "80px" }}
                priority
                loading="eager"
                unoptimized
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 h-full">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.submenu && pathname.startsWith(link.href));

              if (link.submenu) {
                const isOpen = activeDropdown === link.id;
                const isSubmenuOnly =
                  link.id === "solutions" ||
                  link.id === "services" ||
                  link.id === "industries";

                return (
                  <div
                    key={link.name}
                    className="h-full flex items-center py-6"
                    onMouseEnter={() => setActiveDropdown(link.id)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    {isSubmenuOnly ? (
                      <span
                        className={`relative text-lg font-semibold transition-colors hover:text-orange-400 py-1 flex items-center gap-1 cursor-pointer select-none ${
                          isActive
                            ? "text-orange-500"
                            : isHeroTransparent
                              ? "text-white/90"
                              : "text-zinc-600 dark:text-zinc-400"
                        }`}
                      >
                        {link.name}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        />
                        {isActive && (
                          <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                        )}
                      </span>
                    ) : (
                      <Link
                        href={link.href}
                        className={`relative text-lg font-semibold transition-colors hover:text-orange-400 py-1 flex items-center gap-1 ${
                          isActive
                            ? "text-orange-500"
                            : isHeroTransparent
                              ? "text-white/90"
                              : "text-zinc-600 dark:text-zinc-400"
                        }`}
                      >
                        {link.name}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        />
                        {isActive && (
                          <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                        )}
                      </Link>
                    )}
                  </div>
                );
              }

              return (
                <div key={link.name} className="h-full flex items-center py-6">
                  <Link
                    href={link.href}
                    className={`relative text-lg font-semibold transition-colors hover:text-orange-400 py-1 ${
                      isActive
                        ? "text-orange-500"
                        : isHeroTransparent
                          ? "text-white/90"
                          : "text-zinc-600 dark:text-zinc-400"
                    }`}
                  >
                    {link.name}
                    {/* Active underline */}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center rounded-xl p-2.5 focus:outline-none transition-colors ${
                isHeroTransparent
                  ? "text-white hover:bg-white/10 hover:text-orange-400"
                  : "text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-orange-500 dark:hover:text-orange-400"
              }`}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-zinc-100 bg-white px-2 pt-2 pb-4 dark:border-zinc-800 dark:bg-zinc-955 overflow-hidden">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.submenu && pathname.startsWith(link.href));

              if (link.submenu) {
                let isSubmenuOpen = false;
                let setSubmenuOpen = null;
                if (link.id === "services") {
                  isSubmenuOpen = mobileServicesOpen;
                  setSubmenuOpen = setMobileServicesOpen;
                } else if (link.id === "solutions") {
                  isSubmenuOpen = mobileSolutionsOpen;
                  setSubmenuOpen = setMobileSolutionsOpen;
                } else if (link.id === "industries") {
                  isSubmenuOpen = mobileIndustriesOpen;
                  setSubmenuOpen = setMobileIndustriesOpen;
                }

                return (
                  <div key={link.name} className="space-y-1">
                    <button
                      onClick={() =>
                        setSubmenuOpen && setSubmenuOpen(!isSubmenuOpen)
                      }
                      className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-orange-50 text-orange-600 border-l-2 border-orange-500 dark:bg-orange-950/30 dark:text-orange-400"
                          : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${isSubmenuOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isSubmenuOpen && (
                      <div className="pl-4 space-y-1 overflow-hidden">
                        {link.id !== "solutions" &&
                          link.id !== "services" &&
                          link.id !== "industries" && (
                            <Link
                              href={link.href}
                              onClick={() => {
                                setIsOpen(false);
                                setSubmenuOpen && setSubmenuOpen(false);
                              }}
                              className={`block rounded-md px-3 py-1.5  font-semibold transition-colors ${
                                pathname === link.href
                                  ? "text-orange-600 dark:text-orange-400"
                                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-300"
                              }`}
                            >
                              All {link.name} Overview
                            </Link>
                          )}
                        {link.submenu.map((subItem) => {
                          const isSubActive = pathname === subItem.href;
                          const SubIcon = subItem.icon;
                          return (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              onClick={() => {
                                setIsOpen(false);
                                setSubmenuOpen && setSubmenuOpen(false);
                              }}
                              className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2  font-semibold transition-all duration-300 ${
                                isSubActive
                                  ? "text-orange-600 dark:text-orange-400 bg-orange-50/50 dark:bg-orange-950/20"
                                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-zinc-50/60 dark:hover:bg-zinc-900/20"
                              }`}
                            >
                              {SubIcon && (
                                <SubIcon className="h-4.5 w-4.5 text-orange-500 dark:text-orange-450" />
                              )}
                              <span>{subItem.name}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block rounded-md px-3 py-2 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-orange-50 text-orange-600 border-l-2 border-orange-500 dark:bg-orange-950/30 dark:text-orange-400"
                        : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                </div>
              );
            })}

            {/* Mobile Menu Action CTA */}
            <div className="pt-3 px-1 space-y-3">
              <div className="flex flex-col gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <a
                  href={`mailto:${companyDetails.supportEmail}`}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-sm font-semibold transition-colors"
                >
                  <Mail className="h-4 w-4 text-orange-500" />
                  <span>{companyDetails.supportEmail}</span>
                </a>
                <a
                  href={`tel:${companyDetails.phoneNumber}`}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-sm font-semibold transition-colors"
                >
                  <Phone className="h-4 w-4 text-orange-500" />
                  <span>{companyDetails.phoneNumber}</span>
                </a>
              </div>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white font-bold  uppercase tracking-wider shadow-lg shadow-orange-500/25 active:scale-[0.98] transition-all"
              >
                <Sparkles className="h-4 w-4 text-amber-200" />
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Full-Width Mega Menu Submenu */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onMouseEnter={() => setActiveDropdown(activeDropdown)}
            onMouseLeave={() => setActiveDropdown(null)}
            className="hidden lg:block absolute top-full left-0 right-0 w-full z-50 bg-white dark:bg-zinc-955/95 backdrop-blur-2xl border-t border-b border-zinc-200/80 dark:border-zinc-800/80 shadow-2xl shadow-zinc-900/15 dark:shadow-black/70 overflow-hidden"
          >
            {(() => {
              const activeLink = navLinks.find((l) => l.id === activeDropdown);
              if (!activeLink || !activeLink.submenu) return null;

              return (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                  <div className="grid grid-cols-12 gap-8 items-stretch">
                    {/* Main Content Area */}
                    <div className="col-span-8 lg:col-span-9 flex flex-col justify-between">
                      <div>
                        {/* Section Header */}
                        <div className="flex items-center gap-3 mb-6 pb-3 border-b border-zinc-100 dark:border-zinc-800/60">
                          <span className="font-bold text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40 px-3 py-1 rounded-full border border-orange-200/50 dark:border-orange-900/40">
                            {activeDropdown === "services" &&
                              "Our Core Capabilities"}
                            {activeDropdown === "solutions" &&
                              "Enterprise Workflow Solutions"}
                            {activeDropdown === "industries" &&
                              "Tailored Solutions By Industry"}
                          </span>
                          <span className="text-sm text-zinc-500 dark:text-zinc-400 font-medium hidden sm:inline">
                            {activeDropdown === "services" &&
                              "End-to-end ServiceNow consulting, implementation, & operations"}
                            {activeDropdown === "solutions" &&
                              "Modular, pre-configured workflow packages built for enterprise scale"}
                            {activeDropdown === "industries" &&
                              "Domain-specific architectures aligned with industry standards"}
                          </span>
                        </div>

                        {/* Submenu Grid */}
                        <div
                          className={`grid gap-4 ${
                            activeDropdown === "industries"
                              ? "grid-cols-3"
                              : "grid-cols-2"
                          }`}
                        >
                          {activeLink.submenu.map((subItem) => {
                            const Icon = subItem.icon;
                            return (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                onClick={() => setActiveDropdown(null)}
                                className="group flex items-start gap-4 rounded-2xl p-3.5 bg-zinc-50/60 hover:bg-orange-50/50 dark:bg-zinc-900/40 dark:hover:bg-orange-950/20 border border-zinc-100/80 hover:border-orange-500/30 dark:border-zinc-800/60 dark:hover:border-orange-500/30 transition-all duration-300 shadow-xs hover:shadow-md"
                              >
                                <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-xl bg-orange-50 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white transition-all duration-300 shadow-sm">
                                  <Icon className="h-5 w-5" />
                                </div>
                                <div className="flex flex-col min-w-0">
                                  <span className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors duration-200 flex items-center gap-1.5">
                                    {subItem.name}
                                    <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-orange-500" />
                                  </span>
                                  <span className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mt-0.5 line-clamp-2">
                                    {subItem.desc}
                                  </span>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Right Side Showcase CTA Card */}
                    <div className="col-span-4 lg:col-span-3 flex">
                      <div className="w-full rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 text-white p-6 border border-zinc-800/80 shadow-xl flex flex-col justify-between relative overflow-hidden group">
                        {/* Glowing Background Blur */}
                        <div className="absolute -right-12 -top-12 w-36 h-36 bg-orange-500/20 rounded-full blur-2xl group-hover:bg-orange-500/35 transition-all duration-500" />

                        <div className="relative z-10 space-y-3">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/20 text-orange-400 border border-orange-500/30">
                            <Sparkles className="h-3 w-3" />
                            {activeDropdown === "services" && "Expert Advisory"}
                            {activeDropdown === "solutions" &&
                              "Enterprise Scale"}
                            {activeDropdown === "industries" &&
                              "Proven Results"}
                          </span>

                          <h4 className="text-lg font-bold text-white leading-tight">
                            {activeDropdown === "services" &&
                              "Accelerate Your Digital Transformation"}
                            {activeDropdown === "solutions" &&
                              "Ready to Streamline Enterprise Workflows?"}
                            {activeDropdown === "industries" &&
                              "Custom Solutions for Your Sector"}
                          </h4>

                          <p className="text-xs text-zinc-400 leading-relaxed">
                            {activeDropdown === "services" &&
                              "Connect with our certified ServiceNow architects for customized implementation roadmaps."}
                            {activeDropdown === "solutions" &&
                              "Explore how our pre-integrated solutions reduce deployment time by up to 60%."}
                            {activeDropdown === "industries" &&
                              "Get domain-tailored workflows designed to meet strict regulatory and operational needs."}
                          </p>
                        </div>

                        <div className="relative z-10 pt-4 mt-4 border-t border-zinc-800/80">
                          <Link
                            href="/contact"
                            onClick={() => setActiveDropdown(null)}
                            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white font-semibold text-xs uppercase tracking-wider shadow-md hover:shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                          >
                            <span>Schedule Consultation</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unique & aggressive neon glowing bottom divider line */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-orange-500/80 to-transparent transition-all duration-500 ${
          isHeroTransparent ? "opacity-0 scale-x-90" : "opacity-100 scale-x-100"
        }`}
      />
    </header>
  );
}
