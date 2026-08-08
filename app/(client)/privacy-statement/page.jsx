import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Soltrix Solutions",
  description:
    "Learn how Soltrix collects, uses, stores, protects, and discloses personal information when you visit our website, use our services, or interact with us.",
};

const sections = [
  { id: "section-1", number: "1", title: "About Soltrix" },
  { id: "section-2", number: "2", title: "Purpose and Scope" },
  { id: "section-3", number: "3", title: "Personal Information We Collect" },
  {
    id: "section-4",
    number: "4",
    title: "Information Collected Automatically",
  },
  {
    id: "section-5",
    number: "5",
    title: "Information We Receive From Third Parties",
  },
  {
    id: "section-6",
    number: "6",
    title: "Information Collected Through Communications",
  },
  { id: "section-7", number: "7", title: "How We Use Personal Information" },
  { id: "section-8", number: "8", title: "Marketing Communications" },
  { id: "section-9", number: "9", title: "Cookies and Similar Technologies" },
  {
    id: "section-10",
    number: "10",
    title: "Legal Basis for Processing Personal Information",
  },
  {
    id: "section-11",
    number: "11",
    title: "How We Share Personal Information",
  },
  {
    id: "section-12",
    number: "12",
    title: "Aggregated and De-Identified Information",
  },
  { id: "section-13", number: "13", title: "International Data Transfers" },
  { id: "section-14", number: "14", title: "Data Security" },
  { id: "section-15", number: "15", title: "Data Retention" },
  { id: "section-16", number: "16", title: "Your Privacy Rights and Choices" },
  {
    id: "section-17",
    number: "17",
    title: "Marketing and Communication Preferences",
  },
  {
    id: "section-18",
    number: "18",
    title: "Third-Party Websites and Services",
  },
  {
    id: "section-19",
    number: "19",
    title: "Public Areas and User-Submitted Content",
  },
  { id: "section-20", number: "20", title: "Children's Privacy" },
  { id: "section-21", number: "21", title: "Recruitment and Job Applications" },
  { id: "section-22", number: "22", title: "Sensitive Personal Information" },
  {
    id: "section-23",
    number: "23",
    title: "Privacy Rights for Certain U.S. Residents",
  },
  { id: "section-24", number: "24", title: "California Privacy Rights" },
  {
    id: "section-25",
    number: "25",
    title: "Do Not Track and Privacy Preference Signals",
  },
  { id: "section-26", number: "26", title: "Changes to This Privacy Policy" },
  { id: "section-27", number: "27", title: "Contact Us" },
  { id: "section-28", number: "28", title: "Your Privacy Matters" },
];

