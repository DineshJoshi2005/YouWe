
import { Link } from "react-router-dom";
import { Star, MapPin, Landmark } from "lucide-react";
import heroHomeImg from "../assets/images/hero-home.jpg";
import ImageSlider from "../components/ImageSlider";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  ScrollGlide,
  ScrollParallaxImage,
} from "../components/MotionPrimitives";

const homeHeroSlides = [
  {
    src: heroHomeImg,
    alt: "Modern residential architecture and corporate tower at golden hour",
    caption: "Residential & Commercial Spaces",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    alt: "Modern luxury home exterior with warm architectural lighting",
    caption: "Tailored Property Solutions",
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    alt: "Bright modern corporate advisory office interior",
    caption: "Property & Finance Under One Roof",
  },
];

const aboutSlides = [
  {
    src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
    alt: "Advisors reviewing financial and property solutions together",
    caption: "Personalised Consultation",
  },
  {
    src: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    alt: "Client discussion on finance and real estate planning",
    caption: "Clear Process Coordination",
  },
  {
    src: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1200&q=80",
    alt: "Professional team supporting customer requirements",
    caption: "Trusted Customer Support",
  },
];

const homeFinanceSlides = [
  {
    src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    alt: "Financial planning desk with calculator and loan documents",
    caption: "Home & Business Loans",
  },
  {
    src: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1200&q=80",
    alt: "Loan eligibility review and documentation planning",
    caption: "Loan Against Property",
  },
];

const homeRealEstateSlides = [
  {
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    alt: "Spacious modern residential apartment living room",
    caption: "Residential Spaces",
  },
  {
    src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    alt: "Modern contemporary living room interior",
    caption: "Commercial & Luxury Homes",
  },
];

const whyChooseItems = [
  {
    title: "Customer Focused",
    description:
      "We understand your requirements and aim to provide suitable solutions.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Advisor shaking hands with a satisfied client",
  },
  {
    title: "Multiple Solutions",
    description:
      "Access finance and real estate assistance through one platform.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Team collaborating across finance and property solutions",
  },
  {
    title: "Transparent Guidance",
    description:
      "We believe in clear communication throughout your journey.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Dedicated corporate advisor ready to guide clients",
  },
];

const clientHighlights = [
  {
    name: "Rahul Ittan",
    initials: "RI",
    service: "Home Loan Balance Transfer",
    amount: "₹85 Lakh",
    location: "Gurgaon",
    quote:
      "The YouWe Group team made my entire loan process incredibly smooth and hassle-free. I have never experienced such professional and seamless service before. What impressed me the most was their commitment. Once they make a promise, they ensure it is fulfilled. Truly appreciate the dedication and support of the entire YouWe Group team. Thank you for making my experience so effortless!",
  },
  {
    name: "Gulzar Miglani",
    initials: "GM",
    service: "Home Loan",
    amount: "₹75 Lakh",
    location: "Gurgaon",
    quote:
      "Joining hands with YouWe Group has been a great decision for me. Due to certain challenges in my credit history, I was unable to secure a loan despite trying elsewhere. However, the YouWe Group team understood my situation, helped navigate those challenges and made my loan possible. I am genuinely grateful for their efforts, guidance and continuous support. A heartfelt thank you to YouWe Group!",
  },
  {
    name: "Sanjay Miglani",
    initials: "SM",
    service: "Home Loan",
    amount: "₹10 Crore",
    location: "Gurgaon",
    quote:
      "My requirement was very specific: I wanted my home loan exclusively through a government bank. YouWe Group turned this requirement into reality and delivered a solution beyond my expectations. The team understood my financial needs, worked according to my requirements and helped me achieve what I had envisioned. I sincerely appreciate their professionalism, commitment and dedication. Thank you, YouWe Group, for making it happen!",
  },
];

