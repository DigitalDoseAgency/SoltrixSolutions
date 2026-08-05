import React from "react";
import Image from "next/image";

export default function Logos() {
  const logos = [
    { name: "Alnylam Labs", src: "/client_logos/alnylam.png" },
    { name: "Apollo Global", src: "/client_logos/apollo.png" },
    { name: "Broad Institute", src: "/client_logos/broad_institute.png" },
    { name: "CCC", src: "/client_logos/ccc.png" },
    { name: "Collibra", src: "/client_logos/collibra.png" },
    { name: "Delta Dental", src: "/client_logos/deltadental.png" },
    {
      name: "Dana-Farber Cancer Institute",
      src: "/client_logos/dfcinstitute.png",
    },
    { name: "Mass General Brigham", src: "/client_logos/massGB.png" },
    { name: "McKinsey & Company", src: "/client_logos/mckinsey.png" },
    { name: "Microsoft Research", src: "/client_logos/msr.png" },
    { name: "SRC", src: "/client_logos/src.png" },
    { name: "Staples", src: "/client_logos/staples.png" },
    { name: "Sunbelt Rentals", src: "/client_logos/sunbeltrentals.png" },
    { name: "TRC Companies", src: "/client_logos/trc.png" },
    { name: "UTC Aerospace Systems", src: "/client_logos/utcserospace.png" },
    { name: "Westat", src: "/client_logos/westat.png" },
    { name: "Yale University", src: "/client_logos/yale.png" },
  ];

  return (
    <section className="py-8 lg:py-14 overflow-hidden bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 mb-6 lg:mb-14">
        {/* Section Header */}
        <div className="relative flex flex-col items-center justify-center text-center select-none">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-12 bg-orange-500/10 dark:bg-orange-500/5 blur-2xl rounded-full pointer-events-none" />

          <h2 className="relative z-10 text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-700 dark:from-white dark:via-zinc-200 dark:to-zinc-300 pb-2">
            Companies that rely on Soltrix to manage customers
          </h2>

          {/* Flat rectangular tech underline (no curves) */}
          <div className="w-16 h-1 bg-orange-500 mt-4 shadow-[0_2px_10px_rgba(249,115,22,0.4)]" />
        </div>
      </div>

      {/* Scrolling Marquee Container */}
      <div className="marquee-container pause-on-hover py-4 flex w-full overflow-hidden">
        {/* First track */}
        <div className="marquee-track gap-12 pr-12 items-center">
          {logos.map((logo, index) => (
            <div
              key={`logo-1-${index}`}
              className="flex-shrink-0 relative h-20 md:h-40 w-32 md:w-45 transition-all duration-300 hover:scale-105 group cursor-pointer"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                fill
                sizes="170px"
                className="object-contain transition-all duration-300 group-hover:scale-102"
              />
            </div>
          ))}
        </div>

        {/* Second identical track for seamless loop */}
        <div
          className="marquee-track gap-12 pr-12 items-center"
          aria-hidden="true"
        >
          {logos.map((logo, index) => (
            <div
              key={`logo-2-${index}`}
              className="flex-shrink-0 relative h-20 md:h-40 w-32 md:w-45 transition-all duration-300 hover:scale-105 group cursor-pointer"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                fill
                sizes="170px"
                className="object-contain transition-all duration-300 group-hover:scale-102"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
