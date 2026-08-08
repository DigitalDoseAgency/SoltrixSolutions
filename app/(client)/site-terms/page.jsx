import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Terms of Use | Soltrix Solutions",
  description:
    "Review the Terms of Use governing access to and use of the Soltrix website, digital platforms, solutions, and services.",
};

const sections = [
  { id: "section-1", title: "Acceptance of Terms" },
  { id: "section-2", title: "Use of the Website" },
  { id: "section-3", title: "Website Access and Availability" },
  { id: "section-4", title: "User Accounts and Credentials" },
  { id: "section-5", title: "User Content and Contributions" },
  { id: "section-6", title: "Code of Conduct" },
  { id: "section-7", title: "Prohibited Uses" },
  { id: "section-8", title: "Intellectual Property Rights" },
  { id: "section-9", title: "Third-Party Content and Links" },
  { id: "section-10", title: "Confidentiality" },
  { id: "section-11", title: "Privacy" },
  { id: "section-12", title: "Disclaimers and Warranty Disclaimers" },
  { id: "section-13", title: "Limitation of Liability" },
  { id: "section-14", title: "Indemnification" },
  { id: "section-15", title: "Termination and Suspension" },
  { id: "section-16", title: "Governing Law and Jurisdiction" },
  { id: "section-17", title: "Changes to These Terms" },
];

