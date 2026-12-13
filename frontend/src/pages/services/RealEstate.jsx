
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
import realestateHeroImg from "../../assets/images/realestate-hero.jpg";
import propertyBuyImg from "../../assets/images/property-buy.jpg";
import propertyCommercialImg from "../../assets/images/property-commercial.jpg";

const realEstateHeroSlides = [
  {
    src: realestateHeroImg,
    alt: "Modern luxury residential apartment building with landscaped walkways",
    caption: "Luxury Urban Living",
  },
  {
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    alt: "Contemporary luxury villa exterior with glass windows",
    caption: "Modern Villas & Residences",
  },
  {
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    alt: "Upscale residential community architecture",
    caption: "Prime NCR & Global Projects",
  },
];

const buyPropertySlides = [
  {
    src: propertyBuyImg,
    alt: "Bright luxury apartment living room with key on marble table",
    caption: "Apartments & Luxury Homes",
  },
  {
    src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    alt: "Keys to a new residential property",
    caption: "Verified Property Opportunities",
  },
];

const sellPropertySlides = [
  {
    src: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1200&q=80",
    alt: "Modern residential house exterior ready for property listing",
    caption: "Residential & Commercial Listings",
  },
  {
    src: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    alt: "Contemporary villa property exterior",
    caption: "Connect With Buyers",
  },
];

const propertyFinancingImg =
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1000&q=80";
const residentialCategoryImg =
  "https://images.unsplash.com/photo-1676794944553-399cade9cd39?auto=format&fit=crop&w=1200&q=80";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Home,
  MapPin,
  KeyRound,
  CheckCircle2,
  CalendarDays,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

// Confirm this is the client's active WhatsApp number before publishing.
const CLIENT_WHATSAPP_NUMBER = siteConfig.whatsappNumber;

const propertyTypes = [
  {
    icon: Home,
    title: "Residential Properties",
    image: residentialCategoryImg,
    imageAlt: "Modern residential villa surrounded by lush green landscaping",
    description:
      "Explore apartments, builder floors, villas, independent homes and residential plots according to your location, budget and configuration.",
    features: [
      "2, 3, 4 and 5 BHK options",
      "New launch and under-construction",
      "Ready-to-move properties",
      "High-rise and low-rise options",
    ],
  },
  {
    icon: Building2,
    title: "Commercial Properties",
    image: propertyCommercialImg,
    imageAlt: "Modern glass commercial office building and retail plaza",
    description:
      "Explore shops, offices and commercial units suited to your business or investment requirements, with project-specific information available on request.",
    features: [
      "Office spaces",
      "Retail shops",
      "Showrooms",
      "Commercial units",
    ],
  },
];

const locations = [
  {
    name: "Gurugram",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Modern glass towers and corporate skyline in Gurugram",
    areas: "Golf Course Road, Golf Course Extension, Dwarka Expressway, New Gurgaon and Sohna Road",
  },
  {
    name: "Delhi",
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Urban city avenues and architecture in Delhi",
    areas: "Explore available residential and commercial opportunities across Delhi",
  },
  {
    name: "Noida",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Contemporary urban skyline representing Noida",
    areas: "Explore available properties across Noida",
  },
  {
    name: "Greater Noida",
    image:
      "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Modern high-rise residential buildings in Greater Noida",
    areas: "Explore available residential and commercial opportunities across Greater Noida",
  },
];

