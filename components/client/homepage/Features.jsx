"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

// 1. IT Workflows - Clover Halftone Spheres
function HalftoneSphere({ cx, cy, radius, lightAngle = 45 }) {
  const dots = [];
  const spacing = 7;
  const gridRange = Math.ceil(radius / spacing);
  
  const rad = (lightAngle * Math.PI) / 180;
  const lx = Math.cos(rad);
  const ly = Math.sin(rad);
  const lz = 0.8;
  
  for (let xIdx = -gridRange; xIdx <= gridRange; xIdx++) {
    for (let yIdx = -gridRange; yIdx <= gridRange; yIdx++) {
      const dx = xIdx * spacing;
      const dy = yIdx * spacing;
      const d = Math.sqrt(dx*dx + dy*dy);
      
      if (d <= radius) {
        const nx = dx / radius;
        const ny = dy / radius;
        const nz = Math.sqrt(1 - nx*nx - ny*ny);
        
        const intensity = (nx * lx + ny * ly + nz * lz) / Math.sqrt(lx*lx + ly*ly + lz*lz);
        const factor = Math.max(0.05, (intensity + 1) / 2);
        
        const dotR = 2.5 * factor * (1 - (d / radius) * 0.25);
        
        if (dotR > 0.4) {
          dots.push({
            cx: cx + dx,
            cy: cy + dy,
            r: dotR
          });
        }
      }
    }
  }
  
  return (
    <g>
      {dots.map((dot, idx) => (
        <circle
          key={idx}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          className="fill-zinc-700 dark:fill-zinc-300 transition-colors duration-300"
        />
      ))}
    </g>
  );
}

function ITWorkflowVisual({ isHovered }) {
  return (
    <motion.svg
      width="100%"
      height="100%"
      viewBox="0 0 200 200"
      fill="none"
      className="max-w-[150px] max-h-[150px] w-full h-full"
      animate={isHovered ? { rotate: [0, 10, -10, 0], scale: 1.05 } : {}}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      <HalftoneSphere cx={80} cy={80} radius={26} />
      <HalftoneSphere cx={120} cy={80} radius={26} />
      <HalftoneSphere cx={80} cy={120} radius={26} />
      <HalftoneSphere cx={120} cy={120} radius={26} />
    </motion.svg>
  );
}

