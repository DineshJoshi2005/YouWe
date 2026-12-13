
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logoImg from "../assets/images/logo.jpeg";
import { ScrollProgressBar } from "../components/MotionPrimitives";

const Navbar = () => {
    const [openForPath, setOpenForPath] = useState(null);
    const { pathname } = useLocation();
    const isMenuOpen = openForPath === pathname;

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about-us" },
        { name: "Our Services", path: "/services" },
        { name: "FAQs", path: "/faqs" },
        { name: "Contact Us", path: "/contact-us" },
    ];

    const mobileLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about-us" },
        { name: "Our Services", path: "/services" },
        { name: "Banking & Finance", path: "/services/banking-finance" },
        { name: "Real Estate", path: "/services/real-estate" },
        { name: "FAQs", path: "/faqs" },
        { name: "Contact Us", path: "/contact-us" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 w-full bg-white shadow-sm z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">

                    {/* Logo */}
                    <NavLink to="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                        <img
                            src={logoImg}
                            alt="YouWe Group logo"
                            className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg object-cover shadow-sm"
                        />
                        <span className="text-lg sm:text-xl font-bold text-[#123E32]">
                            YouWe <span className="text-[#C6A45A]">Group</span>
                        </span>
                    </NavLink>

                    {/* Navigation Links */}
                    <ul className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <NavLink
                                    to={link.path}
                                    end={link.path === "/"}
                                    className={({ isActive }) =>
                                        `relative text-sm font-medium transition-colors duration-200
                    ${isActive
                                            ? "text-[#123E32]"
                                            : "text-gray-600 hover:text-[#123E32]"
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            {link.name}
                                            <span
                                                className={`absolute left-0 -bottom-2 h-0.5 bg-[#C6A45A] transition-all duration-300 ${isActive ? "w-full" : "w-0"
                                                    }`}
                                            />
                                        </>
                                    )}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* CTA Button */}
                    <NavLink
                        to="/contact-us"
                        className="hidden md:inline-flex bg-[#123E32] text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-[#1b5948] transition-colors"
                    >
                        Get In Touch
                    </NavLink>

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        onClick={() =>
                            setOpenForPath((prev) => (prev === pathname ? null : pathname))
                        }
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMenuOpen}
                        className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-[#123E32] hover:bg-gray-100 transition-colors"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white shadow-lg">
                    <div className="px-4 py-4 space-y-1">
                        {mobileLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                end={link.path === "/" || link.path === "/services"}
                                onClick={() => setOpenForPath(null)}
                                className={({ isActive }) =>
                                    `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                        isActive
                                            ? "bg-[#123E32]/5 text-[#123E32] border-l-4 border-[#C6A45A]"
                                            : "text-gray-700 hover:bg-gray-50 hover:text-[#123E32]"
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        <div className="pt-3">
                            <NavLink
                                to="/contact-us"
                                onClick={() => setOpenForPath(null)}
                                className="block w-full text-center bg-[#123E32] text-white px-5 py-3 rounded-md text-sm font-semibold hover:bg-[#1b5948] transition-colors"
                            >
                                Get In Touch
                            </NavLink>
                        </div>
                    </div>
                </div>
            )}

            <ScrollProgressBar />
        </nav>
    );
};

export default Navbar;