const realEstateDevelopers = [
  {
    name: "M3M",
    location: "Luxury Residential & Commercial",
    logoUrl:
      "https://m3mpropertyindia.com/wp-content/uploads/2025/06/m3m-logo-1.webp",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#1C1C1C" />
        <path d="M11 32V16l6.5 9 6.5-9v16" fill="none" stroke="#C6A45A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M27 32V16l5 6.5 5-6.5v16" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Signature Global",
    location: "NCR Residential & Retail",
    logoUrl:
      "https://constructionxperts.co.in/wp-content/uploads/2026/04/SG-Logo-April-2026-scaled.png",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#123E32" />
        <path d="M12 29l12-13 12 13" fill="none" stroke="#C6A45A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 34h16" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "DLF",
    location: "Premium Developments",
    logoUrl:
      "https://www.logoshape.com/wp-content/uploads/2024/08/dlf-vector-logo_logoshape.com_.png",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#0F2C59" />
        <rect x="13" y="14" width="4.5" height="20" fill="#FFFFFF" />
        <rect x="21.75" y="11" width="4.5" height="23" fill="#C6A45A" />
        <rect x="30.5" y="16" width="4.5" height="18" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "EMAAR",
    location: "Integrated Communities",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Emaar_logo.svg/1920px-Emaar_logo.svg.png",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#1B2A4A" />
        <path d="M13 33h22M16 27h16M19 21h10M24 12v21" stroke="#E5B95C" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Flower Valley",
    location: "Townships & Luxury Living",
    logoUrl:
      "https://www.propsaltlandbase.com/property/central-park-flower-valley-sector-33-sohna-gurgaon/images/central-park-flower-valley-logo.png",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#1E5631" />
        <circle cx="24" cy="17" r="4.5" fill="#F4C95D" />
        <circle cx="17" cy="24" r="4.5" fill="#FFFFFF" />
        <circle cx="31" cy="24" r="4.5" fill="#FFFFFF" />
        <circle cx="24" cy="30" r="4.5" fill="#C6A45A" />
      </svg>
    ),
  },
  {
    name: "Pyramid Infrastructure",
    location: "Residential & Commercial",
    logoUrl:
      "https://affordablepropertymarket.com/wp-content/uploads/2021/01/about-pyramid-infratech.png",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#7A1C1C" />
        <polygon points="24,11 37,35 11,35" fill="none" stroke="#F4C95D" strokeWidth="3.2" strokeLinejoin="round" />
        <line x1="24" y1="11" x2="24" y2="35" stroke="#FFFFFF" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    name: "Godrej Properties",
    location: "Gurgaon & Mumbai",
    logoUrl:
      "https://th.bing.com/th/id/R.b698b14dffc1cdf7c209d9c50de3ab75?rik=cgYW5D8XiBbGMg&riu=http%3a%2f%2fwww.mumbaikarnews.in%2fwp-content%2fuploads%2fGodrej-Properties.jpg&ehk=d3a8WLKIgE%2f0tpWfKKpZZepK1wlOEeGrdjf5tgihBmg%3d&risl=&pid=ImgRaw&r=0",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#2E3192" />
        <path d="M31 18a9 9 0 1 0 2 10h-8v-4h12" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="33" cy="14" r="2.8" fill="#6CC24A" />
      </svg>
    ),
  },
  {
    name: "Danube Properties",
    location: "Dubai",
    logoUrl:
      "https://mullerandco.com/wp-content/uploads/2023/07/Danube-Properties-banner.jpg",
    badge: (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#C8102E" />
        <path d="M15 14h9c6 0 10 4 10 10s-4 10-10 10h-9V14zm5.5 5v10h3.5c3 0 5-2 5-5s-2-5-5-5h-3.5z" fill="#FFFFFF" />
      </svg>
    ),
  },
];

const processSteps = [
  {
    number: "01",
    title: "Share Your Requirement",
    description:
      "Tell us whether you want to buy or sell and share your basic property preferences.",
  },
  {
    number: "02",
    title: "Understand Your Needs",
    description:
      "Our team reviews your location, budget, property type and other requirements.",
  },
  {
    number: "03",
    title: "Explore Opportunities",
    description:
      "We help you explore relevant property opportunities and available information.",
  },
  {
    number: "04",
    title: "Arrange a Site Visit",
    description:
      "If suitable, share your preferred visit date so our team can coordinate availability.",
  },
];

