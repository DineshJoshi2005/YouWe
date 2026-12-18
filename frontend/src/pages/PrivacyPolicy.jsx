import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  CheckCircle2,
  Mail,
  Globe,
  MapPin,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { Reveal, ScrollGlide } from "../components/MotionPrimitives";

const policySections = [
  {
    id: "introduction",
    number: "1",
    title: "Introduction",
    paragraphs: [
      "YouWe Group (hereinafter referred to as “YouWe Group,” “Company,” “we,” “our,” or “us”) respects the privacy of its customers, website visitors, business associates, and other stakeholders.",
      "This Privacy Policy explains how we collect, receive, use, process, store, disclose, and protect personal information in connection with our website, financial facilitation services, real estate services, and associated business activities.",
      "We are committed to handling personal information responsibly and in accordance with applicable Indian laws, including the Digital Personal Data Protection Act, 2023, and applicable rules and regulations, to the extent in force.",
    ],
  },
  {
    id: "scope",
    number: "2",
    title: "Scope of This Privacy Policy",
    paragraphs: ["This Privacy Policy applies to individuals who:"],
    bullets: [
      "Visit or interact with our website.",
      "Submit financial or real estate enquiries.",
      "Apply for services through YouWe Group.",
      "Communicate with our representatives.",
      "Engage with our marketing campaigns.",
      "Participate in our business associate or referral programmes.",
      "Provide personal information through authorised communication channels.",
    ],
    closingParagraphs: [
      "Third-party websites and financial institutions may maintain their own independent privacy policies.",
    ],
  },
  {
    id: "information-we-collect",
    number: "3",
    title: "Information We Collect",
    paragraphs: [
      "Depending on the nature of the service requested, we may collect the following categories of information.",
    ],
    subsections: [
      {
        heading: "3.1 Personal Information",
        bullets: [
          "Full name",
          "Date of birth",
          "Contact number",
          "Email address",
          "Residential and correspondence address",
          "Occupation and employment details",
        ],
      },
      {
        heading: "3.2 Financial Information",
        bullets: [
          "Monthly and annual income",
          "Bank account statements",
          "Existing loan details",
          "Credit history and credit-related information",
          "Income Tax Returns",
          "Salary slips",
          "Financial statements",
          "Business turnover and financial obligations",
        ],
      },
      {
        heading: "3.3 Identity and Verification Information",
        intro: "Where lawfully required for a requested service, we may receive:",
        bullets: [
          "PAN details",
          "Permitted identity and address verification documents",
          "Photographs",
          "Business registration documents",
          "GST registration details",
          "Other relevant verification documents",
        ],
        note: "Aadhaar-related information, where applicable, shall be handled only through legally permitted methods.",
      },
      {
        heading: "3.4 Property Information",
        bullets: [
          "Property address and location",
          "Ownership documents",
          "Property valuation details",
          "Existing mortgage information",
          "Sale agreements and other relevant property records",
        ],
      },
      {
        heading: "3.5 Technical Information",
        intro:
          "When you access our website, certain technical information may be collected depending on the technologies used, including:",
        bullets: [
          "IP address",
          "Browser type",
          "Device information",
          "Website interaction data",
          "Cookies and session information",
          "Referral sources",
        ],
      },
    ],
  },
  {
    id: "collection-methods",
    number: "4",
    title: "Methods of Information Collection",
    paragraphs: ["Information may be collected through:"],
    bullets: [
      "Website enquiry forms",
      "Telephone conversations",
      "Emails and authorised messaging platforms",
      "Customer-submitted documents",
      "Personal meetings",
      "Authorised business associates",
      "Marketing and advertising campaigns",
      "Financial institutions and other authorised sources, where legally permitted",
    ],
    closingParagraphs: [
      "We aim to collect information that is relevant and reasonably necessary for the requested service.",
    ],
  },
  {
    id: "purpose",
    number: "5",
    title: "Purpose of Information Collection",
    paragraphs: ["Personal information may be processed for the following purposes:"],
    bullets: [
      "Responding to customer enquiries.",
      "Understanding financial and real estate requirements.",
      "Conducting preliminary eligibility assessments.",
      "Identifying suitable financial institutions and service providers.",
      "Facilitating loan applications and documentation.",
      "Coordinating property-related services.",
      "Communicating application status and service updates.",
      "Maintaining customer service records.",
      "Preventing fraud and unauthorised activities.",
      "Complying with applicable legal and regulatory obligations.",
      "Improving website functionality and customer experience.",
      "Sending promotional communications where permitted.",
    ],
  },
  {
    id: "consent",
    number: "6",
    title: "Consent and Lawful Processing",
    paragraphs: [
      "Where consent is required, we shall seek consent for specified purposes before processing personal information.",
      "Customers may withdraw their consent through our designated communication channels.",
      "Withdrawal of consent may affect our ability to continue providing certain services. It shall not affect the lawfulness of processing undertaken before such withdrawal.",
      "Information may also be processed where otherwise permitted or required under applicable law.",
    ],
  },
  {
    id: "sharing",
    number: "7",
    title: "Sharing and Disclosure of Information",
    paragraphs: [
      "Personal information may be disclosed, where necessary and lawfully permitted, to:",
    ],
    bullets: [
      "Banks and financial institutions.",
      "Non-Banking Financial Companies (NBFCs).",
      "Authorised financial service providers.",
      "Credit assessment and verification service providers.",
      "Relevant property developers and real estate service providers.",
      "Technology and communication service providers.",
      "Professional advisers and legal representatives.",
      "Government, judicial, and regulatory authorities.",
    ],
    closingParagraphs: [
      "Such disclosure shall be limited to legitimate service-related purposes, applicable consent, contractual requirements, or legal obligations.",
      "Personal information shall not be sold or disclosed for unrelated commercial purposes without an appropriate lawful basis.",
    ],
  },
  {
    id: "credit-assessment",
    number: "8",
    title: "Credit Assessment and Financial Verification",
    paragraphs: [
      "Financial institutions may conduct independent credit assessments, verification procedures, and eligibility checks in accordance with their policies and applicable laws.",
      "Any credit bureau enquiry shall be undertaken by an appropriately authorised entity with the required consent or other lawful authorisation.",
      "YouWe Group does not independently determine credit bureau scores or guarantee the outcome of any credit assessment.",
    ],
  },
  {
    id: "data-security",
    number: "9",
    title: "Data Security",
    paragraphs: [
      "We shall take reasonable technical and organisational measures to protect personal information against:",
    ],
    bullets: [
      "Unauthorised access.",
      "Accidental loss.",
      "Unlawful disclosure.",
      "Unauthorised modification.",
      "Misuse or destruction.",
    ],
    closingParagraphs: [
      "However, no electronic transmission or storage system can be guaranteed to be completely secure.",
      "Customers are advised to share confidential documents only through verified and authorised communication channels.",
      "Where required by applicable law, relevant authorities and affected individuals shall be notified of personal data breaches.",
    ],
  },
  {
    id: "cookies",
    number: "10",
    title: "Cookies and Website Analytics",
    paragraphs: [
      "Our website may use cookies and similar technologies to support website functionality, remember user preferences, analyse website performance, and improve customer experience.",
      "Where applicable, users may manage cookie preferences through browser settings or available website consent controls.",
      "Disabling certain cookies may affect website functionality.",
      "Non-essential tracking technologies shall be subject to applicable consent requirements.",
    ],
  },
  {
    id: "data-retention",
    number: "11",
    title: "Data Retention",
    paragraphs: [
      "Personal information shall be retained only for as long as reasonably necessary to fulfil the purpose for which it was collected, provide requested services, resolve disputes, prevent fraud, or comply with applicable legal and contractual obligations.",
      "Information that is no longer required shall be deleted, anonymised, or otherwise handled in accordance with applicable law.",
    ],
  },
  {
    id: "customer-rights",
    number: "12",
    title: "Customer Rights",
    paragraphs: ["Subject to applicable laws, individuals may have the right to:"],
    bullets: [
      "Obtain information regarding the processing of their personal data.",
      "Request correction or updating of inaccurate information.",
      "Request erasure of personal information.",
      "Withdraw consent.",
      "Raise grievances concerning personal data processing.",
      "Nominate another individual to exercise applicable rights in legally recognised circumstances.",
    ],
    closingParagraphs: [
      "Requests may be subject to identity verification and lawful retention requirements.",
    ],
  },
  {
    id: "marketing",
    number: "13",
    title: "Marketing and Promotional Communication",
    paragraphs: [
      "We may communicate information regarding relevant financial products, real estate opportunities, company updates, and promotional offers where permitted.",
      "Customers may request to stop receiving promotional communications through the designated communication channels.",
      "Essential service-related communications may continue where necessary to fulfil an existing request or legal obligation.",
    ],
  },
  {
    id: "third-party",
    number: "14",
    title: "Third-Party Websites and Services",
    paragraphs: [
      "Our website may contain links to external websites, financial institutions, or other third-party platforms.",
      "YouWe Group is not responsible for the independent privacy practices of such third parties.",
      "Customers are encouraged to review the privacy policies of external platforms before providing personal information.",
    ],
  },
  {
    id: "childrens-privacy",
    number: "15",
    title: "Children's Privacy",
    paragraphs: [
      "Our financial and real estate enquiry services are primarily intended for individuals aged 18 years and above.",
      "We do not knowingly collect children's personal information except where necessary for a legitimate service and permitted under applicable law, including any required parental or guardian consent.",
    ],
  },
  {
    id: "cross-border",
    number: "16",
    title: "Cross-Border Processing",
    paragraphs: [
      "Where technology or service providers process information outside India, such processing shall be subject to applicable legal requirements and restrictions.",
    ],
  },
  {
    id: "grievance",
    number: "17",
    title: "Grievance Redressal",
    paragraphs: [
      "Individuals may raise privacy-related concerns, complaints, or requests regarding their personal information through our designated grievance communication channel.",
      "We shall endeavour to address such requests within a reasonable period and applicable statutory timelines.",
      "Where applicable, individuals may approach the competent authority after exhausting the available grievance redressal process.",
    ],
  },
  {
    id: "changes",
    number: "18",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "YouWe Group reserves the right to update this Privacy Policy to reflect changes in business operations, technology, or applicable legal requirements.",
      "The revised policy shall be published on our website with an updated revision date. Additional notice or consent shall be obtained where legally required.",
    ],
  },
];