export default function PrivacyStatementPage() {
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
                Privacy Statement
              </li>
            </ol>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-orange-600 dark:text-white mb-6">
            Soltrix Privacy Policy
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
              At{" "}
              <strong className="font-semibold text-zinc-900 dark:text-white">
                Soltrix
              </strong>
              , we respect your privacy and are committed to protecting the
              personal information entrusted to us by our customers, business
              partners, website visitors, prospective customers, event
              participants, and job applicants.
            </p>
            <p>
              This Privacy Policy explains how Soltrix collects, uses, stores,
              protects, and discloses personal information when you visit our
              website, communicate with us, use our services, participate in our
              events or marketing activities, or otherwise interact with us.
            </p>
            <p>
              By using the Soltrix website or providing personal information to
              us, you acknowledge the practices described in this Privacy
              Policy.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Policy Document Content (Left Side) */}
          <main className="lg:col-span-8 space-y-12 sm:space-y-16">
            {/* Section 1 */}
            <section id="section-1" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                1. About Soltrix
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix is an{" "}
                  <strong className="font-semibold text-zinc-900 dark:text-white">
                    IT consulting and digital transformation company
                  </strong>{" "}
                  that helps organizations improve business operations through
                  technology, enterprise solutions, software services,
                  consulting, and digital innovation.
                </p>
                <p>
                  Our services may include technology consulting, enterprise
                  transformation, software solutions, IT modernization, digital
                  strategy, implementation services, managed services, and other
                  professional technology services.
                </p>
                <p>
                  This Privacy Policy applies to personal information processed
                  by Soltrix in connection with our website, business
                  activities, marketing communications, events, customer
                  relationships, and other interactions with individuals.
                </p>
                <p>
                  For questions about our privacy practices, please contact us
                  using the information provided in the{" "}
                  <a
                    href="#section-27"
                    className="text-orange-600 dark:text-orange-400 font-medium hover:underline"
                  >
                    Contact Us
                  </a>{" "}
                  section of this Privacy Policy.
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section id="section-2" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                2. Purpose and Scope
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  This Privacy Policy describes how Soltrix may collect, use,
                  disclose, and protect personal information obtained through:
                </p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>
                    Soltrix websites and digital platforms that link to this
                    Privacy Policy.
                  </li>
                  <li>Contact forms and service inquiry forms.</li>
                  <li>
                    Communications with our sales, consulting, support, or
                    business teams.
                  </li>
                  <li>
                    Events, webinars, conferences, and other business
                    activities.
                  </li>
                  <li>Marketing and promotional activities.</li>
                  <li>
                    Job applications and recruitment-related interactions, where
                    applicable.
                  </li>
                  <li>Customer, partner, and supplier relationships.</li>
                  <li>Other legitimate business interactions with Soltrix.</li>
                </ul>
                <p>
                  This Privacy Policy applies to personal information processed
                  by Soltrix as a data controller or equivalent entity, where
                  applicable under relevant privacy and data protection laws.
                </p>
                <p>
                  Additional privacy notices may apply to specific services,
                  applications, events, recruitment activities, or
                  jurisdictions.
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section id="section-3" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                3. Personal Information We Collect
              </h2>
              <div className="space-y-6 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Depending on how you interact with Soltrix, we may collect
                  different categories of personal information.
                </p>

                <div>
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                    3.1 Information You Provide Directly
                  </h3>
                  <p className="mb-3">
                    We may collect information that you voluntarily provide to
                    us, including:
                  </p>
                  <ul className="list-disc list-inside space-y-2 pl-2">
                    <li>Full name</li>
                    <li>Business or personal email address</li>
                    <li>Telephone or mobile number</li>
                    <li>Company or organization name</li>
                    <li>Job title or professional role</li>
                    <li>Business address</li>
                    <li>Country or region</li>
                    <li>Information submitted through contact forms</li>
                    <li>Service or consultation requirements</li>
                    <li>Information included in inquiries or communications</li>
                    <li>Information submitted during event registration</li>
                    <li>
                      Information provided when requesting information about our
                      services
                    </li>
                    <li>Information provided through surveys or feedback</li>
                    <li>
                      Information included in resumes or job applications, where
                      applicable
                    </li>
                    <li>
                      Other information you voluntarily provide to Soltrix
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-800 dark:text-zinc-300">
                  Please avoid submitting sensitive personal information through
                  website forms unless it is specifically requested and
                  necessary for the relevant purpose.
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section id="section-4" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                4. Information Collected Automatically
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  When you visit or interact with the Soltrix website, certain
                  information may be collected automatically.
                </p>
                <p>This may include:</p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>IP address</li>
                  <li>Browser type and version</li>
                  <li>Operating system</li>
                  <li>Device information</li>
                  <li>Website pages visited</li>
                  <li>Date and time of visits</li>
                  <li>Referring website or source</li>
                  <li>Approximate geographic location</li>
                  <li>Website interaction information</li>
                  <li>Traffic and usage information</li>
                  <li>Diagnostic and technical information</li>
                  <li>Log information</li>
                  <li>
                    Information about how you navigate and interact with our
                    website
                  </li>
                </ul>
                <p>
                  We may use cookies and similar technologies to support website
                  functionality, understand website usage, improve user
                  experience, measure marketing effectiveness, and, where
                  legally permitted, support advertising or analytics
                  activities.
                </p>
                <p>
                  The specific technologies used may vary depending on the
                  Soltrix website, service, or digital platform you access.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section id="section-5" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                5. Information We Receive From Third Parties
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  In certain circumstances, Soltrix may receive personal
                  information from third parties, business partners, service
                  providers, publicly available sources, or other organizations.
                </p>
                <p>For example, information may be received from:</p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>Business partners</li>
                  <li>Technology providers</li>
                  <li>Marketing and analytics providers</li>
                  <li>Event organizers</li>
                  <li>Professional networking platforms</li>
                  <li>Publicly available business sources</li>
                  <li>
                    Other organizations where you have authorized or requested
                    information sharing
                  </li>
                </ul>
                <p>
                  Where appropriate, we may combine information received from
                  third parties with information you provide directly to us.
                </p>
                <p>
                  We use such information only for legitimate business purposes
                  and in accordance with applicable privacy laws.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section id="section-6" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                6. Information Collected Through Communications
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  When you contact Soltrix through email, contact forms, chat
                  features, telephone calls, or other communication channels, we
                  may retain information relating to the communication.
                </p>
                <p>This may include:</p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>Your contact information</li>
                  <li>The contents of your inquiry</li>
                  <li>Communication history</li>
                  <li>Information needed to respond to your request</li>
                  <li>
                    Technical information associated with the communication
                  </li>
                </ul>
                <p>
                  Where permitted by law, communications may be monitored or
                  recorded for purposes such as customer service, quality
                  assurance, security, training, and business operations.
                </p>
              </div>
            </section>

            {/* Section 7 */}
            <section id="section-7" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                7. How We Use Personal Information
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix may use personal information for legitimate business
                  purposes, including to:
                </p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>Provide and manage our services.</li>
                  <li>Respond to inquiries and requests.</li>
                  <li>
                    Provide information about our IT consulting and digital
                    transformation services.
                  </li>
                  <li>Communicate with prospective and existing customers.</li>
                  <li>Understand customer requirements and business needs.</li>
                  <li>
                    Schedule consultations, demonstrations, meetings, or events.
                  </li>
                  <li>Manage customer, partner, and supplier relationships.</li>
                  <li>
                    Improve our website, services, products, and user
                    experience.
                  </li>
                  <li>Personalize relevant communications and experiences.</li>
                  <li>Conduct business analytics and reporting.</li>
                  <li>Measure the effectiveness of marketing activities.</li>
                  <li>Send marketing communications where permitted by law.</li>
                  <li>Manage events, webinars, and business programs.</li>
                  <li>
                    Maintain website security and prevent unauthorized activity.
                  </li>
                  <li>
                    Detect, investigate, and prevent fraud, abuse, or security
                    incidents.
                  </li>
                  <li>Comply with legal and regulatory obligations.</li>
                  <li>Establish, exercise, or defend legal rights.</li>
                  <li>Enforce applicable agreements, policies, and terms.</li>
                  <li>
                    Protect the rights, property, safety, and security of
                    Soltrix and others.
                  </li>
                </ul>
                <p>
                  We may also use information for other purposes where permitted
                  by applicable law or where you have provided appropriate
                  consent.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section id="section-8" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                8. Marketing Communications
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix may use your contact information to send
                  communications about our services, technology solutions,
                  industry insights, events, webinars, company updates, or other
                  relevant business information where permitted by law.
                </p>
                <p>
                  You can unsubscribe from marketing emails at any time by using
                  the{" "}
                  <strong className="font-semibold text-zinc-900 dark:text-white">
                    unsubscribe
                  </strong>{" "}
                  link included in the communication.
                </p>
                <p>
                  You may also contact us directly to request that we stop
                  sending certain marketing communications.
                </p>
                <p>
                  Please note that even if you opt out of marketing
                  communications, we may still send essential administrative,
                  transactional, security, or service-related communications
                  when necessary.
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section id="section-9" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                9. Cookies and Similar Technologies
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix may use cookies, pixels, tags, scripts, local storage,
                  and similar technologies on its websites.
                </p>
                <p>These technologies may be used to:</p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>Enable essential website functionality.</li>
                  <li>Remember preferences.</li>
                  <li>Understand how visitors use our website.</li>
                  <li>Analyze website performance.</li>
                  <li>Improve website navigation and user experience.</li>
                  <li>Measure marketing campaigns.</li>
                  <li>Support security and fraud prevention.</li>
                  <li>
                    Provide relevant advertising or marketing where permitted by
                    law.
                  </li>
                </ul>
                <p>
                  You may be able to manage or disable certain cookies through
                  your browser settings or the cookie preference tools provided
                  on our website.
                </p>
                <p>
                  Disabling certain cookies may affect the functionality or
                  performance of parts of the website.
                </p>
              </div>
            </section>

            {/* Section 10 */}
            <section id="section-10" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                10. Legal Basis for Processing Personal Information
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Where applicable data protection laws require a legal basis
                  for processing personal information, Soltrix may process
                  information based on one or more of the following:
                </p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>
                    <strong className="font-semibold text-zinc-900 dark:text-white">
                      Consent
                    </strong>{" "}
                    – where you have provided consent to a specific processing
                    activity.
                  </li>
                  <li>
                    <strong className="font-semibold text-zinc-900 dark:text-white">
                      Contractual necessity
                    </strong>{" "}
                    – where processing is necessary to provide requested
                    services or perform an agreement.
                  </li>
                  <li>
                    <strong className="font-semibold text-zinc-900 dark:text-white">
                      Legitimate interests
                    </strong>{" "}
                    – where processing is necessary for legitimate business
                    purposes and does not override your privacy rights.
                  </li>
                  <li>
                    <strong className="font-semibold text-zinc-900 dark:text-white">
                      Legal obligations
                    </strong>{" "}
                    – where processing is required to comply with applicable
                    laws or regulations.
                  </li>
                  <li>
                    <strong className="font-semibold text-zinc-900 dark:text-white">
                      Protection of rights and safety
                    </strong>{" "}
                    – where processing is necessary to protect individuals,
                    systems, property, or legal rights.
                  </li>
                </ul>
                <p>
                  The applicable legal basis depends on the type of information
                  and the circumstances in which it is collected and processed.
                </p>
              </div>
            </section>

            {/* Section 11 */}
            <section id="section-11" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                11. How We Share Personal Information
              </h2>
              <div className="space-y-6 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix may disclose personal information to selected
                  categories of recipients when necessary for legitimate
                  business purposes.
                </p>
                <p>These may include:</p>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                    Service Providers
                  </h3>
                  <p>
                    Third-party providers that support our business operations,
                    such as:
                  </p>
                  <ul className="list-disc list-inside space-y-1.5 pl-2">
                    <li>Cloud hosting providers</li>
                    <li>IT and technology providers</li>
                    <li>Website and application providers</li>
                    <li>Data storage providers</li>
                    <li>Security providers</li>
                    <li>Analytics providers</li>
                    <li>Communication providers</li>
                    <li>Marketing service providers</li>
                    <li>Event service providers</li>
                  </ul>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    These providers may process personal information on our
                    behalf and are expected to handle information in accordance
                    with applicable contractual and legal requirements.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                    Business Partners
                  </h3>
                  <p>
                    We may share information with business partners where
                    necessary to provide services, fulfill a business request,
                    coordinate an engagement, or where you have directed or
                    authorized us to do so.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                    Professional Advisors
                  </h3>
                  <p>
                    We may disclose information to professional advisors such as
                    legal, accounting, financial, insurance, or consulting
                    professionals when reasonably necessary for our business
                    operations.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                    Legal and Regulatory Authorities
                  </h3>
                  <p>
                    We may disclose personal information when required or
                    permitted by law, including to:
                  </p>
                  <ul className="list-disc list-inside space-y-1.5 pl-2">
                    <li>Government authorities</li>
                    <li>Regulators</li>
                    <li>Courts</li>
                    <li>Law enforcement agencies</li>
                    <li>Other authorized governmental bodies</li>
                  </ul>
                  <p>
                    We may also disclose information when necessary to
                    establish, exercise, or defend legal claims or protect the
                    rights, property, safety, and security of Soltrix, our
                    employees, customers, partners, or others.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                    Corporate Transactions
                  </h3>
                  <p>
                    If Soltrix is involved in a merger, acquisition,
                    restructuring, financing, sale, transfer of assets, or
                    similar corporate transaction, personal information may be
                    transferred as part of that transaction, subject to
                    applicable law.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                    With Your Consent
                  </h3>
                  <p>
                    We may share personal information with other parties when
                    you specifically request or authorize us to do so.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 12 */}
            <section id="section-12" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                12. Aggregated and De-Identified Information
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix may create aggregated, statistical, or de-identified
                  information from personal information.
                </p>
                <p>
                  Where information has been appropriately de-identified so that
                  it cannot reasonably be used to identify an individual, we may
                  use such information for legitimate business purposes,
                  including analytics, research, reporting, service improvement,
                  and business planning.
                </p>
              </div>
            </section>

            {/* Section 13 */}
            <section id="section-13" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                13. International Data Transfers
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix may work with customers, partners, employees, service
                  providers, and technology providers located in different
                  countries.
                </p>
                <p>
                  As a result, personal information may be processed or stored
                  in countries other than the country in which you live.
                </p>
                <p>
                  Where applicable laws require safeguards for international
                  transfers of personal information, Soltrix will take
                  appropriate measures to provide an adequate level of
                  protection for the transferred information.
                </p>
                <p>
                  These safeguards may include contractual protections or other
                  legally recognized transfer mechanisms.
                </p>
              </div>
            </section>

            {/* Section 14 */}
            <section id="section-14" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                14. Data Security
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix takes reasonable technical and organizational measures
                  designed to protect personal information against unauthorized
                  access, disclosure, alteration, loss, misuse, or destruction.
                </p>
                <p>
                  Our security measures may include appropriate administrative,
                  technical, and organizational safeguards based on the nature
                  of the information and the risks associated with its
                  processing.
                </p>
                <p>
                  However, no internet transmission, website, information
                  system, or electronic storage method can be guaranteed to be
                  completely secure.
                </p>
                <p>
                  You are responsible for taking reasonable precautions when
                  communicating with us online and protecting any account
                  credentials or other information under your control.
                </p>
              </div>
            </section>

            {/* Section 15 */}
            <section id="section-15" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                15. Data Retention
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix retains personal information only for as long as
                  reasonably necessary to fulfill the purposes described in this
                  Privacy Policy, provide requested services, maintain
                  legitimate business records, resolve disputes, enforce
                  agreements, or comply with applicable legal, regulatory,
                  accounting, or reporting requirements.
                </p>
                <p>
                  When personal information is no longer required, we may
                  delete, anonymize, or securely isolate it in accordance with
                  our data retention practices and applicable law.
                </p>
                <p>
                  Certain information may remain in secure backup systems for a
                  limited period before it can be permanently deleted.
                </p>
              </div>
            </section>

            {/* Section 16 */}
            <section id="section-16" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                16. Your Privacy Rights and Choices
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Depending on your location and applicable law, you may have
                  certain rights regarding your personal information.
                </p>
                <p>These rights may include the right to:</p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>
                    Request access to personal information we hold about you.
                  </li>
                  <li>
                    Request correction of inaccurate or incomplete information.
                  </li>
                  <li>Request deletion of personal information.</li>
                  <li>Request restriction of certain processing activities.</li>
                  <li>Object to certain processing activities.</li>
                  <li>
                    Request a portable copy of certain personal information.
                  </li>
                  <li>
                    Withdraw consent where processing is based on consent.
                  </li>
                  <li>Opt out of certain marketing communications.</li>
                  <li>
                    Submit a privacy-related complaint to an applicable data
                    protection authority.
                  </li>
                </ul>
                <p>
                  The availability of these rights depends on applicable law and
                  your circumstances.
                </p>
                <p>
                  To exercise your privacy rights, contact Soltrix using the
                  contact information provided below.
                </p>
                <p>
                  We may need to verify your identity before processing certain
                  requests. This is intended to help protect personal
                  information from unauthorized requests.
                </p>
              </div>
            </section>

            {/* Section 17 */}
            <section id="section-17" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                17. Marketing and Communication Preferences
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  You may control certain marketing communications from Soltrix
                  by:
                </p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>Clicking the unsubscribe link in marketing emails.</li>
                  <li>Contacting Soltrix directly.</li>
                  <li>Adjusting available communication preferences.</li>
                  <li>
                    Managing applicable cookie preferences through our website.
                  </li>
                </ul>
                <p>
                  Opting out of marketing communications does not necessarily
                  prevent Soltrix from sending important service, contractual,
                  security, or administrative communications.
                </p>
              </div>
            </section>

            {/* Section 18 */}
            <section id="section-18" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                18. Third-Party Websites and Services
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  The Soltrix website may contain links to third-party websites,
                  platforms, applications, or services.
                </p>
                <p>
                  These third-party websites operate independently from Soltrix
                  and may have their own privacy policies and data practices.
                </p>
                <p>
                  This Privacy Policy does not govern personal information
                  collected directly by third parties through their websites,
                  applications, or services.
                </p>
                <p>
                  We encourage you to review the privacy policies of third-party
                  websites before providing personal information.
                </p>
              </div>
            </section>

            {/* Section 19 */}
            <section id="section-19" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                19. Public Areas and User-Submitted Content
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Certain websites or digital platforms may allow users to
                  submit comments, reviews, messages, or other content.
                </p>
                <p>
                  Information that you voluntarily publish in a public area may
                  become accessible to other users or the general public.
                </p>
                <p>
                  Please carefully consider the information you choose to
                  publish publicly and avoid sharing confidential or sensitive
                  personal information.
                </p>
              </div>
            </section>

            {/* Section 20 */}
            <section id="section-20" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                20. Children&apos;s Privacy
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix&apos;s website and business services are generally
                  intended for business and professional audiences.
                </p>
                <p>
                  We do not knowingly collect personal information from children
                  where such collection is prohibited by applicable law.
                </p>
                <p>
                  If you believe that a child has provided personal information
                  to Soltrix without appropriate authorization, please contact
                  us so that we can review and take appropriate action.
                </p>
              </div>
            </section>

            {/* Section 21 */}
            <section id="section-21" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                21. Recruitment and Job Applications
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Where Soltrix accepts employment applications, information
                  submitted by applicants may be processed for recruitment and
                  employment-related purposes.
                </p>
                <p>This may include:</p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>Evaluating qualifications.</li>
                  <li>Communicating with applicants.</li>
                  <li>Scheduling interviews.</li>
                  <li>Managing recruitment processes.</li>
                  <li>Verifying information where legally permitted.</li>
                  <li>Complying with employment and legal requirements.</li>
                </ul>
                <p>
                  Additional privacy information may be provided to applicants
                  during the recruitment process where applicable.
                </p>
              </div>
            </section>

            {/* Section 22 */}
            <section id="section-22" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                22. Sensitive Personal Information
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix does not generally require individuals to provide
                  sensitive personal information through its public website
                  unless specifically requested for a legitimate and lawful
                  purpose.
                </p>
                <p>
                  Where sensitive personal information is collected, Soltrix
                  will process it in accordance with applicable privacy and data
                  protection laws.
                </p>
                <p>
                  Please do not submit sensitive personal information through
                  general contact forms unless it is necessary and specifically
                  requested.
                </p>
              </div>
            </section>

            {/* Section 23 */}
            <section id="section-23" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                23. Privacy Rights for Certain U.S. Residents
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Depending on applicable U.S. state privacy laws, residents of
                  certain states may have additional rights regarding their
                  personal information.
                </p>
                <p>These rights may include:</p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>The right to know or access personal information.</li>
                  <li>The right to correct inaccurate personal information.</li>
                  <li>The right to request deletion.</li>
                  <li>
                    The right to obtain a portable copy of certain personal
                    information.
                  </li>
                  <li>
                    The right to opt out of certain forms of targeted
                    advertising or data sharing where applicable.
                  </li>
                  <li>The right to appeal certain privacy decisions.</li>
                  <li>
                    The right not to receive unlawful discrimination for
                    exercising applicable privacy rights.
                  </li>
                </ul>
                <p>
                  Where required by applicable law, Soltrix will provide
                  additional notices and mechanisms for exercising these rights.
                </p>
              </div>
            </section>

            {/* Section 24 */}
            <section id="section-24" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                24. California Privacy Rights
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  If Soltrix is subject to the California Consumer Privacy Act
                  (CCPA), as amended, California residents may have additional
                  privacy rights.
                </p>
                <p>
                  Depending on the circumstances and applicable law, these
                  rights may include rights to:
                </p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>
                    Know what categories of personal information are collected.
                  </li>
                  <li>Access personal information.</li>
                  <li>Correct inaccurate personal information.</li>
                  <li>Request deletion of personal information.</li>
                  <li>
                    Obtain certain personal information in a portable format.
                  </li>
                  <li>
                    Opt out of certain activities that constitute a sale or
                    sharing of personal information.
                  </li>
                  <li>
                    Limit certain uses of sensitive personal information where
                    applicable.
                  </li>
                  <li>Appeal a decision regarding a privacy request.</li>
                  <li>
                    Exercise privacy rights without unlawful discrimination.
                  </li>
                </ul>
                <p>
                  Additional instructions for California residents will be
                  provided where required.
                </p>
              </div>
            </section>

            {/* Section 25 */}
            <section id="section-25" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                25. Do Not Track and Privacy Preference Signals
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Some browsers and devices provide privacy preference signals
                  that allow users to communicate certain privacy choices.
                </p>
                <p>
                  Where required by applicable law, Soltrix will process
                  recognized privacy preference signals in accordance with
                  applicable legal requirements.
                </p>
                <p>
                  The availability and functionality of such signals may depend
                  on your browser, device, location, and applicable law.
                </p>
              </div>
            </section>

            {/* Section 26 */}
            <section id="section-26" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                26. Changes to This Privacy Policy
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  Soltrix may update this Privacy Policy from time to time to
                  reflect changes in our business operations, services,
                  technology, legal requirements, or privacy practices.
                </p>
                <p>
                  When we make material changes, we may provide an appropriate
                  notice through our website or other communication channels
                  where required.
                </p>
                <p>
                  The{" "}
                  <strong className="font-semibold text-zinc-900 dark:text-white">
                    Effective Date
                  </strong>{" "}
                  or{" "}
                  <strong className="font-semibold text-zinc-900 dark:text-white">
                    Last Updated
                  </strong>{" "}
                  date at the beginning of this Privacy Policy indicates when
                  the policy was most recently updated.
                </p>
                <p>
                  We encourage you to review this Privacy Policy periodically to
                  stay informed about how Soltrix handles personal information.
                </p>
              </div>
            </section>

            {/* Section 27 */}
            <section id="section-27" className="scroll-mt-32 ">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                27. Contact Us
              </h2>
              <div className="space-y-6 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  If you have questions about this Privacy Policy, our privacy
                  practices, or the way Soltrix processes your personal
                  information, please contact us.
                </p>
                <p>You may also contact us if you wish to:</p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>Request access to your personal information.</li>
                  <li>Request correction or deletion.</li>
                  <li>Withdraw consent.</li>
                  <li>Opt out of marketing communications.</li>
                  <li>Exercise applicable privacy rights.</li>
                  <li>Raise a privacy concern or complaint.</li>
                </ul>

                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">
                      Privacy Contact
                    </h3>
                    <div className="space-y-1.5 text-zinc-800 dark:text-zinc-200">
                      <p className="font-semibold text-zinc-900 dark:text-white">
                        Soltrix
                      </p>
                      <p>
                        <span className="font-medium text-zinc-600 dark:text-zinc-400">
                          Email:{" "}
                        </span>
                        <a
                          href="mailto:privacy@soltrix.com"
                          className="text-orange-600 dark:text-orange-400 hover:underline font-medium"
                        >
                          privacy@soltrix.com
                        </a>
                      </p>
                      <p>
                        <span className="font-medium text-zinc-600 dark:text-zinc-400">
                          Phone:{" "}
                        </span>
                        [Phone Number]
                      </p>
                      <p>
                        <span className="font-medium text-zinc-600 dark:text-zinc-400">
                          Address:{" "}
                        </span>
                        [Soltrix Registered/Corporate Address]
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
                      For general website, service, or technical support
                      inquiries, please contact:
                    </p>
                    <p>
                      <span className="font-medium text-zinc-600 dark:text-zinc-400">
                        Email:{" "}
                      </span>
                      <a
                        href="mailto:info@soltrix.net"
                        className="text-orange-600 dark:text-orange-400 hover:underline font-medium"
                      >
                        info@soltrix.net
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 28 */}
            <section id="section-28" className="scroll-mt-32 pb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                28. Your Privacy Matters
              </h2>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>
                  At Soltrix, we believe responsible data management is an
                  important part of building trusted relationships with our
                  customers, employees, partners, and website visitors.
                </p>
                <p>
                  We are committed to handling personal information responsibly,
                  maintaining appropriate security safeguards, and respecting
                  applicable privacy and data protection requirements.
                </p>
                <p>
                  If you have any questions about how we handle your
                  information, please contact our privacy team using the details
                  above.
                </p>
                <div className="pt-4 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Last Updated: [Month Day, Year]
                </div>
              </div>
            </section>
          </main>

          {/* Quick Navigation Sidebar (Desktop - Right Side) */}
          <aside className="lg:col-span-4 hidden lg:block  top-28">
            <div className=" p-4 overflow-y-auto">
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
