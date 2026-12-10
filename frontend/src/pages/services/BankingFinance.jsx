
import { useState } from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "../../config/siteConfig";
import PartnerLogo from "../../components/PartnerLogo";
import ImageSlider from "../../components/ImageSlider";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  ScrollGlide,
  ScrollParallaxImage,
} from "../../components/MotionPrimitives";
import financeHeroImg from "../../assets/images/finance-hero.jpg";
import loanHomeImg from "../../assets/images/loan-home.jpg";
import loanLapImg from "../../assets/images/loan-lap.jpg";

const financeHeroSlides = [
  {
    src: financeHeroImg,
    alt: "Financial consultant reviewing loan plans with a client",
    caption: "Personalised Loan Guidance",
  },
  {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    alt: "Financial review and loan eligibility dashboard",
    caption: "Eligibility & Rate Assessment",
  },
  {
    src: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80",
    alt: "Financial market growth analytics",
    caption: "Business & Capital Growth",
  },
];

const workingCapitalSlides = [
  {
    src: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1200&q=80",
    alt: "Business growth and working capital planning",
    caption: "Cash-Flow & Working Capital",
  },
  {
    src: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80",
    alt: "Business leaders coordinating operational finance",
    caption: "Operational Credit Facilities",
  },
];

const loanPersonalImg =
  "https://images.unsplash.com/photo-1661956600684-97d3a4320e45?auto=format&fit=crop&w=1200&q=80";
const loanBusinessFundingImg =
  "https://images.unsplash.com/photo-1556740714-a8395b3bf30f?auto=format&fit=crop&w=1200&q=80";
const eligibilityImg =
  "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1000&q=80";
const documentsImg =
  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=80";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Home,
  Building2,
  UserRound,
  BriefcaseBusiness,
  FileText,
  ClipboardCheck,
  ShieldCheck,
  MessageCircle,
  ChevronDown,
} from "lucide-react";

// Confirm with the client that this number is active on WhatsApp.
const CLIENT_WHATSAPP_NUMBER = siteConfig.whatsappNumber;

const partnerBanks = [
  {
    name: "SBI",
    subtitle: "State Bank of India",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#0077C8" />
        <circle cx="24" cy="20" r="5" fill="#FFFFFF" />
        <rect x="22.2" y="23" width="3.6" height="19" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "HDFC Bank",
    subtitle: "Housing & Banking Partner",
    logoUrl:
      "https://1000logos.net/wp-content/uploads/2021/06/HDFC-Bank-emblem.png",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#ED1C24" />
        <rect x="11" y="11" width="26" height="26" fill="#FFFFFF" />
        <rect x="16" y="16" width="16" height="16" fill="#004C8F" />
        <rect x="22" y="4" width="4" height="40" fill="#FFFFFF" />
        <rect x="4" y="22" width="40" height="4" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "UBI",
    subtitle: "Union Bank of India",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#00529B" />
        <path d="M14 14v13c0 5.5 4.5 9 10 9s10-3.5 10-9V14h-5.5v13c0 2.5-2 4.2-4.5 4.2s-4.5-1.7-4.5-4.2V14H14z" fill="#FFFFFF" />
        <rect x="14" y="11" width="20" height="3.5" rx="1.5" fill="#E31E24" />
      </svg>
    ),
  },
  {
    name: "ICICI Bank",
    subtitle: "Private Sector Banking",
    logoUrl:
      "https://static.vecteezy.com/system/resources/previews/020/336/263/non_2x/icici-logo-icici-icon-free-free-vector.jpg",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#9E1B32" />
        <path d="M14 34c4-9 10-16 20-19-5 5-8 11-9 19H14z" fill="#F37021" />
        <circle cx="29" cy="14" r="3.2" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "BOI",
    subtitle: "Bank of India",
    logoUrl:
      "https://cspbankmitra.com/wp-content/uploads/2017/10/BOI-Logo-1500x910.png",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#00539B" />
        <polygon
          points="24,10 27.8,19.5 38,20.2 30,26.8 32.6,37 24,31.2 15.4,37 18,26.8 10,20.2 20.2,19.5"
          fill="#F26522"
        />
        <circle cx="24" cy="24" r="4" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "Axis Bank",
    subtitle: "Retail & Business Loans",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#97144D" />
        <polygon points="24,10 37,36 30,36 24,23 18,36 11,36" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "YES Bank",
    subtitle: "Commercial & Retail Finance",
    logoUrl:
      "https://www.mediainfoline.com/wp-content/uploads/2023/05/Yes-Bank-Logo.jpg",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#0033A0" />
        <path d="M13 25l7.5 7.5L36 16" fill="none" stroke="#ED1C24" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Bajaj Finance",
    subtitle: "NBFC & Consumer Lending",
    logoUrl:
      "https://play-lh.googleusercontent.com/yfo76ZSCEwPH1C_h8-EzFLgrdoKPRN8O3ooRKB05H1Sm5e5WRF3b022dLL0bxfh_ZjfIQdAvE3mU0H2zfmsg9Ys",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#005BAC" />
        <path d="M16 13h10.5c4.2 0 7 2.2 7 5.6 0 2.3-1.4 4-3.6 4.7 2.7.7 4.4 2.7 4.4 5.5 0 3.8-3 6.2-7.5 6.2H16V13zm5.2 8.7h4.6c1.6 0 2.6-.9 2.6-2.2s-1-2.1-2.6-2.1h-4.6v4.3zm0 8.9h5.1c1.8 0 2.9-.9 2.9-2.4s-1.1-2.4-2.9-2.4h-5.1v4.8z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "Kotak Mahindra",
    subtitle: "Kotak Mahindra Bank",
    logoUrl:
      "https://i.pinimg.com/originals/c5/98/95/c5989527675eb121a7121de143bc644a.png",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#ED1C24" />
        <path d="M15 24c0-4.2 3.2-7.2 6.8-7.2 2.4 0 4.2 1.3 5.7 3.5l-3.5 3.7-3.5-3.7c-1-.9-2.2-.3-2.2 1.7s1.2 2.6 2.2 1.7l7-7.4c1.5 1.8 2.5 4.1 2.5 7.7 0 4.2-3.2 7.2-6.8 7.2-2.4 0-4.2-1.3-5.7-3.5l3.5-3.7 3.5 3.7c1 .9 2.2.3 2.2-1.7" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "& More Lenders",
    subtitle: "Public, Private & NBFCs",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#123E32" />
        <path d="M24 14v20M14 24h20" stroke="#C6A45A" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
];

