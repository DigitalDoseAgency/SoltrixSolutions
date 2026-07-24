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
  Clock,
  Briefcase,
  Cpu,
  Headphones,
  Bot,
  RefreshCw,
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const interval = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % announcements.length);
    }, 4500);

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

  // Staggered container for nav links
  const navContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.3,
      },
    },
  };

  const navItem = {
    hidden: { opacity: 0, y: -12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Mobile menu animation variants
  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        height: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
        opacity: { duration: 0.2 },
      },
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.25, delay: 0.05 },
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const mobileNavItem = {
    hidden: { opacity: 0, x: -16 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // True when we're on the homepage and haven't scrolled past the hero
  const isHeroTransparent = pathname === "/" && !scrolled;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isHeroTransparent
          ? "bg-transparent backdrop-blur-none shadow-none"
          : "bg-white/90 backdrop-blur-md dark:bg-zinc-950/90 shadow-lg shadow-zinc-900/5 dark:shadow-zinc-950/30"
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
                <AnimatePresence mode="wait">
                  <motion.div
                    key={announcementIndex}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute flex items-center gap-1.5 whitespace-nowrap"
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
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Side: Quick Contacts & Actions (hidden on mobile) */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Email Contact Pill */}
              <a
                href="mailto:info@soltrix.net"
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 hover:border-white/30 hover:bg-white/20 hover:text-white transition-all duration-300 group"
              >
                <Mail className="h-3.5 w-3.5 text-white/90 group-hover:text-white transition-colors" />
                <span className="font-semibold text-white/90 group-hover:text-white transition-colors">
                  info@soltrix.net
                </span>
              </a>

              {/* Phone Contact Pill */}
              <a
                href="tel:+17742931293"
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 hover:border-white/30 hover:bg-white/20 hover:text-white transition-all duration-300 group"
              >
                <Phone className="h-3.5 w-3.5 text-white/90 group-hover:text-white transition-colors" />
                <span className="font-semibold text-white/90 group-hover:text-white transition-colors">
                  +1 (774) 293-1293
                </span>
              </a>

              {/* Free Consultation CTA (Emerald Accent) */}
              <Link
                href="/contact"
                className="group flex items-center gap-1 bg-emerald-950 hover:bg-emerald-900 text-white font-bold  uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg shadow-emerald-950/10 hover:shadow-emerald-950/20 transition-all duration-300"
              >
                <span>connect </span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto  px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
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
          </motion.div>

          {/* Desktop Nav */}
          <motion.nav
            className="hidden lg:flex items-center gap-8"
            variants={navContainer}
            initial="hidden"
            animate="visible"
          >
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
                  <motion.div
                    key={link.name}
                    variants={navItem}
                    className="relative"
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
                          <motion.span
                            layoutId="activeNav"
                            className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 shadow-[0_0_8px_rgba(249,115,22,0.8)]"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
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
                          <motion.span
                            layoutId="activeNav"
                            className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 shadow-[0_0_8px_rgba(249,115,22,0.8)]"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                        )}
                      </Link>
                    )}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          key={link.id}
                          initial={{ opacity: 0, y: 12, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{
                            duration: 0.25,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={`absolute left-1/2 top-full pt-3 z-50 rounded-[28px] border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 shadow-2xl shadow-zinc-900/10 dark:shadow-black/40 overflow-hidden ${
                            link.id === "services"
                              ? "-translate-x-[40%] w-[640px]"
                              : link.id === "solutions"
                                ? "-translate-x-[60%] w-[680px]"
                                : "-translate-x-[75%] w-[720px]"
                          }`}
                        >
                          {/* SERVICES DROPDOWN */}
                          {link.id === "services" && (
                            <div className="w-full p-6">
                              <span className=" font-bold uppercase tracking-wider text-orange-500/80 dark:text-orange-400 px-3 block mb-4">
                                Our Core Capabilities
                              </span>
                              <div className="grid grid-cols-2 gap-4">
                                {link.submenu.map((subItem) => {
                                  const Icon = subItem.icon;
                                  return (
                                    <Link
                                      key={subItem.name}
                                      href={subItem.href}
                                      onClick={() => setActiveDropdown(null)}
                                      className="group flex items-start gap-4 rounded-2xl p-3 hover:bg-zinc-50 dark:hover:bg-zinc-900/40 border border-transparent hover:border-zinc-100 dark:hover:border-zinc-800/60 transition-all duration-300"
                                    >
                                      <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-xl bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-sm">
                                        <Icon className="h-5 w-5" />
                                      </div>
                                      <div className="flex flex-col">
                                        <span className="text-lg font-medium text-zinc-900 dark:text-white group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors duration-200">
                                          {subItem.name}
                                        </span>
                                        <span className=" text-zinc-550 dark:text-zinc-400 leading-normal mt-0.5">
                                          {subItem.desc}
                                        </span>
                                      </div>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* SOLUTIONS DROPDOWN */}
                          {link.id === "solutions" && (
                            <div className="w-full p-6">
                              <span className=" font-bold uppercase tracking-wider text-orange-500/80 dark:text-orange-400 px-3 block mb-4">
                                Enterprise Solutions
                              </span>
                              <div className="grid grid-cols-2 gap-4">
                                {link.submenu.map((subItem) => {
                                  const Icon = subItem.icon;
                                  return (
                                    <Link
                                      key={subItem.name}
                                      href={subItem.href}
                                      onClick={() => setActiveDropdown(null)}
                                      className="group flex items-start gap-4 rounded-2xl p-3 hover:bg-zinc-50 dark:hover:bg-zinc-900/40 border border-transparent hover:border-zinc-100 dark:hover:border-zinc-800/60 transition-all duration-300"
                                    >
                                      <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-xl bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-sm">
                                        <Icon className="h-5 w-5" />
                                      </div>
                                      <div className="flex flex-col">
                                        <span className="text-lg font-medium text-zinc-900 dark:text-white group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors duration-200">
                                          {subItem.name}
                                        </span>
                                        <span className=" text-zinc-550 dark:text-zinc-400 leading-normal mt-0.5">
                                          {subItem.desc}
                                        </span>
                                      </div>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* INDUSTRIES DROPDOWN */}
                          {link.id === "industries" && (
                            <div className="w-full p-6">
                              <span className=" font-bold uppercase tracking-wider text-orange-500/80 dark:text-orange-400 px-3 block mb-4">
                                Tailored Solutions By Industry
                              </span>
                              <div className="grid grid-cols-2 gap-4">
                                {link.submenu.map((subItem) => {
                                  const Icon = subItem.icon;
                                  return (
                                    <Link
                                      key={subItem.name}
                                      href={subItem.href}
                                      onClick={() => setActiveDropdown(null)}
                                      className="group flex items-start gap-4 rounded-2xl p-3 hover:bg-zinc-50 dark:hover:bg-zinc-900/40 border border-transparent hover:border-zinc-100 dark:hover:border-zinc-800/60 transition-all duration-300"
                                    >
                                      <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-xl bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-sm">
                                        <Icon className="h-5 w-5" />
                                      </div>
                                      <div className="flex flex-col">
                                        <span className="text-lg font-medium text-zinc-900 dark:text-white group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors duration-200">
                                          {subItem.name}
                                        </span>
                                        <span className=" text-zinc-555 dark:text-zinc-400 leading-normal mt-0.5">
                                          {subItem.desc}
                                        </span>
                                      </div>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={link.name}
                  variants={navItem}
                  className="relative"
                >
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
                    {/* Animated active underline */}
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 shadow-[0_0_8px_rgba(249,115,22,0.8)]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </motion.nav>

          {/* Mobile menu button */}
          <motion.div
            className="flex lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center rounded-xl p-2.5 focus:outline-none transition-colors ${
                isHeroTransparent
                  ? "text-white hover:bg-white/10 hover:text-orange-400"
                  : "text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-orange-500 dark:hover:text-orange-400"
              }`}
            >
              <span className="sr-only">Open main menu</span>
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.svg
                    key="close"
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </motion.svg>
                ) : (
                  <motion.svg
                    key="menu"
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    />
                  </motion.svg>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden border-t border-zinc-100 bg-white px-2 pt-2 pb-4 dark:border-zinc-800 dark:bg-zinc-950 overflow-hidden"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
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
                    <motion.div
                      key={link.name}
                      variants={mobileNavItem}
                      className="space-y-1"
                    >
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
                      <AnimatePresence initial={false}>
                        {isSubmenuOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.3,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="pl-4 space-y-1 overflow-hidden"
                          >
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
                                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-300 ${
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
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                }

                return (
                  <motion.div key={link.name} variants={mobileNavItem}>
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
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unique & aggressive neon glowing bottom divider line */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-orange-500/80 to-transparent transition-all duration-500 ${
          isHeroTransparent ? "opacity-0 scale-x-90" : "opacity-100 scale-x-100"
        }`}
      />
    </motion.header>
  );
}