export default function SiteTermPage() {
  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans">
      {/* Header / Intro Section */}
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 pt-28 sm:pt-36 pb-12 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center space-x-2 text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <Link
                  href="/"
                  className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-zinc-900 dark:text-zinc-200 font-medium">
                Site Terms
              </li>
            </ol>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-orange-600 dark:text-white mb-6">
            Soltrix Website Terms of Use
          </h1>

          {/* Dates */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm text-zinc-600 dark:text-zinc-400 mb-8">
            <div className="inline-flex items-center px-3 py-1 rounded-md bg-zinc-200/70 dark:bg-zinc-800 font-medium text-zinc-800 dark:text-zinc-200">
              <span>Effective Date: [Month Day, Year]</span>
            </div>
            <div className="inline-flex items-center px-3 py-1 rounded-md bg-zinc-200/70 dark:bg-zinc-800 font-medium text-zinc-800 dark:text-zinc-200">
              <span>Last Updated: [Month Day, Year]</span>
            </div>
          </div>

          <div className="max-w-4xl space-y-4 text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
            <p>
              Welcome to the website of{" "}
              <strong className="font-semibold text-zinc-900 dark:text-white">
                Soltrix
              </strong>{" "}
              (&quot;Soltrix,&quot; &quot;we,&quot; &quot;us,&quot; or
              &quot;our&quot;). These Terms of Use govern your access to and use
              of the Soltrix website, digital platforms, service inquiry
              channels, solution showcases, and online resources (collectively,
              the &quot;Website&quot;).
            </p>
            <p>
              Please read these Terms of Use carefully before using our Website.
              By accessing, browsing, or interacting with the Website, you
              acknowledge that you have read, understood, and agreed to be
              legally bound by these Terms of Use and our Privacy Policy.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Terms Content (Left Side) */}
          <main className="lg:col-span-8 space-y-12 sm:space-y-16">
            {/* Section 1 */}
            <section id="section-1" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                1. Acceptance of Terms
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  By accessing, browsing, or using the Soltrix Website, you
                  agree to comply with and be bound by these Terms of Use, along
                  with any additional terms, policies, or guidelines referenced
                  herein or made available across specific areas of the Website.
                </p>
                <p>
                  If you are accessing or using this Website on behalf of a
                  company, organization, or other legal entity, you represent
                  and warrant that you have full legal authority to bind that
                  entity to these Terms. If you do not have such authority or do
                  not agree with any part of these Terms, you must immediately
                  discontinue use of the Website.
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section id="section-2" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                2. Use of the Website
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  The Soltrix Website is provided to deliver information
                  regarding our IT consulting, enterprise transformation,
                  software engineering, digital strategy, implementation, and
                  technology advisory services.
                </p>
                <p>
                  You are granted a non-exclusive, non-transferable, revocable
                  license to access and view the Website strictly in accordance
                  with these Terms. You agree to use the Website solely for
                  legitimate business, professional, and informational purposes.
                </p>
                <p>
                  You may not modify, reproduce, distribute, license, sell,
                  republish, or create derivative works from any content or
                  materials obtained from the Website without prior written
                  authorization from Soltrix.
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section id="section-3" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                3. Website Access and Availability
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  While Soltrix endeavors to ensure continuous and reliable
                  access to the Website, we do not warrant that the Website will
                  be available uninterrupted, error-free, or without delay at
                  all times.
                </p>
                <p>
                  Soltrix reserves the right, at its sole discretion, to modify,
                  suspend, or discontinue any feature, section, or functionality
                  of the Website at any time without prior notice. Soltrix shall
                  not be liable to you or any third party for any suspension,
                  alteration, or discontinuance of the Website or any part
                  thereof.
                </p>
              </div>
            </section>

            {/* Section 4 */}
            <section id="section-4" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                4. User Accounts and Credentials
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Certain features, demonstration portals, or restricted areas
                  of the Website may require user registration or the issuance
                  of authentication credentials.
                </p>
                <p>If you register or create an account, you agree to:</p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>
                    Provide truthful, accurate, current, and complete
                    information.
                  </li>
                  <li>
                    Maintain and promptly update your contact and account
                    information.
                  </li>
                  <li>
                    Safeguard and maintain the confidentiality of your login
                    credentials and security tokens.
                  </li>
                  <li>
                    Assume full responsibility for all activities conducted
                    under your credentials.
                  </li>
                  <li>
                    Promptly notify Soltrix of any unauthorized access, security
                    incident, or breach of your account.
                  </li>
                </ul>
                <p>
                  Soltrix reserves the right to disable or terminate user
                  accounts or access privileges at any time if we determine that
                  you have violated these Terms or pose a security risk.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section id="section-5" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                5. User Content and Contributions
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  The Website may provide opportunities for you to submit
                  inquiries, service requests, comments, feedback, or project
                  specifications (collectively, &quot;User Content&quot;).
                </p>
                <p>
                  You retain ownership of any intellectual property rights you
                  hold in your User Content. However, by submitting User Content
                  to Soltrix through the Website, you grant Soltrix a worldwide,
                  non-exclusive, royalty-free, perpetual license to use,
                  reproduce, process, and evaluate such information solely for
                  the purposes of responding to your inquiry, providing
                  requested consultations, and improving our services.
                </p>
                <p>
                  You represent and warrant that your User Content does not
                  violate any third-party proprietary rights, non-disclosure
                  agreements, or applicable laws.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section id="section-6" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                6. Code of Conduct
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  You agree to conduct yourself in a professional and lawful
                  manner when utilizing the Soltrix Website and communication
                  channels.
                </p>
                <p>In particular, you agree not to:</p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>
                    Impersonate any individual, entity, or Soltrix
                    representative.
                  </li>
                  <li>
                    Transmit false, misleading, defamatory, offensive, or
                    inappropriate communications.
                  </li>
                  <li>
                    Harvest, scrape, or collect contact information or personal
                    data of other users without consent.
                  </li>
                  <li>
                    Engage in conduct that restricts or inhibits any other
                    person from using or enjoying the Website.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 7 */}
            <section id="section-7" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                7. Prohibited Uses
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  You may use the Soltrix Website only for lawful purposes and
                  in accordance with these Terms. You agree not to use the
                  Website:
                </p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>
                    In any way that violates any applicable local, state,
                    national, or international law or regulation.
                  </li>
                  <li>
                    To introduce any viruses, Trojan horses, worms, logic bombs,
                    malware, or other technologically malicious materials.
                  </li>
                  <li>
                    To attempt unauthorized access to, interfere with, damage,
                    or disrupt any parts of the Website, servers, networks, or
                    databases connected to the Website.
                  </li>
                  <li>
                    To attack the Website via a denial-of-service (DoS) attack,
                    distributed denial-of-service (DDoS) attack, or automated
                    load testing.
                  </li>
                  <li>
                    To use any robot, spider, crawler, scraper, or other
                    automatic device or manual process to monitor, copy, or
                    index content from the Website without prior written
                    permission from Soltrix.
                  </li>
                  <li>
                    To transmit unsolicited commercial messages, promotional
                    materials, pyramid schemes, or spam.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 8 */}
            <section id="section-8" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                8. Intellectual Property Rights
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  The Website and its entire contents, features, text, graphics,
                  images, logos, software, solution designs, case studies,
                  methodologies, and visual designs are owned by Soltrix, its
                  licensors, or other content providers and are protected by
                  international copyright, trademark, trade secret, and other
                  intellectual property laws.
                </p>
                <div className="space-y-3 pt-2">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                    Trademarks and Brand Assets
                  </h3>
                  <p>
                    The name{" "}
                    <strong className="font-semibold text-zinc-900 dark:text-white">
                      Soltrix
                    </strong>
                    , the Soltrix logo, and all related names, product and
                    service marks, designs, and slogans are trademarks of
                    Soltrix. You must not use such marks without prior written
                    permission.
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    All other third-party trademarks, product names, logos, and
                    brands mentioned on the Website (including ServiceNow®,
                    Microsoft®, Azure®, and others) are the property of their
                    respective owners and are used solely for descriptive and
                    identification purposes.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 9 */}
            <section id="section-9" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                9. Third-Party Content and Links
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  The Soltrix Website may provide links to third-party websites,
                  partner ecosystems, or external resources for your
                  convenience. Soltrix does not control, endorse, or verify the
                  accuracy or security of external websites.
                </p>
                <p>
                  Soltrix is not responsible for the content, privacy practices,
                  or availability of third-party platforms. Accessing
                  third-party sites is at your own risk and subject to the terms
                  and privacy statements of those respective websites.
                </p>
              </div>
            </section>

            {/* Section 10 */}
            <section id="section-10" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                10. Confidentiality
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Any non-public technical specifications, consulting
                  methodologies, architectural blueprints, commercial proposals,
                  or documentation shared with you by Soltrix through the
                  Website or in connection with consultations shall be
                  considered Soltrix Confidential Information.
                </p>
                <p>
                  You agree to protect such confidential information with
                  reasonable care and not disclose it to third parties without
                  Soltrix&apos;s express prior written consent, except where
                  disclosure is required by law.
                </p>
              </div>
            </section>

            {/* Section 11 */}
            <section id="section-11" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                11. Privacy
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Your privacy is important to us. All personal information
                  collected through the Website is processed in accordance with
                  our{" "}
                  <Link
                    href="/privacy-statement"
                    className="text-orange-600 dark:text-orange-400 font-medium hover:underline"
                  >
                    Privacy Statement
                  </Link>
                  .
                </p>
                <p>
                  By using the Website, you consent to the data collection and
                  processing practices described in our Privacy Statement.
                </p>
              </div>
            </section>

            {/* Section 12 */}
            <section id="section-12" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                12. Disclaimers and Warranty Disclaimers
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p className="uppercase font-medium text-xs tracking-wider text-zinc-500 dark:text-zinc-400">
                  Disclaimer of Warranties
                </p>
                <p>
                  THE SOLTRIX WEBSITE, ITS CONTENT, MATERIALS, AND SERVICES ARE
                  PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot;
                  BASIS, WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR
                  IMPLIED.
                </p>
                <p>
                  TO THE FULLEST EXTENT PERMISSIBLE UNDER APPLICABLE LAW,
                  SOLTRIX EXPRESSLY DISCLAIMS ALL WARRANTIES, INCLUDING BUT NOT
                  LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR
                  A PARTICULAR PURPOSE, TITLE, ACCURACY, AND NON-INFRINGEMENT.
                </p>
                <p>
                  SOLTRIX DOES NOT WARRANT THAT THE WEBSITE WILL BE SECURE,
                  TIMELY, UNINTERRUPTED, ACCURATE, COMPLETE, OR FREE OF VIRUSES
                  OR OTHER HARMFUL COMPONENTS.
                </p>
              </div>
            </section>

            {/* Section 13 */}
            <section id="section-13" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                13. Limitation of Liability
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT
                  SHALL SOLTRIX, ITS AFFILIATES, DIRECTORS, OFFICERS, EMPLOYEES,
                  AGENTS, OR LICENSORS BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
                  SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES
                  (INCLUDING LOSS OF PROFITS, DATA, USE, GOODWILL, OR BUSINESS
                  INTERRUPTION) ARISING OUT OF OR IN CONNECTION WITH YOUR USE OR
                  INABILITY TO USE THE WEBSITE.
                </p>
                <p>
                  IN JURISDICTIONS WHERE LIMITATION OF LIABILITY IS RESTRICTED,
                  SOLTRIX&apos;S TOTAL AGGREGATE LIABILITY FOR ALL CLAIMS
                  ARISING OUT OF OR RELATING TO THESE TERMS OR THE WEBSITE SHALL
                  NOT EXCEED ONE HUNDRED U.S. DOLLARS ($100.00 USD) OR THE
                  AMOUNT PAID BY YOU, IF ANY, TO ACCESS THE WEBSITE IN THE
                  PRECEDING TWELVE MONTHS.
                </p>
              </div>
            </section>

            {/* Section 14 */}
            <section id="section-14" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                14. Indemnification
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  You agree to defend, indemnify, and hold harmless Soltrix, its
                  affiliates, officers, directors, employees, contractors,
                  agents, and licensors from and against any claims,
                  liabilities, damages, judgments, awards, losses, costs,
                  expenses, or legal fees arising out of or relating to:
                </p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>Your violation of these Terms of Use.</li>
                  <li>Your use or misuse of the Website or its content.</li>
                  <li>
                    Your User Content or communications submitted through the
                    Website.
                  </li>
                  <li>
                    Your violation of any third-party intellectual property,
                    privacy, or legal rights.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 15 */}
            <section id="section-15" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                15. Termination and Suspension
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix reserves the right, in its sole discretion and without
                  prior notice, to terminate or suspend your access to all or
                  part of the Website for any reason, including without
                  limitation breach of these Terms of Use, security concerns, or
                  fraudulent activities.
                </p>
                <p>
                  Upon termination, all licenses granted to you herein shall
                  immediately cease. Sections regarding intellectual property,
                  confidentiality, warranty disclaimers, limitation of
                  liability, indemnification, and governing law shall survive
                  termination.
                </p>
              </div>
            </section>

            {/* Section 16 */}
            <section id="section-16" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                16. Governing Law and Jurisdiction
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  These Terms of Use and any disputes or claims arising out of
                  or relating to them, their subject matter, or your use of the
                  Website shall be governed by and construed in accordance with
                  the laws of [Soltrix Registered Jurisdiction], without giving
                  effect to any choice or conflict of law principles.
                </p>
                <p>
                  Any legal suit, action, or proceeding arising out of or
                  related to these Terms shall be instituted exclusively in the
                  competent courts located in [Soltrix Registered
                  Jurisdiction/City].
                </p>
              </div>
            </section>

            {/* Section 17 */}
            <section id="section-17" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                17. Changes to These Terms
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix may revise and update these Terms of Use from time to
                  time in response to evolving business practices, legal
                  requirements, or new service offerings.
                </p>
                <p>
                  All revisions are effective immediately upon being posted on
                  this page. The &quot;Effective Date&quot; and &quot;Last
                  Updated&quot; dates at the top of this document indicate when
                  the most recent changes occurred. Your continued use of the
                  Website following the posting of revised Terms constitutes
                  your acceptance of the updated Terms.
                </p>
              </div>
            </section>
          </main>

          {/* Quick Navigation Sidebar (Desktop - Right Side) */}
          <aside className="lg:col-span-4 hidden lg:block">
            <div className="p-4 ">
              <h2 className=" font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4">
                Table of Contents
              </h2>
              <nav className="space-y-1.5">
                {sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block py-1 px-2 rounded text-zinc-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
