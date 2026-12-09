
import { Link } from "react-router-dom";

const servicesHeroImg =
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80";
const servicesFinanceImg =
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80";
const servicesRealEstateImg =
  "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1200&q=80";
import {
  ArrowRight,
  Landmark,
  Building2,
  CheckCircle2,
  Handshake,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

const services = [
  {
    title: "Banking & Finance",
    image: servicesFinanceImg,
    imageAlt: "Financial charts, digital tablet and planning desk",
    description:
      "Explore suitable financial solutions with guidance throughout the enquiry and application process. We help connect customers with relevant lending opportunities and coordinate the next steps.",
    icon: Landmark,
    features: [
      "Loan enquiry assistance",
      "Lender introductions",
      "Application coordination",
      "Documentation guidance",
      "Follow-up support",
    ],
    link: "/services/banking-finance",
    buttonText: "Explore Finance Services",
  },
  {
    title: "Real Estate",
    image: servicesRealEstateImg,
    imageAlt: "Bright open-concept contemporary residential living space",
    description:
      "Explore property opportunities with assistance at every step. From understanding your requirements to discovering suitable properties and arranging site visits, we help make the process easier.",
    icon: Building2,
    features: [
      "Property discovery assistance",
      "Buying and selling enquiries",
      "Requirement understanding",
      "Property visit coordination",
      "Customer support",
    ],
    link: "/services/real-estate",
    buttonText: "Explore Real Estate",
  },
];

const benefits = [
  {
    icon: Handshake,
    title: "Customer-Focused Approach",
    description:
      "We begin by understanding your requirements and guiding you towards relevant opportunities.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Communication",
    description:
      "We believe in transparent communication and keeping customers informed throughout the process.",
  },
  {
    icon: MessageCircle,
    title: "Dedicated Assistance",
    description:
      "We provide support with enquiries, coordination, documentation and follow-ups.",
  },
];

export default function Services() {
  return (
    <main className="bg-[#F7F8F4] text-gray-800">
      {/* Hero Section */}
      <section className="bg-[#123E32] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-[#C6A45A] font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-4">
                What We Offer
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
                Solutions That Move You Forward
              </h1>

              <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl mt-5 sm:mt-6">
                Whether you are exploring financial opportunities or looking for
                the right property, YouWe Group is here to understand your needs
                and guide you through the process.
              </p>

              <Link
                to="/contact-us"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-3 mt-7 sm:mt-8 bg-[#C6A45A] text-[#123E32] px-7 py-3.5 rounded-md font-semibold hover:bg-white transition"
              >
                Get in Touch
                <ArrowRight size={19} />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-[#C6A45A]/30 aspect-[4/3]">
                <img
                  src={servicesHeroImg}
                  alt="YouWe Group advisors discussing financial and property solutions"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Introduction */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#C6A45A] font-semibold uppercase tracking-widest text-sm mb-3">
              Our Services
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Two Key Areas, One Trusted Partner
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              We bring financial assistance and real estate support together
              to help individuals and businesses explore opportunities with
              greater clarity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-gray-100 shadow-sm hover:shadow-xl transition duration-300"
                >
                  <div className="mb-6 sm:mb-7 rounded-xl overflow-hidden h-44 sm:h-56">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="w-16 h-16 rounded-xl bg-[#123E32]/10 flex items-center justify-center mb-7">
                    <Icon size={32} className="text-[#123E32]" />
                  </div>

                  <h3 className="text-2xl font-bold text-[#123E32] mb-4">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-7">
                    {service.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle2
                          size={18}
                          className="text-[#C6A45A] shrink-0"
                        />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-2 text-[#123E32] font-semibold hover:text-[#C6A45A] transition"
                  >
                    {service.buttonText}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#C6A45A] font-semibold uppercase tracking-widest text-sm mb-3">
              Why YouWe Group
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
              Support Built Around Your Needs
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              Our approach focuses on understanding your requirements,
              providing clear information and helping you navigate the next
              steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div key={benefit.title} className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#123E32]/10 flex items-center justify-center mb-6">
                    <Icon size={30} className="text-[#123E32]" />
                  </div>

                  <h3 className="text-xl font-bold text-[#123E32] mb-3">
                    {benefit.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#123E32] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            Let’s Find the Right Way Forward
          </h2>

          <p className="text-gray-200 mt-5 leading-relaxed">
            Have a finance or property-related enquiry? Share your
            requirements with us and our team will get back to you.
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
