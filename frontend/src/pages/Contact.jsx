
import { useState } from "react";
import { Link } from "react-router-dom";
import contactOfficeImg from "../assets/images/contact-office.jpg";
import { siteConfig } from "../config/siteConfig";
import ImageSlider from "../components/ImageSlider";
import { Reveal, ScrollGlide } from "../components/MotionPrimitives";

const contactHeroSlides = [
  {
    src: contactOfficeImg,
    alt: "Welcoming YouWe Group office lounge and reception area",
    caption: "Welcoming Consultation Space",
  },
  {
    src: "https://images.unsplash.com/photo-1591965293284-79d4586f4520?auto=format&fit=crop&w=1200&q=80",
    alt: "Clean contemporary client meeting lounge",
    caption: "Dedicated Client Support",
  },
];

const contactSupportSlides = [
  {
    src: "https://images.unsplash.com/photo-1560264280-88b68371db39?auto=format&fit=crop&w=1200&q=80",
    alt: "YouWe Group customer support and advisory team at their desks",
    caption: "Responsive Enquiry Desk",
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    alt: "Advisors collaborating to answer client queries",
    caption: "Coordinated Next Steps",
  },
];
import {
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  ArrowRight,
} from "lucide-react";

// Confirm this number with the client before publishing.
// Use country code and digits only.
const CLIENT_WHATSAPP_NUMBER = siteConfig.whatsappNumber;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Banking & Finance",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello YouWe Group,

I have a new enquiry.

Name: ${formData.name}
Mobile: ${formData.phone}
Email: ${formData.email || "Not provided"}
Service: ${formData.service}

Message:
${formData.message}

Please contact me regarding my enquiry.
    `;

    const whatsappURL = `https://wa.me/${CLIENT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full">

      {/* 1. Hero Section */}
      <section className="bg-[#123E32] text-white py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            <div className="lg:col-span-7 max-w-3xl">
              <Reveal>
                <p className="text-[#C6A45A] uppercase tracking-[3px] text-xs sm:text-sm font-semibold mb-4 sm:mb-5">
                  Get In Touch
                </p>

                <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-5 sm:mb-6">
                  Contact{" "}
                  <span className="text-[#C6A45A]">
                    YouWe Group
                  </span>
                </h1>

                <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                  Have a loan, property or partnership enquiry?
                  Share your requirements and our team will get
                  back to you.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <ScrollGlide offset={38}>
                <ImageSlider
                  slides={contactHeroSlides}
                  interval={2500}
                  priority
                  className="rounded-2xl shadow-2xl border border-[#C6A45A]/30 aspect-[16/10]"
                />
              </ScrollGlide>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Contact Information & Form */}
      <section className="py-14 sm:py-20 bg-[#F7F8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">

            {/* Contact Information */}
            <ScrollGlide offset={26} className="lg:col-span-2">
              <Reveal>

              <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-3">
                Contact Information
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#123E32] mb-5">
                We'd Love to Hear From You
              </h2>

              <p className="text-gray-600 leading-7 mb-10">
                Whether you're exploring loan options or looking
                for your next property, feel free to connect with us.
                We're here to understand your requirements.
              </p>

              {/* Phone */}
              <div className="flex items-start gap-5 mb-8">

                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#123E32] text-[#C6A45A] flex items-center justify-center">
                  <Phone size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#123E32] mb-2">
                    Call Us
                  </h3>

                  <a
                    href={`tel:+${siteConfig.whatsappNumber}`}
                    className="text-gray-600 hover:text-[#C6A45A] transition"
                  >
                    {siteConfig.contactPhoneDisplay}
                  </a>
                </div>

              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-5 mb-8">

                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#123E32] text-[#C6A45A] flex items-center justify-center">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#123E32] mb-2">
                    WhatsApp Enquiries
                  </h3>

                  <p className="text-gray-600 text-sm leading-6">
                    Submit your enquiry through our contact form
                    and continue on WhatsApp.
                  </p>
                </div>

              </div>

              {/* Email */}
              <div className="flex items-start gap-5">

                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#123E32] text-[#C6A45A] flex items-center justify-center">
                  <Mail size={22} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-semibold text-[#123E32] mb-2">
                    Email Us
                  </h3>

                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="text-gray-600 text-sm hover:text-[#C6A45A] transition break-all"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </div>

              </div>

              <ImageSlider
                slides={contactSupportSlides}
                interval={2700}
                className="mt-10 rounded-2xl shadow-sm border border-gray-200 h-56"
              />

              </Reveal>
            </ScrollGlide>

            {/* Contact Form */}
            <Reveal delay={0.25} className="lg:col-span-3">

              <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-7 md:p-10">

                <h2 className="text-2xl font-bold text-[#123E32] mb-3">
                  Send Us an Enquiry
                </h2>

                <p className="text-gray-500 text-sm mb-8">
                  Fill in the details below. We'll help you
                  connect with the right team.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* Name & Phone */}
                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        maxLength={100}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32] focus:ring-1 focus:ring-[#123E32] transition"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mobile Number *
                      </label>

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter 10-digit mobile number"
                        pattern="[6-9][0-9]{9}"
                        title="Enter a valid 10-digit Indian mobile number"
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32] focus:ring-1 focus:ring-[#123E32] transition"
                      />
                    </div>

                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      maxLength={150}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#123E32] focus:ring-1 focus:ring-[#123E32] transition"
                    />
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      What are you interested in? *
                    </label>

                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none bg-white focus:border-[#123E32] focus:ring-1 focus:ring-[#123E32] transition"
                    >
                      <option value="Banking & Finance">
                        Banking & Finance
                      </option>

                      <option value="Real Estate">
                        Real Estate
                      </option>

                      <option value="Partnership">
                        Partnership
                      </option>

                      <option value="General Enquiry">
                        General Enquiry
                      </option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Message *
                    </label>

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your requirements..."
                      rows="5"
                      maxLength={1000}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-[#123E32] focus:ring-1 focus:ring-[#123E32] transition"
                    />
                  </div>

                  {/* Privacy Notice */}
                  <p className="text-xs text-gray-500 leading-6">
                    By submitting this form, you agree that YouWe Group
                    may contact you regarding your enquiry. Please do not
                    include sensitive financial or identity documents.
                  </p>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#123E32] text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-[#1b5948] transition duration-300"
                  >
                    Continue to WhatsApp
                    <Send size={18} />
                  </button>

                  <p className="text-xs text-gray-400">
                    WhatsApp will open with your message prefilled.
                    You must press Send in WhatsApp to deliver it.
                  </p>

                </form>

              </div>

            </Reveal>

          </div>

        </div>
      </section>

      {/* 3. Bottom CTA */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="bg-[#123E32] rounded-2xl p-6 sm:p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8">

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Looking for Finance or Property Assistance?
              </h2>

              <p className="text-gray-300 leading-relaxed">
                Explore our services and find the right next step.
              </p>
            </div>

            <Link
              to="/services"
              className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-3 bg-[#C6A45A] text-[#123E32] px-7 py-3 rounded-lg font-semibold hover:bg-[#d8b96f] transition"
            >
              Explore Services
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>
      </section>

    </div>
  );
};

export default Contact;