export default function RealEstate() {
  const [formData, setFormData] = useState({
    enquiryType: "Buy Property",
    propertyCategory: "Residential",
    propertyType: "Apartment",
    name: "",
    phone: "",
    email: "",
    city: "Gurugram",
    locality: "",
    budget: "",
    configuration: "",
    area: "",
    expectedPrice: "",
    occupancy: "Ready to move",
    possession: "",
    visitDate: "",
    message: "",
  });

  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");

  const isBuyer = formData.enquiryType === "Buy Property";
  const isSeller = formData.enquiryType === "Sell Property";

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

    if (!consent) {
      setError("Please agree to the contact consent before continuing.");
      return;
    }

    const message = `
Hello YouWe Group,

I would like to make a real estate enquiry.

Enquiry Type: ${formData.enquiryType}
Property Category: ${formData.propertyCategory}
Property Type: ${formData.propertyType}

Name: ${formData.name}
Mobile: ${formData.phone}
Email: ${formData.email || "Not provided"}

City: ${formData.city}
Locality: ${formData.locality || "Not specified"}

${isBuyer
        ? `Budget: ${formData.budget || "Not specified"}
Configuration: ${formData.configuration || "Not specified"}
Preferred Area: ${formData.area || "Not specified"}
Property Status: ${formData.occupancy}
Preferred Visit Date: ${formData.visitDate || "Not specified"}`
        : `Expected Selling Price: ${formData.expectedPrice || "Not specified"}
Property Configuration: ${formData.configuration || "Not specified"}
Property Area: ${formData.area || "Not specified"}
Occupancy Status: ${formData.occupancy}
Possession Details: ${formData.possession || "Not specified"}`
      }

Additional Message: ${formData.message || "None"}

Contact Consent: Yes

Please contact me to discuss the next steps.

Thank you.
    `.trim();

    const whatsappUrl = `https://wa.me/${CLIENT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="bg-[#F7F8F4] text-gray-800">

      {/* HERO SECTION */}
      <section className="bg-[#123E32] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-[#C6A45A] uppercase tracking-[0.2em] font-semibold text-xs sm:text-sm mb-4">
                  Real Estate
                </p>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
                  Explore Real Estate with YouWe Group
                </h1>

                <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl mt-5 sm:mt-6">
                  Browse residential and commercial property opportunities,
                  compare locations and request guidance for buying or selling.
                  Our team can also help you explore relevant property financing
                  options.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-7 sm:mt-8">
                  <a
                    href="#property-enquiry"
                    className="inline-flex items-center justify-center gap-3 bg-[#C6A45A] text-[#123E32] px-6 sm:px-7 py-3.5 rounded-md font-semibold hover:bg-white transition"
                  >
                    Make an Enquiry
                    <ArrowRight size={19} />
                  </a>

                  <a
                    href="#property-types"
                    className="inline-flex items-center justify-center gap-3 border border-white/40 text-white px-6 sm:px-7 py-3.5 rounded-md font-semibold hover:bg-white hover:text-[#123E32] transition"
                  >
                    Explore Properties
                    <ArrowUpRight size={19} />
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <ScrollGlide offset={42}>
                <ImageSlider
                  slides={realEstateHeroSlides}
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
            Property Solutions
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
            Your Property Journey Starts Here
          </h2>

          <p className="text-gray-600 leading-relaxed mt-5">
            Whether you are looking to purchase a new home, explore
            commercial opportunities or sell your existing property,
            YouWe Group aims to make the process easier through clear
            communication and attentive assistance.
          </p>
        </div>
      </section>

      {/* BUY AND SELL */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              What Are You Looking For?
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Buy or Sell Property
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              Choose the property service that matches your requirement.
            </p>
          </Reveal>

          <StaggerGrid className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <StaggerItem className="bg-[#F7F8F4] rounded-2xl p-6 sm:p-8 lg:p-10 border border-gray-100">
              <ImageSlider
                slides={buyPropertySlides}
                interval={2600}
                className="mb-6 sm:mb-7 rounded-xl h-44 sm:h-52"
              />

              <div className="w-16 h-16 bg-[#123E32]/10 rounded-xl flex items-center justify-center mb-7">
                <Home size={32} className="text-[#123E32]" />
              </div>

              <h3 className="text-2xl font-bold text-[#123E32] mb-4">
                Buy Property
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                Find your next home or explore commercial property
                opportunities based on your location, budget and
                preferences.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "Apartments and builder floors",
                  "Villas and independent homes",
                  "Residential plots",
                  "Commercial properties",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-[#C6A45A] shrink-0"
                    />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  setFormData((previous) => ({
                    ...previous,
                    enquiryType: "Buy Property",
                  }));
                  document
                    .getElementById("property-enquiry")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 text-[#123E32] font-semibold hover:text-[#C6A45A] transition"
              >
                Explore Buying Options
                <ArrowRight size={18} />
              </button>
            </StaggerItem>

            <StaggerItem className="bg-[#123E32] rounded-2xl p-6 sm:p-8 lg:p-10 text-white">
              <ImageSlider
                slides={sellPropertySlides}
                interval={2800}
                className="mb-6 sm:mb-7 rounded-xl h-44 sm:h-52"
              />

              <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center mb-7">
                <KeyRound size={32} className="text-[#C6A45A]" />
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Sell Property
              </h3>

              <p className="text-gray-200 leading-relaxed mb-6">
                Planning to sell your property? Share its basic details
                with us and our team can contact you to discuss the
                possible next steps.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "Residential property",
                  "Commercial property",
                  "Property details and location",
                  "Expected selling price",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-[#C6A45A] shrink-0"
                    />
                    <span className="text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  setFormData((previous) => ({
                    ...previous,
                    enquiryType: "Sell Property",
                  }));
                  document
                    .getElementById("property-enquiry")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 text-[#C6A45A] font-semibold hover:text-white transition"
              >
                List Your Property
                <ArrowRight size={18} />
              </button>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* PROPERTY CATEGORIES */}
      <section id="property-types" className="py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              Property Categories
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Explore Different Property Types
            </h2>

            <p className="text-gray-600 mt-5">
              Explore property categories based on your personal,
              residential or business requirements.
            </p>
          </Reveal>

          <StaggerGrid className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {propertyTypes.map((property) => {
              const Icon = property.icon;

              return (
                <StaggerItem
                  key={property.title}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-lg transition"
                >
                  <ScrollParallaxImage
                    src={property.image}
                    alt={property.imageAlt}
                    className="mb-6 rounded-xl h-44 sm:h-52"
                  />

                  <div className="w-14 h-14 bg-[#123E32]/10 rounded-xl flex items-center justify-center mb-6">
                    <Icon size={28} className="text-[#123E32]" />
                  </div>

                  <h3 className="text-2xl font-bold text-[#123E32] mb-4">
                    {property.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-7">
                    {property.description}
                  </p>

                  <div className="space-y-3">
                    {property.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <CheckCircle2
                          size={18}
                          className="text-[#C6A45A] shrink-0"
                        />
                        <span className="text-gray-700 text-sm">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#property-enquiry"
                    className="inline-flex items-center gap-2 mt-7 text-[#123E32] font-semibold hover:text-[#C6A45A] transition"
                  >
                    Make an Enquiry
                    <ArrowRight size={18} />
                  </a>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              Find Your Preferred Location
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Explore Properties by Location
            </h2>

            <p className="text-gray-600 mt-5">
              Explore property opportunities across selected locations,
              subject to available listings.
            </p>
          </Reveal>

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {locations.map((location) => (
              <StaggerItem
                key={location.name}
                className="bg-[#F7F8F4] rounded-xl p-6 border border-gray-100"
              >
                <ScrollParallaxImage
                  src={location.image}
                  alt={location.imageAlt}
                  className="mb-5 rounded-lg h-36"
                />

                <div className="w-12 h-12 rounded-full bg-[#123E32]/10 flex items-center justify-center mb-5">
                  <MapPin size={24} className="text-[#123E32]" />
                </div>

                <h3 className="text-xl font-bold text-[#123E32] mb-3">
                  {location.name}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {location.areas}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setFormData((previous) => ({
                      ...previous,
                      city: location.name,
                    }));
                    document
                      .getElementById("property-enquiry")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 mt-5 text-[#123E32] text-sm font-semibold hover:text-[#C6A45A] transition"
                >
                  Enquire Here
                  <ArrowRight size={16} />
                </button>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* DEVELOPER PARTNERS */}
      <section className="bg-white py-14 sm:py-16 lg:py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              Developer Network
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Real Estate Developers We Work With
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              Explore residential and commercial projects across reputed
              developers in India and Dubai.
            </p>
          </Reveal>

          <StaggerGrid stagger={0.05} className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {realEstateDevelopers.map((developer) => (
              <StaggerItem
                key={developer.name}
                className="bg-[#F7F8F4] rounded-xl p-4 sm:p-5 border border-gray-100 hover:border-[#C6A45A] hover:shadow-md transition flex flex-col items-center text-center"
              >
                <PartnerLogo
                  name={developer.name}
                  logoUrl={developer.logoUrl}
                  fallbackBadge={developer.badge}
                />
                <h3 className="text-base sm:text-lg font-bold text-[#123E32]">
                  {developer.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  {developer.location}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              How We Work
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              A Simple Approach to Property Enquiries
            </h2>

            <p className="text-gray-600 mt-5">
              From understanding your requirement to coordinating a
              property visit, we aim to keep the process clear.
            </p>
          </Reveal>

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {processSteps.map((step) => (
              <StaggerItem
                key={step.number}
                className="bg-white rounded-xl p-7 border border-gray-100 shadow-sm"
              >
                <span className="text-3xl font-bold text-[#C6A45A]">
                  {step.number}
                </span>

                <h3 className="text-lg font-bold text-[#123E32] mt-4 mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* FINANCE CROSS LINK */}
      <section className="bg-white py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-[#F7F8F4] rounded-2xl p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
              <ScrollParallaxImage
                src={propertyFinancingImg}
                alt="Modern residential house representing property financing"
                className="w-full lg:w-64 h-44 rounded-xl shrink-0"
              />

              <div className="flex-1">
                <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
                  Property Financing
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-[#123E32]">
                  Need Financing for Your Property?
                </h2>

                <p className="text-gray-600 mt-3 max-w-2xl">
                  Explore home loan options alongside your property enquiry.
                  Financing remains subject to lender eligibility and
                  property assessment.
                </p>
              </div>

              <Link
                to="/services/banking-finance"
                className="inline-flex items-center gap-2 shrink-0 bg-[#123E32] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#C6A45A] hover:text-[#123E32] transition"
              >
                Explore Finance
                <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROPERTY ENQUIRY FORM */}
      <section id="property-enquiry" className="py-14 sm:py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-[#C6A45A] uppercase tracking-widest font-semibold text-sm mb-3">
              Get in Touch
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Schedule a Property Consultation
            </h2>

            <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
              Share your property requirements and our team will contact
              you using the details provided.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 sm:p-6 md:p-10"
          >
            {/* ENQUIRY TYPE */}
            <h3 className="text-xl font-bold text-[#123E32] mb-6">
              What Would You Like to Do?
            </h3>

            <div className="grid sm:grid-cols-2 gap-4 mb-9">
              {["Buy Property", "Sell Property"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setFormData((previous) => ({
                      ...previous,
                      enquiryType: type,
                    }))
                  }
                  className={`p-5 rounded-xl border text-left font-semibold transition ${formData.enquiryType === type
                      ? "border-[#123E32] bg-[#123E32]/5 text-[#123E32]"
                      : "border-gray-200 text-gray-600 hover:border-[#C6A45A]"
                    }`}
                >
                  {type}
                  <span className="block text-sm font-normal mt-2">
                    {type === "Buy Property"
                      ? "I am looking for a property."
                      : "I want to sell my property."}
                  </span>
                </button>
              ))}
            </div>

            {/* PROPERTY DETAILS */}
            <h3 className="text-xl font-bold text-[#123E32] mb-6">
              Property Requirements
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Property Category *
                </label>

                <select
                  name="propertyCategory"
                  value={formData.propertyCategory}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:border-[#123E32]"
                >
                  <option>Residential</option>
                  <option>Commercial</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Property Type *
                </label>

                <select
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:border-[#123E32]"
                >
                  {formData.propertyCategory === "Residential" ? (
                    <>
                      <option>Apartment</option>
                      <option>Builder Floor</option>
                      <option>Villa</option>
                      <option>Independent House</option>
                      <option>Residential Plot</option>
                    </>
                  ) : (
                    <>
                      <option>Office Space</option>
                      <option>Retail Shop</option>
                      <option>Showroom</option>
                      <option>Commercial Unit</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  City *
                </label>

                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:border-[#123E32]"
                >
                  <option>Gurugram</option>
                  <option>Delhi</option>
                  <option>Noida</option>
                  <option>Greater Noida</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Locality / Sector
                </label>

                <input
                  type="text"
                  name="locality"
                  value={formData.locality}
                  onChange={handleChange}
                  placeholder="Enter locality or sector"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                />
              </div>

              {isBuyer ? (
                <>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Budget *
                    </label>

                    <input
                      type="text"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      required
                      placeholder="e.g. ₹50 lakh - ₹80 lakh"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Configuration
                    </label>

                    <select
                      name="configuration"
                      value={formData.configuration}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:border-[#123E32]"
                    >
                      <option value="">Select configuration</option>
                      {formData.propertyCategory === "Residential" ? (
                        <>
                          <option>1 BHK</option>
                          <option>2 BHK</option>
                          <option>3 BHK</option>
                          <option>4 BHK</option>
                          <option>5 BHK</option>
                          <option>Other</option>
                        </>
                      ) : (
                        <>
                          <option>Small Office</option>
                          <option>Medium Office</option>
                          <option>Large Office</option>
                          <option>Other</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Preferred Property Status
                    </label>

                    <select
                      name="occupancy"
                      value={formData.occupancy}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:border-[#123E32]"
                    >
                      <option>Ready to move</option>
                      <option>Under construction</option>
                      <option>New launch</option>
                      <option>No preference</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Preferred Site Visit Date
                    </label>

                    <input
                      type="date"
                      name="visitDate"
                      value={formData.visitDate}
                      onChange={handleChange}
                      min={new Date().toLocaleDateString("en-CA")}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Expected Selling Price *
                    </label>

                    <input
                      type="text"
                      name="expectedPrice"
                      value={formData.expectedPrice}
                      onChange={handleChange}
                      required
                      placeholder="Enter expected selling price"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Configuration
                    </label>

                    <input
                      type="text"
                      name="configuration"
                      value={formData.configuration}
                      onChange={handleChange}
                      placeholder="e.g. 3 BHK / Office space"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Property Area
                    </label>

                    <input
                      type="text"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      placeholder="e.g. 1500 sq. ft. (mention area basis)"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Occupancy Status
                    </label>

                    <select
                      name="occupancy"
                      value={formData.occupancy}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:border-[#123E32]"
                    >
                      <option>Ready to move</option>
                      <option>Currently occupied</option>
                      <option>Vacant</option>
                      <option>Under construction</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Possession Details
                    </label>

                    <input
                      type="text"
                      name="possession"
                      value={formData.possession}
                      onChange={handleChange}
                      placeholder="Enter possession details"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                    />
                  </div>
                </>
              )}
            </div>

            {/* CONTACT DETAILS */}
            <div className="mt-10">
              <h3 className="text-xl font-bold text-[#123E32] mb-6">
                Your Contact Details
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
                    Additional Message
                  </label>

                  <input
                    type="text"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Any additional requirements?"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32]"
                  />
                </div>
              </div>
            </div>

            {/* CONSENT */}
            <div className="mt-8">
              <label className="flex items-start gap-3 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-1 accent-[#123E32]"
                />

                <span>
                  I agree to be contacted about my property enquiry and
                  acknowledge the{" "}
                  <Link
                    to="/privacy-policy"
                    className="text-[#123E32] font-semibold underline hover:text-[#C6A45A] transition"
                  >
                    Privacy Policy
                  </Link>
                  . *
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
              Your preferred site visit date is a request, not a confirmed
              appointment. Our team must confirm availability and timing.
              Review the prefilled WhatsApp message and press Send to share
              your enquiry. Property prices, availability, specifications
              and possession details are subject to confirmation with the
              developer or owner.
            </p>
          </form>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#123E32] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <ShieldCheck
            size={42}
            className="text-[#C6A45A] mx-auto mb-5"
          />

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            Let's Discuss Your Property Requirements
          </h2>

          <p className="text-gray-200 mt-5 leading-relaxed">
            Whether you are buying or selling, share your requirements
            with YouWe Group and let us help you explore the next steps.
          </p>

          <Link
            to="/contact-us"
            className="inline-flex items-center gap-3 mt-8 bg-[#C6A45A] text-[#123E32] px-8 py-3.5 rounded-md font-semibold hover:bg-white transition"
          >
            Contact Us
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
