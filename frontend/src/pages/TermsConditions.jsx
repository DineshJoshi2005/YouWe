import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  CheckCircle2,
  Mail,
  Phone,
  Globe,
  MapPin,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { Reveal, ScrollGlide } from "../components/MotionPrimitives";

const termsSections = [
  {
    id: "introduction",
    number: "1",
    title: "Introduction and Acceptance",
    paragraphs: [
      "Welcome to YouWe Group.",
      "These Terms and Conditions govern the access, use, and engagement of our website, financial facilitation services, real estate assistance, consultancy services, and associated business activities.",
      "By accessing our website or requesting our services, you agree to the applicable provisions of these Terms and Conditions.",
      "Any separately executed service agreement shall govern the specific engagement, subject to applicable law.",
    ],
  },
  {
    id: "definitions",
    number: "2",
    title: "Definitions",
    paragraphs: ["For the purpose of these Terms and Conditions:"],
    definitions: [
      { label: "Company", text: "Refers to YouWe Group." },
      {
        label: "Customer",
        text: "Refers to any individual, organisation, business, or entity requesting or using our services.",
      },
      {
        label: "Financial Institution",
        text: "Refers to a bank, NBFC, or other eligible financial service provider.",
      },
      {
        label: "Services",
        text: "Refers to financial facilitation, consultancy, documentation assistance, real estate assistance, and associated services.",
      },
      {
        label: "Website",
        text: "Refers to the official online platforms operated by YouWe Group.",
      },
    ],
  },
  {
    id: "nature-of-business",
    number: "3",
    title: "Nature of Business",
    paragraphs: [
      "YouWe Group operates as a financial services facilitator, consultancy firm, and real estate service provider within the scope of its lawful business activities.",
      "Our role may include understanding customer requirements, identifying suitable financing opportunities, coordinating documentation, facilitating communication, and assisting customers throughout the relevant service process.",
      "YouWe Group is not a bank or NBFC and does not independently sanction or disburse loans.",
      "Nothing on our website shall be interpreted as a representation that YouWe Group possesses a regulatory licence or authorisation unless expressly stated and verifiable.",
    ],
  },
  {
    id: "scope-of-services",
    number: "4",
    title: "Scope of Services",
    paragraphs: ["Our services may include assistance relating to:"],
    bullets: [
      "Home Loans",
      "Personal Loans",
      "Business Loans",
      "Loan Against Property",
      "Overdraft and Cash Credit Facilities",
      "Machinery and Equipment Financing",
      "Educational Loans",
      "Project Funding",
      "Real Estate Funding",
      "Working Capital Solutions",
      "Residential and Commercial Property Services",
    ],
    closingParagraphs: [
      "Service availability is subject to customer eligibility, geographical coverage, applicable regulations, and the policies of relevant service providers.",
    ],
  },
  {
    id: "customer-eligibility",
    number: "5",
    title: "Customer Eligibility",
    paragraphs: ["Customers requesting services must:"],
    bullets: [
      "Be legally competent to enter into a contract.",
      "Provide accurate and complete information.",
      "Possess necessary authorisation where acting on behalf of another individual or business.",
      "Comply with applicable legal and regulatory requirements.",
      "Provide genuine and valid supporting documents.",
    ],
    closingParagraphs: [
      "YouWe Group may decline or discontinue a service request where eligibility requirements are not satisfied or where unlawful activity is reasonably suspected.",
    ],
  },
  {
    id: "loan-approval",
    number: "6",
    title: "Loan Approval and Disbursement",
    paragraphs: [
      "All financing applications are subject to independent assessment by the respective financial institution.",
      "The final decision regarding the following matters rests with the concerned lender:",
    ],
    bullets: [
      "Loan eligibility",
      "Sanction amount",
      "Interest rate",
      "Loan tenure",
      "Processing charges",
      "Security and collateral requirements",
      "Repayment conditions",
      "Disbursement",
    ],
    closingParagraphs: [
      "YouWe Group does not guarantee loan approval, a particular sanction amount, interest rate, or disbursement timeline.",
      "Preliminary eligibility assessments and indicative offers shall not constitute a binding loan sanction.",
    ],
  },
  {
    id: "customer-responsibilities",
    number: "7",
    title: "Customer Responsibilities",
    paragraphs: ["Customers agree to:"],
    bullets: [
      "Provide genuine, accurate, and updated information.",
      "Submit authentic and legally valid documents.",
      "Disclose existing loans and relevant financial obligations.",
      "Communicate material changes in their financial circumstances.",
      "Cooperate with reasonable verification requirements.",
      "Review all financial and contractual documents before acceptance.",
      "Fulfil valid payment obligations under agreed service arrangements.",
    ],
    closingParagraphs: [
      "Customers remain responsible for the accuracy of information and documents submitted by them.",
    ],
  },
  {
    id: "documentation",
    number: "8",
    title: "Documentation and Verification",
    paragraphs: [
      "Documents submitted by customers may be reviewed for preliminary assessment and forwarded to relevant authorised institutions where necessary.",
      "Financial institutions may independently verify customer identity, employment, business activities, income, credit history, and property ownership.",
      "YouWe Group reserves the right to suspend assistance where documents appear incomplete, inconsistent, misleading, or fraudulent.",
    ],
  },
  {
    id: "consultancy-charges",
    number: "9",
    title: "Consultancy and Service Charges",
    paragraphs: [
      "Depending on the nature and scope of the engagement, YouWe Group may charge consultancy or facilitation fees where legally permissible.",
      "Any applicable charges shall be communicated transparently and agreed upon before the relevant paid service is undertaken.",
      "The applicable fee, payment milestone, scope of work, and refund conditions may be documented through a separate service agreement or written confirmation.",
      "Customers shall not be required to pay undisclosed or unauthorised charges.",
      "Where YouWe Group acts under a regulated lending arrangement, applicable restrictions on charging borrowers and receiving remuneration shall prevail.",
    ],
  },
  {
    id: "lender-charges",
    number: "10",
    title: "Lender Charges and Financial Obligations",
    paragraphs: ["Financial institutions may impose charges including:"],
    bullets: [
      "Loan processing fees",
      "Legal and technical verification charges",
      "Valuation charges",
      "Documentation charges",
      "Applicable statutory charges",
      "Other charges permitted under applicable law",
    ],
    closingParagraphs: [
      "Such charges are governed by the lender's official documents and applicable regulations.",
      "Customers are advised to review the sanction letter, Key Facts Statement where applicable, and loan agreement before accepting any financing facility.",
    ],
  },
  {
    id: "payment-terms",
    number: "11",
    title: "Payment Terms",
    paragraphs: [
      "Customers shall make payments only through officially communicated and authorised payment channels.",
      "Customers should obtain an appropriate acknowledgement, invoice, or receipt for payments made to YouWe Group.",
      "Loan disbursements and repayments shall follow the respective lender's authorised procedures and applicable regulatory requirements.",
      "YouWe Group shall not request customers to route loan repayments through unauthorised personal accounts.",
    ],
  },
  {
    id: "cancellation-refund",
    number: "12",
    title: "Cancellation and Refund",
    paragraphs: [
      "Customers may request cancellation or withdrawal of a service by contacting our official support channels.",
      "Refund eligibility, where applicable, shall depend on:",
    ],
    bullets: [
      "The agreed scope of service.",
      "The stage of service completion.",
      "Services already performed.",
      "Valid and disclosed third-party expenses.",
      "Applicable contractual provisions.",
      "Applicable consumer protection and other legal requirements.",
    ],
    closingParagraphs: [
      "No provision of these Terms shall restrict a customer's statutory right to a refund or other legally available remedy.",
    ],
  },
  {
    id: "credit-score",
    number: "13",
    title: "Credit Score and Financial Assessment",
    paragraphs: [
      "Credit scores and credit reports are generated and maintained by authorised credit information companies.",
      "YouWe Group does not control credit scores, remove genuine adverse credit records, or guarantee improvements in credit ratings.",
      "Any guidance relating to credit eligibility is preliminary and subject to independent lender assessment.",
    ],
  },
  {
    id: "real-estate",
    number: "14",
    title: "Real Estate Services",
    paragraphs: [
      "YouWe Group may assist customers in identifying residential and commercial property opportunities and coordinating with relevant property service providers.",
      "All real estate activities shall be undertaken subject to applicable legal and registration requirements, including the Real Estate (Regulation and Development) Act, 2016, where applicable.",
      "Customers are advised to independently verify:",
    ],
    bullets: [
      "Property ownership and title.",
      "Project approvals.",
      "RERA registration, where applicable.",
      "Encumbrances and outstanding liabilities.",
      "Builder or developer credentials.",
      "Sale agreement and possession terms.",
    ],
    closingParagraphs: [
      "Property prices, availability, appreciation, and possession timelines may change.",
      "YouWe Group does not guarantee property appreciation, rental income, or investment returns.",
    ],
  },
  {
    id: "third-party",
    number: "15",
    title: "Third-Party Financial Institutions and Service Providers",
    paragraphs: [
      "YouWe Group may coordinate with independent banks, NBFCs, developers, and other service providers.",
      "Such entities operate under their respective policies, contractual terms, and regulatory obligations.",
      "YouWe Group shall not be responsible for independent third-party decisions or actions beyond its reasonable control, except to the extent that liability arises from its own conduct or applicable law.",
    ],
  },
  {
    id: "referrals",
    number: "16",
    title: "Referral and Business Associate Arrangements",
    paragraphs: [
      "YouWe Group may engage with referral partners, sourcing associates, and other business associates.",
      "The rights, responsibilities, remuneration, confidentiality obligations, and other commercial conditions of such arrangements shall be governed by separately agreed written terms.",
      "Business associates are not authorised to make unauthorised commitments, collect undisclosed charges, or guarantee loan approvals on behalf of YouWe Group.",
    ],
  },
  {
    id: "privacy-confidentiality",
    number: "17",
    title: "Privacy and Confidentiality",
    paragraphs: [
      "Personal and financial information shall be handled in accordance with our Privacy Policy and applicable laws.",
      "Customers are advised not to disclose confidential authentication credentials, banking passwords, ATM PINs, UPI PINs, or CVVs to any representative.",
    ],
    hasPrivacyLink: true,
  },
  {
    id: "intellectual-property",
    number: "18",
    title: "Intellectual Property Rights",
    paragraphs: [
      "The original content, branding, logos, graphics, designs, and other proprietary materials belonging to YouWe Group are protected under applicable intellectual property laws.",
      "Unauthorised reproduction, modification, commercial distribution, or misuse of such materials is prohibited.",
      "Third-party trademarks and materials remain the property of their respective owners.",
    ],
  },
  {
    id: "prohibited-activities",
    number: "19",
    title: "Prohibited Activities",
    paragraphs: ["Users shall not:"],
    bullets: [
      "Submit forged or fraudulent documents.",
      "Provide false or misleading information.",
      "Impersonate another person or organisation.",
      "Engage in money laundering or other unlawful activities.",
      "Attempt unauthorised access to company systems.",
      "Misuse company branding or customer information.",
      "Interfere with website functionality or security.",
      "Use our services for unlawful purposes.",
    ],
    closingParagraphs: [
      "YouWe Group may restrict access, discontinue services, or report suspected unlawful activities to competent authorities where appropriate.",
    ],
  },
  {
    id: "website-disclaimer",
    number: "20",
    title: "Website Information and Disclaimer",
    paragraphs: [
      "Information available on our website is provided for general informational and service-related purposes.",
      "Illustrative interest rates, EMI calculations, eligibility estimates, and financial examples do not constitute binding offers.",
      "Customers should independently assess the suitability of financial products and seek qualified professional advice where necessary.",
      "Nothing on this website constitutes regulated investment advice unless provided through an appropriately authorised professional or entity.",
    ],
  },
  {
    id: "limitation-of-liability",
    number: "21",
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, YouWe Group shall not be liable for losses arising solely from:",
    ],
    bullets: [
      "Independent lender decisions.",
      "Changes in financial institution policies.",
      "Market fluctuations.",
      "Incorrect information supplied by customers.",
      "Independent third-party actions beyond our reasonable control.",
      "Events beyond our reasonable control.",
    ],
    closingParagraphs: [
      "Nothing in these Terms excludes or limits liability for fraud, wilful misconduct, or any liability that cannot lawfully be excluded.",
    ],
  },
  {
    id: "force-majeure",
    number: "22",
    title: "Force Majeure",
    paragraphs: [
      "YouWe Group shall not be responsible for delays caused by circumstances beyond its reasonable control, including natural disasters, government restrictions, major technological disruptions, or other extraordinary events.",
      "This provision shall remain subject to applicable legal obligations.",
    ],
  },
  {
    id: "suspension-termination",
    number: "23",
    title: "Suspension and Termination",
    paragraphs: ["YouWe Group may suspend or discontinue services where:"],
    bullets: [
      "A customer violates these Terms.",
      "Fraudulent activity is reasonably suspected.",
      "Required information is not provided.",
      "Continuing the engagement would violate applicable law.",
      "A material contractual obligation remains unfulfilled.",
    ],
    closingParagraphs: [
      "Termination shall not affect rights and obligations that lawfully accrued before termination.",
    ],
  },
  {
    id: "grievance-redressal",
    number: "24",
    title: "Grievance Redressal",
    paragraphs: [
      "Customers may submit complaints or service-related concerns through our official communication channels.",
      "Complaints shall be reviewed in accordance with their nature, applicable contractual obligations, and relevant legal requirements.",
      "Complaints relating to lender-specific decisions may also be submitted directly to the concerned financial institution.",
      "Customers retain their right to approach competent consumer forums, regulatory authorities, or other legally available grievance mechanisms.",
    ],
  },
  {
    id: "governing-law",
    number: "25",
    title: "Governing Law and Jurisdiction",
    paragraphs: [
      "These Terms and Conditions shall be governed by the applicable laws of India.",
      "The parties shall endeavour to resolve disputes through mutual discussion and amicable settlement.",
      "Subject to mandatory statutory jurisdiction and consumer protection rights, disputes may be referred to competent courts having jurisdiction in Gurugram, Haryana.",
    ],
  },
  {
    id: "severability",
    number: "26",
    title: "Severability",
    paragraphs: [
      "If any provision of these Terms is determined to be invalid or unenforceable, the remaining provisions shall continue to apply to the extent permitted by law.",
    ],
  },
  {
    id: "amendments",
    number: "27",
    title: "Amendments to Terms and Conditions",
    paragraphs: [
      "YouWe Group reserves the right to revise these Terms and Conditions in response to changes in business operations, legal requirements, or service policies.",
      "Updated Terms shall be published on our official website.",
      "Material changes affecting existing contractual arrangements shall be subject to applicable notice, consent, and contractual requirements.",
    ],
  },
];