const loanServices = [
  {
    icon: Home,
    title: "Home Loan",
    image: loanHomeImg,
    imageAlt: "Modern contemporary residential home exterior at golden hour",
    description:
      "Planning to purchase, construct or improve a home? Explore available financing routes and get guidance on documentation, eligibility and the application journey.",
    features: [
      "New and resale property purchases",
      "Ready-to-move and under-construction properties",
      "Home construction and improvement",
      "Balance transfer and top-up, where available",
    ],
  },
  {
    icon: Building2,
    title: "Loan Against Property",
    image: loanLapImg,
    imageAlt: "Modern residential and commercial property building exterior",
    description:
      "Eligible property owners may explore secured financing by offering residential or commercial property as security, subject to lender assessment.",
    features: [
      "Residential and commercial property",
      "Business expansion and working capital",
      "Balance transfer and top-up, where available",
      "Property valuation and documentation guidance",
    ],
  },
  {
    icon: UserRound,
    title: "Personal Loan",
    image: loanPersonalImg,
    imageAlt: "Individual reviewing personal financial plans on a laptop",
    description:
      "Explore unsecured personal loan options for eligible borrowers, with guidance on the application process, documents and repayment considerations.",
    features: [
      "Salaried and self-employed applicants",
      "Application process guidance",
      "Balance transfer and top-up, where available",
      "Repayment and documentation guidance",
    ],
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Funding",
    image: loanBusinessFundingImg,
    imageAlt: "Business financial charts and digital operations workspace",
    description:
      "Explore term loans and working-capital facilities for eligible businesses, including secured and unsecured options subject to lender assessment.",
    features: [
      "Secured and unsecured business loans",
      "Business expansion funding",
      "Working-capital facilities",
      "Refinance options, where available",
    ],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Share Your Requirement",
    description:
      "Tell us about your financial requirement and the type of loan you are exploring.",
  },
  {
    number: "02",
    title: "Initial Discussion",
    description:
      "Our team discusses your requirements and provides general guidance on possible options.",
  },
  {
    number: "03",
    title: "Documentation",
    description:
      "Understand the documents that may be required depending on your profile and lender.",
  },
  {
    number: "04",
    title: "Lender Application",
    description:
      "Your application can be coordinated with a relevant lender, subject to applicable arrangements.",
  },
  {
    number: "05",
    title: "Assessment & Decision",
    description:
      "The lender evaluates your credit profile, repayment capacity and other applicable criteria.",
  },
  {
    number: "06",
    title: "Sanction & Disbursement",
    description:
      "Any sanction and subsequent disbursement are subject to the lender's terms and conditions.",
  },
];