export default function PrivacyPolicy() {
  const [isTocOpen, setIsTocOpen] = useState(false);

  return (
    <main className="bg-[#F7F8F4] text-gray-800 overflow-x-clip">
      {/* HERO SECTION */}
      <section className="bg-[#123E32] text-white py-12 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            <div className="min-w-0 lg:col-span-8">
              <Reveal>
                <p className="text-[#C6A45A] uppercase tracking-[3px] text-xs sm:text-sm font-semibold mb-4">
                  YouWe Group | Finance & Real Estate
                </p>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5">
                  Privacy{" "}
                  <span className="text-[#C6A45A]">Policy</span>
                </h1>

                <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                  We are committed to handling personal information responsibly
                  and transparently across our financial facilitation and real
                  estate services.
                </p>

                <div className="flex flex-wrap gap-2.5 sm:gap-4 mt-6 text-xs sm:text-sm text-gray-300">
                  <span className="bg-white/10 border border-white/15 px-3 py-1.5 sm:px-3.5 rounded-full">
                    <strong className="text-[#C6A45A] font-semibold">
                      Effective Date:
                    </strong>{" "}
                    15 November 2026
                  </span>
                  <span className="bg-white/10 border border-white/15 px-3 py-1.5 sm:px-3.5 rounded-full">
                    <strong className="text-[#C6A45A] font-semibold">
                      Last Updated:
                    </strong>{" "}
                    15 November 2026
                  </span>
                </div>
              </Reveal>
            </div>

            <div className="min-w-0 lg:col-span-4">
              <ScrollGlide offset={24}>
                <div className="bg-white/10 border border-[#C6A45A]/30 rounded-2xl p-5 sm:p-8 backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#C6A45A] text-[#123E32] flex items-center justify-center mb-5">
                    <ShieldCheck size={26} />
                  </div>

                  <h2 className="text-xl font-bold text-white mb-2">
                    Responsible Data Handling
                  </h2>

                  <p className="text-gray-200 text-sm leading-relaxed">
                    Guided by applicable Indian laws including the Digital
                    Personal Data Protection Act, 2023, to the extent in force.
                  </p>
                </div>
              </ScrollGlide>
            </div>
          </div>
        </div>
      </section>

      {/* POLICY CONTENT */}
      <section className="py-10 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
            {/* Quick Navigation Sidebar (Collapsible on Mobile, Sticky on Desktop) */}
            <aside className="min-w-0 lg:col-span-4 lg:sticky lg:top-24 bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm">
              <button
                type="button"
                onClick={() => setIsTocOpen((prev) => !prev)}
                aria-expanded={isTocOpen}
                className="w-full flex items-center justify-between text-left lg:pointer-events-none"
              >
                <div>
                  <p className="text-[#C6A45A] uppercase tracking-widest text-xs font-semibold mb-1">
                    Contents
                  </p>
                  <h2 className="text-base sm:text-lg font-bold text-[#123E32]">
                    Policy Sections (1–19)
                  </h2>
                </div>
                <ChevronDown
                  size={20}
                  className={`text-[#123E32] shrink-0 transition-transform duration-300 lg:hidden ${
                    isTocOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <nav
                aria-label="Privacy Policy sections"
                className={`${isTocOpen ? "block mt-4" : "hidden"} lg:block lg:mt-4`}
              >
                <ul className="space-y-1.5 max-h-[55vh] lg:max-h-[60vh] overflow-y-auto pr-1 text-sm">
                  {policySections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        onClick={() => setIsTocOpen(false)}
                        className="flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg text-gray-600 hover:text-[#123E32] hover:bg-[#F7F8F4] transition"
                      >
                        <span className="text-xs font-bold text-[#C6A45A] w-5 shrink-0 pt-0.5">
                          {sec.number}.
                        </span>
                        <span className="min-w-0 break-words">{sec.title}</span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#contact-information"
                      onClick={() => setIsTocOpen(false)}
                      className="flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg text-gray-600 hover:text-[#123E32] hover:bg-[#F7F8F4] transition"
                    >
                      <span className="text-xs font-bold text-[#C6A45A] w-5 shrink-0 pt-0.5">
                        19.
                      </span>
                      <span className="min-w-0 break-words">
                        Contact Information
                      </span>
                    </a>
                  </li>
                </ul>
              </nav>
            </aside>

            {/* Sections 1 - 19 */}
            <div className="min-w-0 lg:col-span-8 space-y-5 sm:space-y-6">
              {policySections.map((section) => (
                <Reveal key={section.id}>
                  <article
                    id={section.id}
                    className="scroll-mt-24 sm:scroll-mt-28 bg-white rounded-2xl p-5 sm:p-8 border border-gray-200 shadow-sm break-words"
                  >
                    <h2 className="text-lg sm:text-2xl font-bold text-[#123E32] mb-3 sm:mb-4 flex items-start gap-2.5 sm:gap-3">
                      <span className="text-[#C6A45A] shrink-0">
                        {section.number}.
                      </span>
                      <span className="min-w-0">{section.title}</span>
                    </h2>

                    <div className="space-y-3 text-gray-600 text-sm sm:text-base leading-relaxed">
                      {section.paragraphs?.map((para) => (
                        <p key={para}>{para}</p>
                      ))}

                      {section.bullets && (
                        <ul className="space-y-2.5 pt-1">
                          {section.bullets.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-gray-700"
                            >
                              <CheckCircle2
                                size={17}
                                className="text-[#C6A45A] mt-1 shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.subsections && (
                        <div className="space-y-4 sm:space-y-5 pt-2">
                          {section.subsections.map((sub) => (
                            <div
                              key={sub.heading}
                              className="bg-[#F7F8F4] rounded-xl p-4 sm:p-5 border border-gray-100"
                            >
                              <h3 className="text-base sm:text-lg font-bold text-[#123E32] mb-2.5">
                                {sub.heading}
                              </h3>

                              {sub.intro && (
                                <p className="text-gray-600 text-sm mb-3">
                                  {sub.intro}
                                </p>
                              )}

                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {sub.bullets.map((bullet) => (
                                  <li
                                    key={bullet}
                                    className="flex items-start gap-2 text-sm text-gray-700"
                                  >
                                    <CheckCircle2
                                      size={16}
                                      className="text-[#C6A45A] mt-0.5 shrink-0"
                                    />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>

                              {sub.note && (
                                <p className="text-xs sm:text-sm text-gray-500 mt-3 italic">
                                  {sub.note}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {section.closingParagraphs?.map((para) => (
                        <p key={para} className="pt-1">
                          {para}
                        </p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}

              {/* Section 19: Contact Information */}
              <Reveal>
                <article
                  id="contact-information"
                  className="scroll-mt-24 sm:scroll-mt-28 bg-[#123E32] text-white rounded-2xl p-5 sm:p-8 md:p-10 shadow-md break-words"
                >
                  <h2 className="text-lg sm:text-2xl font-bold mb-4 flex items-start gap-2.5 sm:gap-3">
                    <span className="text-[#C6A45A] shrink-0">19.</span>
                    <span className="min-w-0">Contact Information</span>
                  </h2>

                  <p className="text-gray-200 text-sm sm:text-base leading-relaxed mb-5 sm:mb-6">
                    For questions, concerns, consent withdrawal, or requests
                    relating to this Privacy Policy, please contact:
                  </p>

                  <div className="bg-white/10 border border-white/15 rounded-xl p-4 sm:p-6 space-y-3 text-sm sm:text-base">
                    <p className="text-base sm:text-lg font-bold text-[#C6A45A]">
                      {siteConfig.siteName}
                    </p>
                    <p className="text-gray-200">Finance & Real Estate Services</p>

                    <div className="flex items-start gap-3 text-gray-200 pt-1">
                      <MapPin size={18} className="text-[#C6A45A] shrink-0 mt-0.5" />
                      <span className="min-w-0">Gurugram, Haryana, India</span>
                    </div>

                    <div className="flex items-start gap-3 text-gray-200">
                      <Globe size={18} className="text-[#C6A45A] shrink-0 mt-0.5" />
                      <a
                        href="https://www.youwegroup.online"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-0 hover:text-[#C6A45A] transition break-all"
                      >
                        https://www.youwegroup.online
                      </a>
                    </div>

                    <div className="flex items-start gap-3 text-gray-200">
                      <Mail size={18} className="text-[#C6A45A] shrink-0 mt-0.5" />
                      <a
                        href={`mailto:${siteConfig.contactEmail}`}
                        className="min-w-0 hover:text-[#C6A45A] transition break-all"
                      >
                        {siteConfig.contactEmail}
                      </a>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs sm:text-sm text-gray-300">
                      © {siteConfig.siteName}. All Rights Reserved.
                    </p>

                    <Link
                      to="/contact-us"
                      className="inline-flex items-center gap-2 bg-[#C6A45A] text-[#123E32] px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-white transition w-full sm:w-auto justify-center"
                    >
                      Contact Us
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
