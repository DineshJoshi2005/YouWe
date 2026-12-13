
import { Link } from "react-router-dom";
import logoImg from "../assets/images/logo.jpeg";
import { siteConfig } from "../config/siteConfig";
import {
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#123E32] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Company Information */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <img
                src={logoImg}
                alt="YouWe Group logo"
                className="h-14 w-14 rounded-xl object-cover border border-[#C6A45A]/30 shadow-sm"
              />
              <h2 className="text-2xl font-bold">
                YouWe <span className="text-[#C6A45A]">Group</span>
              </h2>
            </Link>

            <p className="text-gray-300 text-sm leading-7 mb-6">
              Your Trusted Partner in Property & Finance.
              We aim to simplify your financial journey and
              property requirements with customer-focused solutions.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C6A45A] hover:text-[#123E32] transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z" />
                </svg>
              </a>

              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C6A45A] hover:text-[#123E32] transition"
              >
                <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                </svg>
              </a>

              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C6A45A] hover:text-[#123E32] transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>

              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C6A45A] hover:text-[#123E32] transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>

              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter (X)"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C6A45A] hover:text-[#123E32] transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:text-[#C6A45A] transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about-us" className="hover:text-[#C6A45A] transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/services" className="hover:text-[#C6A45A] transition">
                  Our Services
                </Link>
              </li>

              <li>
                <Link to="/faqs" className="hover:text-[#C6A45A] transition">
                  FAQs
                </Link>
              </li>

              <li>
                <Link to="/contact-us" className="hover:text-[#C6A45A] transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Our Services
            </h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <Link
                  to="/services/banking-finance"
                  className="hover:text-[#C6A45A] transition flex items-center gap-2"
                >
                  Banking & Finance
                  <ArrowUpRight size={14} />
                </Link>
              </li>

              <li>
                <Link
                  to="/services/real-estate"
                  className="hover:text-[#C6A45A] transition flex items-center gap-2"
                >
                  Real Estate
                  <ArrowUpRight size={14} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Get In Touch
            </h3>

            <ul className="space-y-5 text-sm text-gray-300">

              <li className="flex items-center gap-3">
                <Phone className="text-[#C6A45A] shrink-0" size={18} />
                <a
                  href={`tel:${siteConfig.contactPhone}`}
                  className="hover:text-[#C6A45A] transition"
                >
                  {siteConfig.contactPhone}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="text-[#C6A45A] shrink-0" size={18} />
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="hover:text-[#C6A45A] transition break-all"
                >
                  {siteConfig.contactEmail}
                </a>
              </li>

            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            <p className="text-gray-400 text-sm text-center">
              © {new Date().getFullYear()} {siteConfig.siteName}. All rights reserved.
            </p>

            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link
                to="/privacy-policy"
                className="hover:text-[#C6A45A] transition"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms"
                className="hover:text-[#C6A45A] transition"
              >
                Terms & Conditions
              </Link>
            </div>

          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