const faqs = [
  {
    question: "Does submitting an enquiry guarantee loan approval?",
    answer:
      "No. Submitting an enquiry does not guarantee approval. The final decision is made by the lender after reviewing your profile, documents and applicable criteria.",
  },
  {
    question: "What types of loans can I enquire about?",
    answer:
      "You can enquire about home loans, loans against property, personal loans, business loans and working-capital facilities.",
  },
  {
    question: "What documents are required for a loan?",
    answer:
      "Requirements vary by loan type, applicant profile and lender. Common documents may include identity and address proof, income documents, bank statements and property-related documents where applicable.",
  },
  {
    question: "Can self-employed individuals apply?",
    answer:
      "Self-employed professionals and business owners may explore available options, subject to the lender's eligibility requirements and assessment.",
  },
  {
    question: "Are interest rates and charges fixed?",
    answer:
      "Interest rates, processing fees, charges and repayment conditions depend on the lender, product and applicant's profile. Please confirm all terms with the lender.",
  },
];

export default function BankingFinance() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    loanType: "Home Loan",
    employmentType: "Salaried",
    monthlyIncome: "",
    amount: "",
    state: "",
    city: "",
    preferredTime: "",
    existingEmi: "",
    propertyLocation: "",
    businessVintage: "",
    annualTurnover: "",
    propertyValue: "",
  });

  const [consent, setConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (Number(formData.monthlyIncome) <= 0 || Number(formData.amount) <= 0) {
      setError("Monthly income and required loan amount must be greater than zero.");
      return;
    }

    if (!consent) {
      setError("Please agree to the contact consent before continuing.");
      return;
    }

    const message = `
Hello YouWe Group,

I would like to enquire about a loan.

Name: ${formData.name}
Mobile: ${formData.phone}
Email: ${formData.email || "Not provided"}

Loan Type: ${formData.loanType}
Employment Type: ${formData.employmentType}
Monthly Income: ₹${formData.monthlyIncome}
Required Loan Amount: ₹${formData.amount}

State: ${formData.state}
City: ${formData.city}
Preferred Contact Time: ${formData.preferredTime || "Not specified"}
Existing EMI: ${formData.existingEmi || "Not specified"}

Property Location: ${formData.propertyLocation || "Not applicable"}
Business Vintage: ${formData.businessVintage || "Not applicable"}
Annual Turnover: ${formData.annualTurnover || "Not applicable"}
Estimated Property Value: ${formData.propertyValue || "Not applicable"}

Contact Consent: Yes
Optional Marketing Consent: ${marketingConsent ? "Yes" : "No"}

Please contact me to discuss the available options.

Thank you.
    `.trim();

    const whatsappUrl = `https://wa.me/${CLIENT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const isBusinessLoan = formData.loanType === "Business Loan";
  const isLAP = formData.loanType === "Loan Against Property";
  const isPropertyLoan = formData.loanType === "Home Loan" || isLAP;

  return (
    <main className="bg-[#F7F8F4] text-gray-800">

      {/* HERO SECTION */}
      <section className="bg-[#123E32] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-[#C6A45A] uppercase tracking-[0.2em] font-semibold text-xs sm:text-sm mb-4">
                  Banking & Finance
                </p>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
                  Financial Solutions for Your Next Step
                </h1>

                <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl mt-5 sm:mt-6">
                  Explore home loans, loans against property, personal loans and
                  business funding options. Our team can guide you through general
                  eligibility, documentation and application coordination with
                  relevant lenders.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-7 sm:mt-8">
                  <a
                    href="#finance-enquiry"
                    className="inline-flex items-center justify-center gap-3 bg-[#C6A45A] text-[#123E32] px-6 sm:px-7 py-3.5 rounded-md font-semibold hover:bg-white transition"
                  >
                    Enquire Now
                    <ArrowRight size={19} />
                  </a>

                  <a
                    href="#loan-services"
                    className="inline-flex items-center justify-center gap-3 border border-white/40 text-white px-6 sm:px-7 py-3.5 rounded-md font-semibold hover:bg-white hover:text-[#123E32] transition"
                  >
                    Explore Services
                    <ArrowUpRight size={19} />
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <ScrollGlide offset={42}>
                <ImageSlider
                  slides={financeHeroSlides}
                  interval={2400}
                  priority
                  className="rounded-2xl shadow-2xl border border-[#C6A45A]/30 aspect-[4/3]"
                />
              </ScrollGlide>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
            Find the Right Direction
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
            Explore Your Financial Options
          </h2>

          <p className="text-gray-600 leading-relaxed mt-5">
            Every financial requirement is different. Whether you are planning
            a home purchase, managing personal expenses or expanding your
            business, understanding your options is an important first step.
            Share your requirement with us to begin a discussion.
          </p>
        </div>
      </section>

      {/* LOAN SERVICES */}
      <section id="loan-services" className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              Our Finance Services
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Financing Options We Help You Explore
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              Explore different financing categories and understand the
              general requirements associated with each.
            </p>
          </Reveal>

          <StaggerGrid className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {loanServices.map((service) => {
              const Icon = service.icon;

              return (
                <StaggerItem
                  key={service.title}
                  className="rounded-2xl border border-gray-100 bg-[#F7F8F4] p-6 sm:p-8 hover:shadow-lg transition"
                >
                  <ScrollParallaxImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="mb-6 rounded-xl h-44 sm:h-52"
                  />

                  <div className="w-14 h-14 bg-[#123E32]/10 rounded-xl flex items-center justify-center mb-6">
                    <Icon size={28} className="text-[#123E32]" />
                  </div>

                  <h3 className="text-2xl font-bold text-[#123E32] mb-4">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-3">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex gap-3 items-start">
                        <CheckCircle2
                          size={18}
                          className="text-[#C6A45A] mt-1 shrink-0"
                        />
                        <span className="text-gray-700 text-sm">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#finance-enquiry"
                    className="inline-flex items-center gap-2 mt-7 text-[#123E32] font-semibold hover:text-[#C6A45A] transition"
                  >
                    Enquire About This Service
                    <ArrowRight size={18} />
                  </a>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* BANKING PARTNERS */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              Lending Network
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Banks & Financial Partners We Work With
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              We coordinate loan enquiries across leading nationalized banks,
              private sector banks, and NBFCs to help you explore suitable
              options.
            </p>
          </Reveal>

          <StaggerGrid stagger={0.05} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {partnerBanks.map((bank) => (
              <StaggerItem
                key={bank.name}
                className="bg-[#F7F8F4] rounded-xl p-4 sm:p-5 border border-gray-100 hover:border-[#C6A45A] hover:shadow-md transition flex flex-col items-center text-center"
              >
                <PartnerLogo
                  name={bank.name}
                  logoUrl={bank.logoUrl}
                  fallbackBadge={bank.badge}
                />
                <h3 className="text-base font-bold text-[#123E32]">
                  {bank.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {bank.subtitle}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="text-center text-xs sm:text-sm text-gray-500 mt-8">
            All loans and financing options remain subject to respective bank or
            NBFC eligibility criteria, assessment, and approval.
          </p>
        </div>
      </section>

      {/* WORKING CAPITAL */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <ScrollGlide offset={28}>
              <Reveal>
                <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
                  Business Finance
                </p>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
                  Working Capital Solutions
                </h2>

                <p className="text-gray-600 leading-relaxed mt-5">
                  Businesses may explore working-capital facilities to manage
                  operational requirements and cash-flow needs. Available
                  facilities and their terms depend on lender assessment.
                </p>

                <a
                  href="#finance-enquiry"
                  className="inline-flex items-center gap-2 mt-7 text-[#123E32] font-semibold hover:text-[#C6A45A] transition"
                >
                  Discuss Your Requirement
                  <ArrowRight size={18} />
                </a>

                <ImageSlider
                  slides={workingCapitalSlides}
                  interval={2600}
                  className="mt-8 rounded-xl h-52 shadow-sm border border-gray-100"
                />
              </Reveal>
            </ScrollGlide>

            <ScrollGlide offset={-32}>
              <div className="grid sm:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-xl text-[#123E32] mb-3">
                  Overdraft (OD)
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  A sanctioned facility that may allow eligible borrowers to
                  draw funds within an approved limit, subject to its terms.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-xl text-[#123E32] mb-3">
                  Cash Credit (CC)
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  A working-capital facility often linked to stock,
                  receivables and the lender's drawing-power assessment.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 sm:col-span-2">
                <h3 className="font-bold text-xl text-[#123E32] mb-3">
                  Dropline Overdraft (DOD)
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  A facility in which the sanctioned limit may reduce
                  according to a schedule defined by the product and lender.
                </p>
              </div>
            </div>
            </ScrollGlide>
          </div>
        </div>
      </section>

      {/* ELIGIBILITY & DOCUMENTS */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              Before You Apply
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Eligibility & Documentation
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              Lenders assess different factors depending on the loan type and
              applicant profile. The following are common areas they may
              review.
            </p>
          </Reveal>

          <StaggerGrid className="grid md:grid-cols-2 gap-6 sm:gap-10">
            <StaggerItem className="bg-[#F7F8F4] rounded-2xl p-6 sm:p-8">
              <ScrollParallaxImage
                src={eligibilityImg}
                alt="Financial eligibility and repayment capacity assessment"
                className="mb-6 rounded-xl h-44"
              />

              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck size={28} className="text-[#C6A45A]" />
                <h3 className="text-xl font-bold text-[#123E32]">
                  Eligibility Factors
                </h3>
              </div>

              <ul className="space-y-4">
                {[
                  "Monthly income and repayment capacity",
                  "Existing financial obligations and EMIs",
                  "Credit profile and repayment history",
                  "Age and employment or business stability",
                  "Property assessment, where applicable",
                ].map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <CheckCircle2 size={19} className="text-[#C6A45A] mt-1 shrink-0" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </StaggerItem>

            <StaggerItem className="bg-[#F7F8F4] rounded-2xl p-6 sm:p-8">
              <ScrollParallaxImage
                src={documentsImg}
                alt="Loan documentation checklist and paperwork review"
                className="mb-6 rounded-xl h-44"
              />

              <div className="flex items-center gap-3 mb-6">
                <FileText size={28} className="text-[#C6A45A]" />
                <h3 className="text-xl font-bold text-[#123E32]">
                  Common Documents
                </h3>
              </div>

              <ul className="space-y-4">
                {[
                  "Identity and address proof",
                  "Salary slips and bank statements, where applicable",
                  "Income tax returns and financial statements, where applicable",
                  "Business and GST documents, where applicable",
                  "Property-related documents for relevant loans",
                ].map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <CheckCircle2 size={19} className="text-[#C6A45A] mt-1 shrink-0" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          </StaggerGrid>

          <p className="text-sm text-gray-500 mt-8 text-center">
            Document requirements vary by lender, loan type and applicant
            profile. This is a general checklist, not a universal mandatory
            list. Do not send sensitive documents through this public enquiry
            form.
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              Our Approach
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              How the Process Works
            </h2>

            <p className="text-gray-600 mt-5">
              A step-by-step overview of the typical loan application journey.
            </p>
          </Reveal>

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {processSteps.map((step) => (
              <StaggerItem
                key={step.number}
                className="bg-white rounded-xl p-7 border border-gray-100 shadow-sm"
              >
                <span className="text-3xl font-bold text-[#C6A45A]">
                  {step.number}
                </span>

                <h3 className="text-xl font-bold text-[#123E32] mt-4 mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="text-center text-sm text-gray-500 mt-8">
            The lender alone decides approval or rejection. Sanction and
            disbursement are separate stages and depend on lender terms.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              Frequently Asked Questions
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Have Questions?
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="w-full flex items-center justify-between gap-4 text-left p-5 font-semibold text-[#123E32] hover:bg-[#F7F8F4] transition"
                >
                  {faq.question}
                  <ChevronDown
                    size={20}
                    className={`shrink-0 transition-transform ${openFaq === index ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="px-5 pb-5 text-gray-600 leading-relaxed text-sm">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section id="finance-enquiry" className="py-14 sm:py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              Get Started
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Tell Us About Your Requirement
            </h2>

            <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
              Share a few details and our team can contact you to discuss
              suitable options. Submission is not a loan approval.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 sm:p-6 md:p-10"
          >
            <h3 className="text-xl font-bold text-[#123E32] mb-7">
              Personal & Loan Details
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  maxLength={10}
                  inputMode="numeric"
                  pattern="[6-9][0-9]{9}"
                  placeholder="10-digit mobile number"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Loan Type *
                </label>
                <select
                  name="loanType"
                  value={formData.loanType}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32] bg-white"
                >
                  <option>Home Loan</option>
                  <option>Loan Against Property</option>
                  <option>Personal Loan</option>
                  <option>Business Loan</option>
                  <option>Overdraft / Cash Credit / Dropline OD</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Employment Type *
                </label>
                <select
                  name="employmentType"
                  value={formData.employmentType}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32] bg-white"
                >
                  <option>Salaried</option>
                  <option>Self-employed Professional</option>
                  <option>Business Owner</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Monthly Income (₹) *
                </label>
                <input
                  type="number"
                  name="monthlyIncome"
                  value={formData.monthlyIncome}
                  onChange={handleChange}
                  required
                  min="1"
                  placeholder="Enter monthly income"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Required Loan Amount (₹) *
                </label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  min="1"
                  placeholder="Enter required amount"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Existing EMI (Optional)
                </label>
                <input
                  type="text"
                  name="existingEmi"
                  value={formData.existingEmi}
                  onChange={handleChange}
                  placeholder="e.g. ₹10,000 per month"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  State *
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  placeholder="Enter your state"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  placeholder="Enter your city"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Preferred Contact Time
                </label>
                <select
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32] bg-white"
                >
                  <option value="">No preference</option>
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                </select>
              </div>

              {isPropertyLoan && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">
                    Property Location
                  </label>
                  <input
                    type="text"
                    name="propertyLocation"
                    value={formData.propertyLocation}
                    onChange={handleChange}
                    placeholder="Enter property location, if known"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                  />
                </div>
              )}

              {isBusinessLoan && (
                <>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Business Vintage
                    </label>
                    <input
                      type="text"
                      name="businessVintage"
                      value={formData.businessVintage}
                      onChange={handleChange}
                      placeholder="e.g. 5 years"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Annual Turnover (₹)
                    </label>
                    <input
                      type="number"
                      name="annualTurnover"
                      value={formData.annualTurnover}
                      onChange={handleChange}
                      min="0"
                      placeholder="Enter annual turnover"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                    />
                  </div>
                </>
              )}

              {isLAP && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">
                    Estimated Property Value (₹)
                  </label>
                  <input
                    type="number"
                    name="propertyValue"
                    value={formData.propertyValue}
                    onChange={handleChange}
                    min="0"
                    placeholder="Enter estimated property value"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                  />
                </div>
              )}
            </div>

            {/* CONSENT */}
            <div className="mt-8 space-y-4">
              <label className="flex items-start gap-3 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-1 accent-[#123E32]"
                />
                <span>
                  I agree to be contacted about my enquiry and acknowledge the
                  Privacy Policy. *
                </span>
              </label>

              <label className="flex items-start gap-3 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-1 accent-[#123E32]"
                />
                <span>
                  I would also like to receive optional updates and
                  promotional communications.
                </span>
              </label>
            </div>

            {error && (
              <p className="text-red-600 text-sm mt-5" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 mt-8 bg-[#123E32] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#C6A45A] hover:text-[#123E32] transition"
            >
              Continue to WhatsApp
              <MessageCircle size={19} />
            </button>

            <p className="text-xs text-gray-500 mt-5 leading-relaxed">
              Your enquiry will open WhatsApp with the information you
              provided. Please review the message and press Send in WhatsApp
              to share it with YouWe Group. This form does not submit a loan
              application or guarantee approval. Do not include Aadhaar,
              PAN, passwords or original financial documents.
            </p>
          </form>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#123E32] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <ClipboardCheck
            size={42}
            className="text-[#C6A45A] mx-auto mb-5"
          />

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            Take the First Step Towards Your Financial Goals
          </h2>

          <p className="text-gray-200 mt-5 leading-relaxed">
            Have a question about your loan requirements? Get in touch with
            our team to discuss your enquiry.
          </p>

          <Link
            to="/contact-us"
            className="inline-flex items-center gap-3 mt-8 bg-[#C6A45A] text-[#123E32] px-8 py-3.5 rounded-md font-semibold hover:bg-white transition"
          >
            Contact YouWe Group
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
