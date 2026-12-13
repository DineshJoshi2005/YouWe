import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Search,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { Reveal, ScrollGlide } from "../components/MotionPrimitives";

const faqCategories = [
  {
    id: "general",
    code: "A",
    title: "General Information",
    items: [
      {
        number: 1,
        question: "What is YouWe Group?",
        paragraphs: [
          "YouWe Group is a Gurugram-based financial and real estate services firm committed to helping individuals, professionals, entrepreneurs, and businesses identify suitable financial and property solutions through professional guidance and personalised assistance.",
        ],
      },
      {
        number: 2,
        question: "What services does YouWe Group offer?",
        paragraphs: [
          "We provide assistance across various financial and real estate services, including:",
        ],
        bullets: [
          "Home Loans",
          "Loan Against Property (LAP)",
          "Personal Loans",
          "Business Loans",
          "Overdraft and Cash Credit Facilities",
          "Machinery and Equipment Loans",
          "Educational Loans",
          "Project Funding",
          "Real Estate Funding",
          "Purchase Order and Invoice-Based Funding",
          "Residential and Commercial Property Assistance",
        ],
        closingNote:
          "Availability is subject to the respective service provider's policies.",
      },
      {
        number: 3,
        question: "Is YouWe Group a bank or an NBFC?",
        paragraphs: [
          "No. YouWe Group operates as a financial services facilitator and consultancy firm. We assist customers in identifying suitable financing opportunities. Loans are sanctioned and disbursed by the respective banks, NBFCs, or other eligible financial institutions.",
        ],
      },
      {
        number: 4,
        question: "Where does YouWe Group operate?",
        paragraphs: [
          "YouWe Group is based in Gurugram, Haryana. Service availability across other locations depends on customer requirements, property location, and the geographical coverage of the respective financial institutions.",
        ],
      },
      {
        number: 5,
        question: "Why should I choose YouWe Group?",
        paragraphs: [
          "Our approach focuses on understanding individual customer requirements, identifying suitable financial solutions, simplifying documentation, maintaining transparent communication, and providing assistance throughout the application process.",
        ],
      },
    ],
  },
  {
    id: "eligibility",
    code: "B",
    title: "Loan Application and Eligibility",
    items: [
      {
        number: 6,
        question: "How can I apply for a loan through YouWe Group?",
        paragraphs: [
          "You can submit an enquiry through our official website or contact our team directly. Our representatives will understand your financial requirements, assess your preliminary profile, and assist you with the relevant application process.",
        ],
      },
      {
        number: 7,
        question: "What are the basic eligibility criteria for a loan?",
        paragraphs: ["Loan eligibility generally depends on:"],
        bullets: [
          "Applicant's age and employment status",
          "Monthly or annual income",
          "Credit score and repayment history",
          "Existing financial obligations",
          "Business vintage and turnover, where applicable",
          "Banking transactions",
          "Property or collateral details, where applicable",
        ],
        closingNote: "Eligibility criteria vary across financial institutions.",
      },
      {
        number: 8,
        question: "Can salaried and self-employed individuals apply?",
        paragraphs: [
          "Yes. Salaried professionals, self-employed professionals, business owners, proprietors, partnership firms, and eligible companies may apply, subject to lender-specific requirements.",
        ],
      },
      {
        number: 9,
        question: "Can I get a loan with a low CIBIL score?",
        paragraphs: [
          "A low credit score may affect your eligibility. However, depending on your income, repayment capacity, collateral, and overall financial profile, alternative financing options may be explored. Approval is not guaranteed.",
        ],
      },
      {
        number: 10,
        question: "Does YouWe Group guarantee loan approval?",
        paragraphs: [
          "No. Loan approval, sanction amount, interest rate, tenure, and disbursement are entirely subject to the respective financial institution's assessment and approval.",
        ],
      },
      {
        number: 11,
        question: "How long does the loan approval process take?",
        paragraphs: [
          "Processing time depends on the type of loan, completeness of documentation, credit assessment, property verification, and lender policies. Our team assists in coordinating the process, but specific timelines cannot be guaranteed.",
        ],
      },
      {
        number: 12,
        question: "Can I apply if my previous loan application was rejected?",
        paragraphs: [
          "Yes. Our team may review the reasons for previous rejection and explore suitable alternatives, subject to your financial profile and lender eligibility.",
        ],
      },
    ],
  },
  {
    id: "home-lap",
    code: "C",
    title: "Home Loans and Loan Against Property",
    items: [
      {
        number: 13,
        question: "Can I get a home loan for an under-construction property?",
        paragraphs: [
          "Yes. Eligible customers may apply for financing for under-construction properties, subject to project approval, property documentation, construction status, and lender policies.",
        ],
      },
      {
        number: 14,
        question: "Can I get a loan for constructing my own house?",
        paragraphs: [
          "Yes. Home construction loans may be available for eligible applicants who own suitable residential land and possess the required legal and construction documents.",
        ],
      },
      {
        number: 15,
        question: "What is a home loan balance transfer?",
        paragraphs: [
          "A home loan balance transfer allows borrowers to transfer their existing outstanding home loan to another lender, potentially offering a better interest rate, revised tenure, or improved repayment terms.",
        ],
      },
      {
        number: 16,
        question: "Can I get a top-up loan on my existing home loan?",
        paragraphs: [
          "Yes. Eligible borrowers may obtain additional funding through a top-up loan, depending on their repayment history, property valuation, outstanding loan amount, income, and lender policies.",
        ],
      },
      {
        number: 17,
        question: "What is Loan Against Property?",
        paragraphs: [
          "Loan Against Property is a secured financing facility in which an eligible residential, commercial, or other acceptable property is mortgaged to a financial institution against funding.",
        ],
      },
      {
        number: 18,
        question: "Can I apply jointly with my spouse or family member?",
        paragraphs: [
          "Yes. Eligible co-applicants may be added to an application, subject to the relationship, ownership structure, income eligibility, and lender requirements.",
        ],
      },
      {
        number: 19,
        question: "How much funding can I receive against my property?",
        paragraphs: [
          "Funding depends on the property's assessed value, applicable Loan-to-Value ratio, repayment capacity, legal status, and lender policies.",
        ],
      },
    ],
  },
  {
    id: "business-loans",
    code: "D",
    title: "Business Loans and Working Capital",
    items: [
      {
        number: 20,
        question: "Can I get a business loan without collateral?",
        paragraphs: [
          "Yes. Unsecured business loan options may be available for eligible businesses based on their financial performance, credit history, banking transactions, turnover, and repayment capacity.",
        ],
      },
      {
        number: 21,
        question: "Do you assist with OD and CC facilities?",
        paragraphs: [
          "Yes. We assist eligible businesses in exploring Overdraft and Cash Credit facilities for working capital and operational requirements.",
        ],
      },
      {
        number: 22,
        question: "Can a newly established business apply for funding?",
        paragraphs: [
          "Funding options may be limited for newly established businesses. Eligibility depends on business vintage, promoter profile, financial performance, available collateral, and applicable lender policies.",
        ],
      },
      {
        number: 23,
        question: "Can I obtain funding against invoices or purchase orders?",
        paragraphs: [
          "Depending on the business profile and transaction details, suitable invoice financing, purchase order financing, and other working capital solutions may be explored through eligible financial institutions.",
        ],
      },
      {
        number: 24,
        question: "Do you provide machinery and equipment financing assistance?",
        paragraphs: [
          "Yes. We assist businesses in exploring suitable financing solutions for machinery purchases, equipment acquisition, business expansion, and operational requirements.",
        ],
      },
      {
        number: 25,
        question: "Can I apply for a business loan if I already have existing loans?",
        paragraphs: [
          "Yes. Existing loans do not automatically disqualify an applicant. Financial institutions assess total obligations, repayment capacity, business performance, and creditworthiness before making a decision.",
        ],
      },
    ],
  },
  {
    id: "documentation",
    code: "E",
    title: "Documentation and Financial Charges",
    items: [
      {
        number: 26,
        question: "What documents are required for a loan application?",
        paragraphs: ["Common documents may include:"],
        bullets: [
          "PAN Card and acceptable identity proof",
          "Address proof",
          "Recent photographs",
          "Bank statements",
          "Salary slips or income proof",
          "Income Tax Returns",
          "GST returns and business registration documents",
          "Financial statements",
          "Property documents, where applicable",
        ],
        closingNote:
          "Additional documents may be required depending on the product and lender.",
      },
      {
        number: 27,
        question: "Does submitting documents guarantee approval?",
        paragraphs: [
          "No. Submission of documents is part of the assessment process and does not constitute loan approval or a commitment to disbursement.",
        ],
      },
      {
        number: 28,
        question: "Are there any service charges?",
        paragraphs: [
          "Depending on the nature and scope of the service, applicable consultancy or facilitation charges may be communicated to the customer in advance. All such charges are subject to applicable law and relevant lender arrangements.",
        ],
      },
      {
        number: 29,
        question: "Who decides the interest rate and processing fees?",
        paragraphs: [
          "Interest rates, processing fees, repayment tenure, and other lending charges are determined by the respective financial institution.",
        ],
      },
      {
        number: 30,
        question: "Can I repay my loan before the agreed tenure?",
        paragraphs: [
          "Part-prepayment and foreclosure options depend on the loan agreement, applicable regulatory requirements, and lender policies.",
        ],
      },
    ],
  },
  {
    id: "real-estate",
    code: "F",
    title: "Real Estate Services",
    items: [
      {
        number: 31,
        question: "What types of properties do you assist with?",
        paragraphs: [
          "We assist customers in exploring residential and commercial property opportunities, including ready-to-move and under-construction properties, depending on availability and service coverage.",
        ],
      },
      {
        number: 32,
        question: "Do you assist with property financing?",
        paragraphs: [
          "Yes. Customers may receive assistance with suitable property financing options, subject to lender eligibility and property verification.",
        ],
      },
      {
        number: 33,
        question: "Does YouWe Group guarantee property appreciation or investment returns?",
        paragraphs: [
          "No. Property prices and investment returns are subject to market conditions and other external factors. Customers should independently evaluate all investment decisions.",
        ],
      },
      {
        number: 34,
        question: "Should I independently verify property documents?",
        paragraphs: [
          "Yes. Customers are advised to independently verify ownership, title, approvals, RERA registration where applicable, and other legal documents before entering into any property transaction.",
        ],
      },
    ],
  },
  {
    id: "privacy-support",
    code: "G",
    title: "Privacy, Security and Customer Support",
    items: [
      {
        number: 35,
        question: "How is my personal information used?",
        paragraphs: [
          "Personal information is used for legitimate service-related purposes, including customer communication, preliminary eligibility assessment, documentation, and application processing, as described in our Privacy Policy.",
        ],
      },
      {
        number: 36,
        question: "Will my documents be shared with financial institutions?",
        paragraphs: [
          "Relevant information may be shared with suitable financial institutions and authorised service providers where necessary, subject to applicable consent and legal requirements.",
        ],
      },
      {
        number: 37,
        question: "Will YouWe Group ask for my banking password or OTP?",
        paragraphs: [
          "Customers should never share banking passwords, ATM PINs, UPI PINs, CVVs, or confidential authentication credentials with any representative. Enter verification codes only through verified and authorised platforms where required.",
        ],
      },
      {
        number: 38,
        question: "Can I withdraw my loan application?",
        paragraphs: [
          "Yes. Customers may request withdrawal of their application, subject to the application stage, applicable lender policies, and any valid contractual obligations.",
        ],
      },
      {
        number: 39,
        question: "How can I raise a complaint?",
        paragraphs: [
          "Customers may contact YouWe Group through the official communication channels provided on our website. Complaints relating to a financial institution may also be raised directly with the respective institution.",
        ],
      },
      {
        number: 40,
        question: "How can I contact YouWe Group?",
        paragraphs: [
          "Visit our official website and navigate to the Contact Us section to submit your enquiry or connect with our team.",
        ],
      },
    ],
  },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openQuestion, setOpenQuestion] = useState(1);

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return faqCategories
      .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
      .map((cat) => {
        if (!query) return cat;

        const matchingItems = cat.items.filter((item) => {
          const textParts = [
            item.question,
            ...(item.paragraphs || []),
            ...(item.bullets || []),
            item.closingNote || "",
          ]
            .join(" ")
            .toLowerCase();

          return textParts.includes(query);
        });

        return { ...cat, items: matchingItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, searchQuery]);

  const totalVisibleQuestions = filteredCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <main className="bg-[#F7F8F4] text-gray-800">
      {/* HERO SECTION */}
      <section className="bg-[#123E32] text-white py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="text-[#C6A45A] uppercase tracking-[3px] text-xs sm:text-sm font-semibold mb-4">
                  Frequently Asked Questions
                </p>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5">
                  Your Questions.{" "}
                  <span className="text-[#C6A45A]">Our Answers.</span>
                </h1>

                <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                  At YouWe Group, we believe in transparency, informed
                  decision-making, and customer-centric service. Explore answers
                  to frequently asked questions about our financial and real
                  estate services.
                </p>

                {/* Search Box */}
                <div className="mt-7 max-w-xl relative">
                  <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search questions (e.g. CIBIL, Home Loan, RERA, OD/CC)..."
                    className="w-full bg-white text-gray-800 rounded-lg pl-11 pr-4 py-3.5 text-sm sm:text-base outline-none focus:ring-2 focus:ring-[#C6A45A] shadow-lg"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-4">
              <ScrollGlide offset={24}>
                <div className="bg-white/10 border border-[#C6A45A]/30 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#C6A45A] text-[#123E32] flex items-center justify-center mb-5">
                    <HelpCircle size={26} />
                  </div>

                  <h2 className="text-xl font-bold text-white mb-2">
                    Complete FAQ Guide
                  </h2>

                  <p className="text-gray-200 text-sm leading-relaxed mb-6">
                    Browse 40 questions organised across 7 topics covering loans,
                    eligibility, documentation, real estate, and support.
                  </p>

                  <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
                    <div>
                      <p className="text-2xl font-bold text-[#C6A45A]">07</p>
                      <p className="text-xs text-gray-300 mt-0.5">Categories</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-[#C6A45A]">40</p>
                      <p className="text-xs text-gray-300 mt-0.5">
                        Detailed Answers
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollGlide>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTERS & QUESTIONS */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2.5 mb-10">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
                activeCategory === "all"
                  ? "bg-[#123E32] text-white shadow-sm"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-[#C6A45A]"
              }`}
            >
              All Topics (40)
            </button>

            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
                  activeCategory === cat.id
                    ? "bg-[#123E32] text-white shadow-sm"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-[#C6A45A]"
                }`}
              >
                {cat.code}. {cat.title}
              </button>
            ))}
          </div>

          {totalVisibleQuestions === 0 ? (
            <div className="bg-white rounded-2xl p-8 sm:p-12 text-center border border-gray-200">
              <p className="text-lg font-semibold text-[#123E32] mb-2">
                No matching questions found
              </p>
              <p className="text-sm text-gray-600 mb-5">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="bg-[#123E32] text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-[#1b5948] transition"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {filteredCategories.map((category) => (
                <div key={category.id}>
                  <Reveal className="mb-5">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[#123E32] text-[#C6A45A] font-bold text-sm flex items-center justify-center shrink-0">
                        {category.code}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#123E32]">
                        {category.title}
                      </h2>
                    </div>
                  </Reveal>

                  <div className="space-y-3.5">
                    {category.items.map((item) => {
                      const isOpen =
                        openQuestion === item.number ||
                        searchQuery.trim().length > 0;

                      return (
                        <div
                          key={item.number}
                          className={`bg-white rounded-xl border transition ${
                            isOpen
                              ? "border-[#C6A45A] shadow-sm"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setOpenQuestion(isOpen ? -1 : item.number)
                            }
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 text-left p-5 font-semibold text-[#123E32] hover:bg-[#F7F8F4]/60 rounded-xl transition"
                          >
                            <span className="text-sm sm:text-base leading-snug">
                              <span className="text-[#C6A45A] mr-2 font-bold">
                                {item.number}.
                              </span>
                              {item.question}
                            </span>
                            <ChevronDown
                              size={20}
                              className={`shrink-0 text-[#123E32] transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: 0.28,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="overflow-hidden"
                              >
                                <div className="px-5 pb-5 pt-1 text-gray-600 text-sm sm:text-base leading-relaxed space-y-3 border-t border-gray-100">
                                  {item.paragraphs.map((para) => (
                                    <p key={para}>{para}</p>
                                  ))}

                                  {item.bullets && (
                                    <ul className="grid sm:grid-cols-2 gap-2.5 pt-1">
                                      {item.bullets.map((bullet) => (
                                        <li
                                          key={bullet}
                                          className="flex items-start gap-2.5 text-sm text-gray-700"
                                        >
                                          <CheckCircle2
                                            size={17}
                                            className="text-[#C6A45A] mt-0.5 shrink-0"
                                          />
                                          <span>{bullet}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  )}

                                  {item.closingNote && (
                                    <p className="text-xs sm:text-sm text-gray-500 italic pt-1">
                                      {item.closingNote}
                                    </p>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* STILL HAVE QUESTIONS CTA */}
      <section className="bg-[#123E32] py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Reveal>
            <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-3">
              Still Have Questions?
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-5">
              Connect With YouWe Group
            </h2>

            <p className="text-gray-200 leading-relaxed mb-8 max-w-2xl mx-auto">
              Connect with YouWe Group for personalised assistance with your
              financial and real estate requirements.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact-us"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C6A45A] text-[#123E32] px-8 py-3.5 rounded-md font-semibold hover:bg-white transition"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/40 text-white px-8 py-3.5 rounded-md font-semibold hover:bg-white hover:text-[#123E32] transition"
              >
                Explore Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
