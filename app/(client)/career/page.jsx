import CareerHero from "@/components/client/career/CareerHero";
import WhyJoin from "@/components/client/career/WhyJoin";
import CompanyCulture from "@/components/client/career/CompanyCulture";
import EmployeeBenefits from "@/components/client/career/EmployeeBenefits";
import LifeAtSoltrix from "@/components/client/career/LifeAtSoltrix";
import Technologies from "@/components/client/career/Technologies";
import CareerGrowth from "@/components/client/career/CareerGrowth";
import HiringProcess from "@/components/client/career/HiringProcess";
import JobOpenings from "@/components/client/career/JobOpenings";
import EmployeeTestimonials from "@/components/client/career/EmployeeTestimonials";
import CareerFAQ from "@/components/client/career/CareerFAQ";
import CareerCTA from "@/components/client/career/CareerCTA";

export const metadata = {
  title: "Careers at Soltrix | Build the Future of Enterprise Technology",
  description:
    "Join Soltrix - a global leader in IT Consulting & Digital Transformation. Explore open positions in ServiceNow, Cloud Architecture, Full-Stack Development, DevOps, and Generative AI.",
  keywords: [
    "Soltrix Careers",
    "IT Consulting Jobs",
    "Digital Transformation Careers",
    "ServiceNow Developer Jobs",
    "Cloud Architect Positions",
    "React Developer Careers",
    "DevOps Hiring",
    "AI Engineers",
  ],
  openGraph: {
    title: "Careers at Soltrix | Build the Future of Enterprise Technology",
    description:
      "Build impactful solutions, accelerate your career, and shape the future of tech at Soltrix.",
    url: "https://soltrix.com/career",
    siteName: "Soltrix Solutions",
    locale: "en_US",
    type: "website",
  },
};

export default function CareerPage() {
  return (
    <article className="w-full bg-white text-slate-900 overflow-hidden font-sans">
      {/* 1. Hero Section */}
      <CareerHero />

      {/* 2. Why Join Soltrix */}
      <WhyJoin />

      {/* 3. Our Culture */}
      <CompanyCulture />

      {/* 4. Employee Benefits */}
      <EmployeeBenefits />

      {/* 5. Life at Soltrix */}
      <LifeAtSoltrix />

      {/* 6. Technologies We Work With */}
      <Technologies />

      {/* 7. Learning & Career Growth */}
      <CareerGrowth />

      {/* 8. Hiring Process */}
      <HiringProcess />

      {/* 9. Open Positions & Apply Modal */}
      <JobOpenings />

      {/* 10. Employee Testimonials */}
      <EmployeeTestimonials />

      {/* 11. Frequently Asked Questions */}
      <CareerFAQ />

      {/* 12. Final Call-to-Action */}
      <CareerCTA />
    </article>
  );
}