// 2. HR Workflows - Isometric Cascading Grid
function HRWorkflowVisual({ isHovered }) {
  const lines = [];
  const gridWidth = 9;
  const gridHeight = 9;
  
  for (let i = 0; i < gridWidth; i++) {
    for (let j = 0; j < gridHeight; j++) {
      const spacingX = 10;
      const spacingY = 5;
      const x = 100 + (i - j) * spacingX;
      const y = 60 + (i + j) * spacingY;
      
      const dist = Math.sqrt((i - 4)*(i - 4) + (j - 4)*(j - 4));
      const height = 40 + Math.sin(dist * 0.8) * 12;
      
      lines.push({
        x1: x,
        y1: y,
        x2: x,
        y2: y + height,
        delay: dist * 0.1
      });
    }
  }

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 200 200"
      fill="none"
      className="max-w-[150px] max-h-[150px] w-full h-full"
    >
      <g>
        {lines.map((line, idx) => (
          <g key={idx}>
            <motion.line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="url(#lineGrad)"
              strokeWidth="0.8"
              strokeOpacity="0.4"
              initial={{ y2: line.y1 }}
              animate={{ y2: line.y2 }}
              transition={{
                delay: line.delay * 0.15,
                duration: 1.2,
                ease: "easeOut"
              }}
            />
            <motion.circle
              cx={line.x1}
              cy={line.y1}
              r={1.2}
              className="fill-zinc-800 dark:fill-zinc-100"
              animate={isHovered ? {
                scale: [1, 1.8, 1],
                fill: ["#d4d4d8", "#f97316", "#d4d4d8"]
              } : {}}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: line.delay * 0.15
              }}
            />
          </g>
        ))}
      </g>
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#71717a" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#27272a" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// 3. Customer Workflows - Concentric Orbits
function CustomerWorkflowVisual({ isHovered }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 200 200"
      fill="none"
      className="max-w-[150px] max-h-[150px] w-full h-full"
    >
      <motion.circle
        cx="100"
        cy="100"
        r="75"
        stroke="currentColor"
        className="stroke-zinc-300 dark:stroke-zinc-800"
        strokeWidth="1"
        strokeDasharray="4 8"
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      <motion.circle
        cx="100"
        cy="100"
        r="55"
        stroke="currentColor"
        className="stroke-zinc-400 dark:stroke-zinc-700"
        strokeWidth="1.5"
        strokeDasharray="12 6"
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      <motion.circle
        cx="100"
        cy="100"
        r="35"
        stroke="currentColor"
        className="stroke-zinc-500 dark:stroke-zinc-600"
        strokeWidth="1"
        animate={isHovered ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 3, repeat: Infinity }}
      />
      
      <circle cx="100" cy="100" r="12" className="fill-orange-500 dark:fill-orange-600" />
      <circle cx="100" cy="100" r="6" className="fill-white dark:fill-zinc-950" />
      
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 100 + Math.cos(rad) * 12;
        const y1 = 100 + Math.sin(rad) * 12;
        const x2 = 100 + Math.cos(rad) * 75;
        const y2 = 100 + Math.sin(rad) * 75;
        return (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            className="stroke-zinc-200 dark:stroke-zinc-800/40"
            strokeWidth="0.8"
          />
        );
      })}

      <motion.g
        style={{ transformOrigin: "100px 100px" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="100" cy="25" r="5" className="fill-orange-500" />
        <circle cx="100" cy="25" r="9" className="stroke-orange-500/30" strokeWidth="2" fill="none" />
      </motion.g>
      
      <motion.g
        style={{ transformOrigin: "100px 100px" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="45" cy="100" r="4" className="fill-zinc-800 dark:fill-white" />
        <circle cx="155" cy="100" r="4" className="fill-zinc-800 dark:fill-white" />
      </motion.g>
      
      <motion.g
        style={{ transformOrigin: "100px 100px" }}
        animate={{ rotate: 180 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="100" cy="155" r="4.5" className="fill-orange-400" />
      </motion.g>
    </svg>
  );
}

// 4. Automation - Isometric Stack layers
function AutomationVisual({ isHovered }) {
  const drawIsometricRhombus = (cx, cy, rx, ry, className) => {
    const points = `
      ${cx},${cy - ry}
      ${cx + rx},${cy}
      ${cx},${cy + ry}
      ${cx - rx},${cy}
    `;
    return (
      <polygon
        points={points}
        className={className}
        strokeWidth="1"
      />
    );
  };

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 200 200"
      fill="none"
      className="max-w-[150px] max-h-[150px] w-full h-full"
    >
      {[-40, 0, 40].map((dx, idx) => {
        const rx = 40;
        const ry = 20;
        let x = 100 + dx;
        let yTop = 60 + (dx === 0 ? ry : 0);
        if (dx === -40) { yTop = 60; }
        if (dx === 40) { yTop = 60; }
        if (dx === 0) { yTop = 60 + ry; }
        const yBottom = yTop + 80;
        
        return (
          <line
            key={idx}
            x1={x}
            y1={yTop - 20}
            x2={x}
            y2={yBottom}
            className="stroke-zinc-200 dark:stroke-zinc-800/40"
            strokeWidth="0.8"
            strokeDasharray="2 2"
          />
        );
      })}

      <g>
        {drawIsometricRhombus(100, 130, 40, 20, "fill-zinc-100/40 dark:fill-zinc-900/40 stroke-zinc-300 dark:stroke-zinc-800")}
        <circle cx="100" cy="130" r="2.5" className="fill-zinc-500 dark:fill-zinc-600" />
        <circle cx="85" cy="130" r="2" className="fill-zinc-500 dark:fill-zinc-600" />
        <circle cx="115" cy="130" r="2" className="fill-zinc-500 dark:fill-zinc-600" />
      </g>

      <g>
        {drawIsometricRhombus(100, 95, 40, 20, "fill-zinc-100/50 dark:fill-zinc-900/50 stroke-zinc-400 dark:stroke-zinc-700")}
        <polyline
          points="70,95 100,105 130,95"
          className="stroke-orange-500/60"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="100" cy="105" r="3" className="fill-orange-500" />
      </g>

      <g>
        {drawIsometricRhombus(100, 60, 40, 20, "fill-zinc-200/60 dark:fill-zinc-800/40 stroke-zinc-500 dark:stroke-zinc-600")}
        <line x1="80" y1="52" x2="120" y2="72" className="stroke-orange-500" strokeWidth="1.5" />
        <circle cx="75" cy="52" r="1.5" className="fill-zinc-500 dark:fill-zinc-400" />
        <circle cx="70" cy="50" r="1.5" className="fill-zinc-500 dark:fill-zinc-400" />
      </g>
      
      <motion.circle
        cx="100"
        r="4"
        className="fill-orange-500"
        animate={{
          cy: [130, 95, 60, 95, 130],
          opacity: [0.3, 1, 0.3, 1, 0.3],
          scale: [0.8, 1.2, 0.8, 1.2, 0.8]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </svg>
  );
}

const renderVisual = (type, isHovered) => {
  switch (type.toUpperCase()) {
    case "IT WORKFLOWS":
      return <ITWorkflowVisual isHovered={isHovered} />;
    case "HR WORKFLOWS":
      return <HRWorkflowVisual isHovered={isHovered} />;
    case "CUSTOMER WORKFLOWS":
      return <CustomerWorkflowVisual isHovered={isHovered} />;
    case "AUTOMATION":
    default:
      return <AutomationVisual isHovered={isHovered} />;
  }
};

function SolutionRow({ sol, index }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800 bg-white/40 dark:bg-zinc-900/10 hover:bg-white/60 dark:hover:bg-zinc-900/20 transition-all duration-300 group"
    >
      {/* Left Column (5/12) */}
      <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between min-h-[270px]">
       
        <p className=" text-xl font-bold tracking-wider text-orange-600 dark:text-orange-400 uppercase">
          {sol.type}
        </p>
          <h3 className="mt-2 text-2xl lg:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase leading-tight">
            {sol.heading}
          </h3>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400  leading-relaxed">
            {sol.description}
          </p>
        
      </div>

      {/* Middle Column (3/12) */}
      <div className="lg:col-span-3 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center p-6 aspect-square lg:aspect-auto">
        {renderVisual(sol.type, isHovered)}
      </div>

      {/* Right Column (4/12) */}
      <div className="lg:col-span-4 p-4 lg:p-8 flex flex-col justify-center gap-8 bg-zinc-50/30 dark:bg-zinc-900/5">
        {sol.usps.map((usp, uIdx) => (
          <React.Fragment key={uIdx}>
            {uIdx > 0 && <hr className="border-zinc-200 dark:border-zinc-800" />}
            <div className="flex flex-col">
              <span className="text-3xl lg:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
                {usp.label}
              </span>
              <span className="text-lg text-zinc-600 dark:text-zinc-400 mt-2 leading-snug">
                {usp.text}
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default function Features() {
  const solutions = [
    {
      type: "IT WORKFLOWS",
      heading: "PROACTIVE WORKFLOW ENGINES FOR DIGITAL OPERATIONS",
      description: "Modernise legacy IT service management and operations into a single, automated system of record.",
      usps: [
        { label: "1 Click", text: "Operation for your team to order tech, report issues, and get things fixed." },
        { label: "10 Days", text: "Ahead of schedule execution achieved during high-stakes IT service rescues." }
      ]
    },
    {
      type: "HR WORKFLOWS",
      heading: "EMPLOYEE EXPERIENCE DRIVEN BY ENTERPRISE AUTOMATION",
      description: "Transform manual HR service tracks into intuitive, structured, and fast-acting digital workflows.",
      usps: [
        { label: "100%", text: "Team efficiency boost with automated manual legal routing." },
        { label: "70,000+", text: "Users successfully transitioned to stress-free workflows without a hitch." }
      ]
    },
    {
      type: "CUSTOMER WORKFLOWS",
      heading: "SCALABLE CUSTOMER OPERATIONS AND AGENT PRODUCTIVITY",
      description: "End-to-end customer service workflows that turn complex, disconnected customer requests into structured, transparent solutions.",
      usps: [
        { label: "99%", text: "Deployment success rate with absolute zero business disruption." },
        { label: "90%", text: "Client retention driven by highly optimised service outcomes." }
      ]
    },
    {
      type: "Automation",
      heading: "LOW-CODE APPLICATION ARCHITECTURE AND CONSUMER-GRADE PORTALS",
      description: "Quickly build custom, scalable apps and sleek service portals that look and feel just like your favourite consumer apps.",
      usps: [
        { label: "1/2 Time", text: "Cut the wait! Launch custom business apps in half the usual time." },
        { label: "Zero", text: "Technical debt or messy code left behind post-modernising old processes." }
      ]
    }
  ];

  return (
    <section id="solutions" className="bg-zinc-50 py-16 dark:bg-zinc-950 transition-colors duration-300">
      <div className="mx-auto  px-6 lg:px-8">
        {/* Section Header */}
        <div className="relative flex flex-col items-center justify-center  mb-10 text-center select-none">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-12 bg-orange-500/10 dark:bg-orange-500/5 blur-2xl rounded-full pointer-events-none" />
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-700 dark:from-white dark:via-zinc-200 dark:to-zinc-300 pb-2"
          >
            Our <span className="text-orange-600 dark:text-orange-400">Solutions </span>
          </motion.h2>
          
          {/* Flat rectangular tech underline (no curves) */}
          <div className="w-16 h-1 bg-orange-500 mt-4 shadow-[0_2px_10px_rgba(249,115,22,0.4)]" />
        </div>

        {/* Redesigned Bento Table/Grid */}
        <div className="mt-16 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden divide-y divide-zinc-200 dark:divide-zinc-800 shadow-xl">
          {solutions.map((sol, index) => (
            <SolutionRow key={index} sol={sol} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

 