export default function TermsConditions() {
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
                  Terms &{" "}
                  <span className="text-[#C6A45A]">Conditions</span>
                </h1>

                <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                  These Terms and Conditions govern your access, use, and
                  engagement with YouWe Group across our website, financial
                  facilitation services, and real estate assistance.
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
                    <FileText size={26} />
                  </div>

                  <h2 className="text-xl font-bold text-white mb-2">
                    Clear Service Terms
                  </h2>

                  <p className="text-gray-200 text-sm leading-relaxed">
                    Committed to transparency, customer responsibilities, and
                    compliant financial & real estate facilitation in India.
                  </p>
                </div>
              </ScrollGlide>
            </div>
          </div>
        </div>
      </section>

      {/* TERMS CONTENT */}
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
                    Terms Sections (1–28)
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
                aria-label="Terms and Conditions sections"
                className={`${isTocOpen ? "block mt-4" : "hidden"} lg:block lg:mt-4`}
              >
                <ul className="space-y-1.5 max-h-[55vh] lg:max-h-[60vh] overflow-y-auto pr-1 text-sm">
                  {termsSections.map((sec) => (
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
                        28.
                      </span>
                      <span className="min-w-0 break-words">
                        Contact Information
                      </span>
                    </a>
                  </li>
                </ul>
              </nav>
            </aside>

            {/* Sections 1 - 28 */}
            <div className="min-w-0 lg:col-span-8 space-y-5 sm:space-y-6">
              {termsSections.map((section) => (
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

                      {section.definitions && (
                        <ul className="space-y-2.5 pt-1">
                          {section.definitions.map((def) => (
                            <li
                              key={def.label}
                              className="flex items-start gap-2.5 text-gray-700"
                            >
                              <CheckCircle2
                                size={17}
                                className="text-[#C6A45A] mt-1 shrink-0"
                              />
                              <span>
                                <strong className="text-[#123E32]">
                                  {def.label}:
                                </strong>{" "}
                                {def.text}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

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

                      {section.hasPrivacyLink && (
                        <p className="pt-1">
                          <Link
                            to="/privacy-policy"
                            className="inline-flex items-center gap-1.5 text-[#123E32] font-semibold underline hover:text-[#C6A45A] transition"
                          >
                            Read our Privacy Policy
                            <ArrowRight size={15} />
                          </Link>
                        </p>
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

              {/* Section 28: Contact Information */}
              <Reveal>
                <article
                  id="contact-information"
                  className="scroll-mt-24 sm:scroll-mt-28 bg-[#123E32] text-white rounded-2xl p-5 sm:p-8 md:p-10 shadow-md break-words"
                >
                  <h2 className="text-lg sm:text-2xl font-bold mb-4 flex items-start gap-2.5 sm:gap-3">
                    <span className="text-[#C6A45A] shrink-0">28.</span>
                    <span className="min-w-0">Contact Information</span>
                  </h2>

                  <p className="text-gray-200 text-sm sm:text-base leading-relaxed mb-5 sm:mb-6">
                    For enquiries, complaints, or clarification regarding these
                    Terms and Conditions, please contact:
                  </p>

                  <div className="bg-white/10 border border-white/15 rounded-xl p-4 sm:p-6 space-y-3 text-sm sm:text-base">
                    <p className="text-base sm:text-lg font-bold text-[#C6A45A]">
                      {siteConfig.siteName}
                    </p>
                    <p className="text-gray-200">
                      Finance & Real Estate Services
                    </p>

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

                    <div className="flex items-start gap-3 text-gray-200">
                      <Phone size={18} className="text-[#C6A45A] shrink-0 mt-0.5" />
                      <a
                        href={`tel:${siteConfig.contactPhone}`}
                        className="min-w-0 hover:text-[#C6A45A] transition break-all"
                      >
                        {siteConfig.contactPhone}
                      </a>
                    </div>
                  </div>

                  <p className="text-[#C6A45A] font-semibold text-sm sm:text-base mt-6">
                    YouWe Group — Committed to Transparency, Trust and
                    Professional Excellence.
                  </p>

                  <div className="mt-5 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