const Home = () => {
  return (
    <div className="w-full">

      {/* 1. Hero Section */}
      <section className="bg-[#123E32] text-white py-14 sm:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 max-w-3xl">
              <Reveal direction="up">
                <p className="text-[#C6A45A] uppercase tracking-[3px] text-xs sm:text-sm font-semibold mb-4 sm:mb-5">
                  Welcome to YouWe Group
                </p>

                <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-5 sm:mb-6">
                  Your Trusted Partner in{" "}
                  <span className="text-[#C6A45A]">
                    Property & Finance
                  </span>
                </h1>

                <p className="text-gray-200 text-base sm:text-lg leading-relaxed mb-7 sm:mb-8 max-w-2xl">
                  Making your financial journey easier and helping you find
                  the right property solutions. We bring finance and real
                  estate services together under one roof.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  <Link
                    to="/services/banking-finance"
                    className="bg-[#C6A45A] text-[#123E32] px-6 sm:px-7 py-3 rounded-md font-semibold text-center hover:bg-[#d8b96f] transition duration-300"
                  >
                    Explore Finance
                  </Link>

                  <Link
                    to="/services/real-estate"
                    className="border border-white px-6 sm:px-7 py-3 rounded-md font-semibold text-center hover:bg-white hover:text-[#123E32] transition duration-300"
                  >
                    Explore Real Estate
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <ScrollGlide offset={44}>
                <ImageSlider
                  slides={homeHeroSlides}
                  interval={2400}
                  priority
                  className="rounded-2xl shadow-2xl border border-[#C6A45A]/30 aspect-[4/3] lg:aspect-[5/4]"
                />
              </ScrollGlide>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Section */}
      <section className="py-14 sm:py-20 bg-[#F7F8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid md:grid-cols-2 gap-10 lg:gap-12 items-center">

            <ScrollGlide offset={28}>
              <Reveal>
                <p className="text-[#C6A45A] font-semibold uppercase tracking-widest text-sm mb-3">
                  About YouWe Group
                </p>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32] mb-5 sm:mb-6">
                  Building Trust Through Finance & Real Estate
                </h2>

                <p className="text-gray-600 leading-relaxed mb-5">
                  YouWe Group aims to simplify financial decisions and
                  property requirements through reliable and customer-focused
                  services.
                </p>

                <p className="text-gray-600 leading-relaxed mb-7">
                  Whether you are planning to purchase a home or looking
                  for financial assistance, our team is here to understand
                  your requirements and guide you through the process.
                </p>

                <Link
                  to="/about-us"
                  className="text-[#123E32] font-semibold border-b-2 border-[#C6A45A] pb-1 hover:text-[#C6A45A] transition"
                >
                  Know More About Us →
                </Link>
              </Reveal>
            </ScrollGlide>

            <ScrollGlide offset={-38}>
              <div className="bg-[#123E32] rounded-2xl overflow-hidden text-white flex flex-col shadow-lg">
                <ImageSlider
                  slides={aboutSlides}
                  interval={2600}
                  className="h-48 sm:h-56 w-full"
                />

                <div className="p-6 sm:p-10 flex-1 flex flex-col justify-center">
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                    One Destination,
                    <span className="text-[#C6A45A]">
                      {" "}Multiple Solutions.
                    </span>
                  </h3>

                  <p className="text-gray-200 leading-relaxed">
                    Bringing banking, finance and real estate services
                    together to help you make informed decisions.
                  </p>
                </div>
              </div>
            </ScrollGlide>

          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">

            <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-3">
              What We Offer
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32] mb-4">
              Our Services
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Explore our financial and real estate solutions designed
              around your individual requirements.
            </p>

          </Reveal>

          <StaggerGrid className="grid md:grid-cols-2 gap-6 sm:gap-8">

            {/* Banking & Finance Card */}
            <StaggerItem className="group border border-gray-200 rounded-2xl p-6 sm:p-8 hover:shadow-xl hover:border-[#C6A45A] transition duration-300">

              <ImageSlider
                slides={homeFinanceSlides}
                interval={2700}
                className="mb-6 rounded-xl h-44 sm:h-52"
              />

              <div className="w-14 h-14 bg-[#123E32] rounded-xl flex items-center justify-center text-[#C6A45A] text-2xl mb-6">
                ₹
              </div>

              <h3 className="text-2xl font-bold text-[#123E32] mb-4">
                Banking & Finance
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                Explore financial solutions including home loans,
                personal loans, business loans and loans against property.
              </p>

              <Link
                to="/services/banking-finance"
                className="text-[#123E32] font-semibold group-hover:text-[#C6A45A] transition"
              >
                Explore Finance Services →
              </Link>

            </StaggerItem>

            {/* Real Estate Card */}
            <StaggerItem className="group border border-gray-200 rounded-2xl p-6 sm:p-8 hover:shadow-xl hover:border-[#C6A45A] transition duration-300">

              <ImageSlider
                slides={homeRealEstateSlides}
                interval={2900}
                className="mb-6 rounded-xl h-44 sm:h-52"
              />

              <div className="w-14 h-14 bg-[#123E32] rounded-xl flex items-center justify-center text-[#C6A45A] text-2xl mb-6">
                ⌂
              </div>

              <h3 className="text-2xl font-bold text-[#123E32] mb-4">
                Real Estate
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                Discover residential and commercial property opportunities
                and get assistance in finding a property that matches
                your requirements.
              </p>

              <Link
                to="/services/real-estate"
                className="text-[#123E32] font-semibold group-hover:text-[#C6A45A] transition"
              >
                Explore Real Estate →
              </Link>

            </StaggerItem>

          </StaggerGrid>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-14 sm:py-20 bg-[#F7F8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">

            <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-3">
              Why YouWe Group
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32] mb-4">
              Why Choose Us?
            </h2>

            <p className="text-gray-600">
              We focus on understanding your needs and helping you
              navigate your finance and property requirements.
            </p>

          </Reveal>

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">

            {whyChooseItems.map((item, index) => (

              <StaggerItem
                key={index}
                className="bg-white rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition duration-300"
              >
                <ScrollParallaxImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="mb-5 rounded-lg h-40 sm:h-44"
                />

                <h3 className="text-xl font-bold text-[#123E32] mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </StaggerItem>

            ))}

          </StaggerGrid>
        </div>
      </section>

      {/* 5. Client Testimonials & Milestones */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F7F8F4] border border-gray-200 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm">
            <Reveal className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
              <span className="inline-block bg-[#123E32]/10 border border-[#C6A45A]/40 text-[#123E32] uppercase tracking-[2.5px] text-[11px] sm:text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
                Client Testimonials &amp; Milestones
              </span>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32] mb-3">
                What Our Clients Say
              </h2>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Building relationships through trust, transparency, and timely
                financial &amp; property facilitation.
              </p>
            </Reveal>

            <StaggerGrid className="space-y-4 sm:space-y-5 max-w-5xl mx-auto">
              {clientHighlights.map((client) => (
                <StaggerItem
                  key={client.name}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/90 hover:border-[#C6A45A] hover:shadow-md transition duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3.5">
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <div
                        aria-hidden="true"
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#123E32] text-[#C6A45A] font-bold text-base sm:text-lg flex items-center justify-center shrink-0 border border-[#C6A45A]/40 shadow-sm"
                      >
                        {client.initials}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold text-[#123E32] truncate">
                          {client.name}
                        </h3>

                        <p className="text-xs sm:text-sm text-gray-600 flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#123E32]">
                            <Landmark
                              size={14}
                              className="text-[#C6A45A] shrink-0"
                            />
                            <span>{client.service}</span>
                          </span>
                          <span className="text-gray-300" aria-hidden="true">
                            |
                          </span>
                          <span className="font-semibold text-[#123E32]">
                            {client.amount}
                          </span>
                          <span className="text-gray-300" aria-hidden="true">
                            |
                          </span>
                          <span className="inline-flex items-center gap-1 text-gray-500">
                            <MapPin
                              size={13}
                              className="text-[#C6A45A] shrink-0"
                            />
                            <span>{client.location}</span>
                          </span>
                        </p>

                        <div
                          className="flex items-center gap-1 mt-1.5"
                          aria-label="5 out of 5 stars"
                        >
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className="fill-[#C6A45A] text-[#C6A45A]"
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:justify-end shrink-0">
                      <span className="bg-[#123E32] text-[#C6A45A] text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full">
                        {client.amount}
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-full bg-[#123E32]/10 text-[#123E32] border border-[#123E32]/20">
                        <MapPin size={13} className="text-[#C6A45A] shrink-0" />
                        <span>{client.location}</span>
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed border-t border-gray-100 pt-3.5">
                    “{client.quote}”
                  </p>
                </StaggerItem>
              ))}
            </StaggerGrid>

            <div className="max-w-5xl mx-auto mt-6 pt-5 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-gray-500">
              <p>
                Client testimonials and home financing milestones facilitated by
                YouWe Group.
              </p>
              <Link
                to="/contact-us"
                className="text-[#123E32] font-semibold hover:text-[#C6A45A] transition shrink-0"
              >
                Start Your Application →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Contact CTA */}
      <section className="bg-[#123E32] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <Reveal className="text-center max-w-2xl mx-auto">

            <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-4">
              Let's Get Started
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-5">
              Have a Finance or Property Requirement?
            </h2>

            <p className="text-gray-200 mb-8 leading-relaxed">
              Tell us what you are looking for. Our team will connect
              with you to understand your requirements.
            </p>

            <Link
              to="/contact-us"
              className="inline-block bg-[#C6A45A] text-[#123E32] px-8 py-3 rounded-md font-semibold hover:bg-[#d8b96f] transition duration-300"
            >
              Contact Us
            </Link>

          </Reveal>
        </div>
      </section>

    </div>
  );
};

export default Home;
