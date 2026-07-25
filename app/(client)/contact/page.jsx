import React from "react";
import ContactForm from "@/components/client/contact/contactForm";
import { 
  Mail, 
  MapPin, 
  Phone, 
  Clock, 
  ShieldCheck, 
  Sparkles
} from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 overflow-hidden font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-zinc-50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950 border-b border-zinc-150 dark:border-zinc-900">
        
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808007_1px,transparent_1px),linear-gradient(to_bottom,#80808007_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)]" />
        
        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          
          {/* Header pill */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-black uppercase tracking-wider bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Direct Solutions Channel</span>
            </span>
          </div>

          {/* Main Title */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl sm:text-6xl font-black text-zinc-900 dark:text-white uppercase leading-none tracking-tight mb-6">
              Let&apos;s Accelerate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">ServiceNow</span> ROI
            </h1>
            <p className="text-zinc-655 dark:text-zinc-400 text-lg sm:text-xl font-medium leading-relaxed">
              Have a complex workflow architecture to build, or an emergency rescue task? Speak directly with our lead implementation architects.
            </p>
          </div>

          {/* 2-COLUMN MAIN CONTACT ROW */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Contact details */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight mb-3">
                  Talk to an Architect
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                  We don&apos;t route your requests through sales reps. Your initial inquiry is evaluated directly by our technical solution leads.
                </p>
              </div>

              {/* Contact Nodes */}
              <div className="space-y-6">
                
                {/* Node 1: Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-500 border border-orange-500/20 shrink-0">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-base">Email Us</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-1">Direct architect inbox access.</p>
                    <a href="mailto:info@soltrixsolutions.com" className="text-zinc-900 dark:text-white font-bold hover:text-orange-500 transition-colors block mt-1">
                      info@soltrixsolutions.com
                    </a>
                  </div>
                </div>

                {/* Node 2: Phone */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-500 border border-orange-500/20 shrink-0">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-base">Direct Line</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-1">Monday – Friday, 8am – 6pm PST.</p>
                    <a href="tel:+18005550199" className="text-zinc-900 dark:text-white font-bold hover:text-orange-500 transition-colors block mt-1">
                      +1 (800) 555-0199
                    </a>
                  </div>
                </div>

                {/* Node 3: Location */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-500 border border-orange-500/20 shrink-0">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-base">Headquarters</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-1">Visit our main workspace.</p>
                    <p className="text-zinc-700 dark:text-zinc-300 font-semibold mt-2 leading-relaxed">
                      100 Pine Street, Suite 1200<br />
                      San Francisco, CA 94111
                    </p>
                  </div>
                </div>
              </div>

              {/* Minimal Trust Stats row */}
              <div className="pt-8 border-t border-zinc-150 dark:border-zinc-900 grid grid-cols-2 gap-6">
                <div className="flex gap-2.5 items-start">
                  <ShieldCheck className="h-5 w-5 text-orange-500 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white leading-none">99% Success</h4>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-normal">On workflow rescue tasks.</p>
                  </div>
                </div>
                
                <div className="flex gap-2.5 items-start">
                  <Clock className="h-5 w-5 text-orange-500 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white leading-none">Fast Diagnostic</h4>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-normal">Response in &lt; 24 hours.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Glassmorphic Contact Form Component */}
            <ContactForm />

          </div>

        </div>
      </section>

    </div>
  );
}
