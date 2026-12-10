
import { Link } from "react-router-dom";
import loanBusinessImg from "../assets/images/loan-business.jpg";
import ImageSlider from "../components/ImageSlider";
import {
    Reveal,
    StaggerGrid,
    StaggerItem,
    ScrollGlide,
    ScrollParallaxImage,
} from "../components/MotionPrimitives";

const aboutHeroSlides = [
    {
        src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
        alt: "YouWe Group advisory team collaborating in a modern office",
        caption: "Collaborative Client Guidance",
    },
    {
        src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
        alt: "Team working together on financial and property enquiries",
        caption: "Dedicated Team Coordination",
    },
    {
        src: "https://images.unsplash.com/photo-1639485529326-a12df10446c4?auto=format&fit=crop&w=1200&q=80",
        alt: "Modern glass conference room for client consultations",
        caption: "Transparent Communication",
    },
];
const whatWeDoSlides = [
    {
        src: loanBusinessImg,
        alt: "Advisors reviewing client requirements together",
        caption: "Application Coordination",
    },
    {
        src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
        alt: "Team discussing client property and finance needs",
        caption: "Personalised Guidance",
    },
];
const companyStoryBuildingImg =
    "https://images.unsplash.com/photo-1554435493-93422e8220c8?auto=format&fit=crop&w=1200&q=80";
const visionImg =
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80";
const missionImg =
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80";
import {
    Target,
    Eye,
    ShieldCheck,
    Users,
    Handshake,
    MessageCircle,
    ClipboardCheck,
    Headphones,
    Building2,
    Landmark,
    HeartHandshake,
    CheckCircle2,
} from "lucide-react";

const About = () => {
    const values = [
        {
            icon: <CheckCircle2 size={26} />,
            title: "Clarity",
            description:
                "We believe in clear communication and helping customers understand their available options.",
        },
        {
            icon: <HeartHandshake size={26} />,
            title: "Respect",
            description:
                "We value every customer's individual requirements, preferences and decisions.",
        },
        {
            icon: <ShieldCheck size={26} />,
            title: "Confidentiality",
            description:
                "We understand the importance of handling customer information responsibly.",
        },
        {
            icon: <MessageCircle size={26} />,
            title: "Responsiveness",
            description:
                "We aim to respond to enquiries and keep customers informed throughout the process.",
        },
        {
            icon: <Handshake size={26} />,
            title: "Accountability",
            description:
                "We value responsibility, transparency and professional coordination.",
        },
    ];

    const workflow = [
        {
            number: "01",
            title: "Understand Your Needs",
            description:
                "We listen to your financial or property requirements and understand your expectations.",
        },
        {
            number: "02",
            title: "Explore Opportunities",
            description:
                "We help you explore relevant financing options or property opportunities.",
        },
        {
            number: "03",
            title: "Coordinate the Process",
            description:
                "We assist with enquiries, documentation coordination and the next steps.",
        },
        {
            number: "04",
            title: "Stay Connected",
            description:
                "We aim to provide updates and support through follow-ups and communication.",
        },
    ];

    return (
        <div className="w-full">

            {/* 1. About Hero */}
            <section className="bg-[#123E32] text-white py-14 sm:py-20 lg:py-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

                        <div className="lg:col-span-7 max-w-3xl">
                            <Reveal>
                                <p className="text-[#C6A45A] uppercase tracking-[3px] text-xs sm:text-sm font-semibold mb-4 sm:mb-5">
                                    Who We Are
                                </p>

                                <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-5 sm:mb-6">
                                    About{" "}
                                    <span className="text-[#C6A45A]">
                                        YouWe Group
                                    </span>
                                </h1>

                                <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                                    Your Trusted Partner in Property & Finance.
                                    We aim to make financial and property decisions
                                    easier to navigate through clear communication,
                                    coordination and customer support.
                                </p>

                                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-7 sm:mt-8">
                                    <Link
                                        to="/services"
                                        className="bg-[#C6A45A] text-[#123E32] px-6 sm:px-7 py-3 rounded-md font-semibold text-center hover:bg-[#d8b96f] transition"
                                    >
                                        Explore Our Services
                                    </Link>

                                    <Link
                                        to="/contact-us"
                                        className="border border-white px-6 sm:px-7 py-3 rounded-md font-semibold text-center hover:bg-white hover:text-[#123E32] transition"
                                    >
                                        Contact Us
                                    </Link>
                                </div>
                            </Reveal>
                        </div>

                        <div className="lg:col-span-5">
                            <ScrollGlide offset={42}>
                                <ImageSlider
                                    slides={aboutHeroSlides}
                                    interval={2400}
                                    priority
                                    className="rounded-2xl shadow-2xl border border-[#C6A45A]/30 aspect-[4/3]"
                                />
                            </ScrollGlide>
                        </div>

                    </div>
                </div>
            </section>

            {/* 2. Company Story */}
            <section className="py-14 sm:py-20 bg-[#F7F8F4]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-center">

                        <ScrollGlide offset={26}>
                            <Reveal>
                                <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-3">
                                    Our Story
                                </p>

                                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32] mb-5 sm:mb-6">
                                    Bringing Finance & Real Estate Together
                                </h2>

                                <p className="text-gray-600 leading-8 mb-5">
                                    YouWe Group is a service-focused business working
                                    across financial solutions and real estate assistance.
                                    We aim to simplify the process of exploring loan
                                    options and property opportunities through clear
                                    communication, coordination and customer support.
                                </p>

                                <p className="text-gray-600 leading-8">
                                    Whether you are an individual exploring financing
                                    options, a professional looking for financial
                                    assistance, or a buyer or seller navigating the
                                    property market, we aim to understand your needs
                                    and help you explore relevant opportunities.
                                </p>
                            </Reveal>
                        </ScrollGlide>

                        {/* Visual Card */}
                        <ScrollGlide offset={-36} className="relative">
                            <div className="bg-[#123E32] rounded-2xl p-6 sm:p-10 md:p-12 text-white">

                                <ScrollParallaxImage
                                    src={companyStoryBuildingImg}
                                    alt="Modern corporate glass tower architecture"
                                    className="rounded-xl h-44 mb-6"
                                />

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

                                    <div className="bg-white/10 rounded-xl p-6">
                                        <Landmark
                                            size={35}
                                            className="text-[#C6A45A] mb-5"
                                        />

                                        <h3 className="text-xl font-semibold mb-2">
                                            Finance
                                        </h3>

                                        <p className="text-gray-300 text-sm leading-6">
                                            Explore financing options and application support.
                                        </p>
                                    </div>

                                    <div className="bg-white/10 rounded-xl p-6">
                                        <Building2
                                            size={35}
                                            className="text-[#C6A45A] mb-5"
                                        />

                                        <h3 className="text-xl font-semibold mb-2">
                                            Real Estate
                                        </h3>

                                        <p className="text-gray-300 text-sm leading-6">
                                            Explore residential and commercial properties.
                                        </p>
                                    </div>

                                </div>

                                <div className="mt-7 border-t border-white/20 pt-6">
                                    <h3 className="text-2xl font-bold">
                                        One Group.
                                        <span className="text-[#C6A45A]">
                                            {" "}Two Key Services.
                                        </span>
                                    </h3>

                                    <p className="text-gray-300 text-sm mt-2">
                                        Connecting customers with relevant financial
                                        and property opportunities.
                                    </p>
                                </div>

                            </div>
                        </ScrollGlide>

                    </div>
                </div>
            </section>

            {/* 3. Who We Serve */}
            <section className="py-14 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
                        <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-3">
                            Who We Serve
                        </p>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32] mb-4">
                            Supporting Different Needs
                        </h2>

                        <p className="text-gray-600 leading-relaxed">
                            Our services are designed to assist individuals and
                            businesses with different financial and property
                            requirements.
                        </p>
                    </Reveal>

                    <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {[
                            {
                                title: "Individuals",
                                description:
                                    "People exploring financing options or looking for suitable property opportunities.",
                                icon: <Users size={27} />,
                            },
                            {
                                title: "Salaried Customers",
                                description:
                                    "Working professionals exploring home loans and other financing options.",
                                icon: <Landmark size={27} />,
                            },
                            {
                                title: "Entrepreneurs",
                                description:
                                    "Business owners exploring financial solutions for their requirements.",
                                icon: <Building2 size={27} />,
                            },
                            {
                                title: "Professionals",
                                description:
                                    "Self-employed professionals looking for relevant financial assistance.",
                                icon: <Handshake size={27} />,
                            },
                            {
                                title: "Property Buyers",
                                description:
                                    "Customers exploring residential or commercial property opportunities.",
                                icon: <Target size={27} />,
                            },
                            {
                                title: "Property Sellers",
                                description:
                                    "Property owners looking to connect with potential buyers.",
                                icon: <HeartHandshake size={27} />,
                            },
                        ].map((item, index) => (
                            <StaggerItem
                                key={index}
                                className="p-7 border border-gray-200 rounded-xl hover:border-[#C6A45A] hover:shadow-lg transition duration-300"
                            >
                                <div className="w-12 h-12 rounded-lg bg-[#123E32] text-[#C6A45A] flex items-center justify-center mb-5">
                                    {item.icon}
                                </div>

                                <h3 className="text-xl font-bold text-[#123E32] mb-3">
                                    {item.title}
                                </h3>

                                <p className="text-gray-600 text-sm leading-7">
                                    {item.description}
                                </p>
                            </StaggerItem>
                        ))}

                    </StaggerGrid>
                </div>
            </section>

            {/* 4. What We Do */}
            <section className="py-14 sm:py-20 bg-[#F7F8F4]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid md:grid-cols-2 gap-10 lg:gap-12 items-center">

                        <ScrollGlide offset={26}>
                            <Reveal>
                                <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-3">
                                    What We Do
                                </p>

                                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32] mb-5 sm:mb-6">
                                    Assistance That Starts With Understanding
                                </h2>

                                <p className="text-gray-600 leading-8 mb-8">
                                    From initial enquiries to application coordination
                                    and property discovery, our aim is to make the
                                    process easier to understand and navigate.
                                </p>

                                <div className="space-y-5">

                                    {[
                                        "Finance enquiry assessment",
                                        "Lender introductions",
                                        "Application coordination",
                                        "Property discovery",
                                        "Property site visit coordination",
                                    ].map((item, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <CheckCircle2
                                                size={21}
                                                className="text-[#C6A45A] shrink-0"
                                            />

                                            <p className="text-gray-700 font-medium">
                                                {item}
                                            </p>
                                        </div>
                                    ))}

                                </div>
                            </Reveal>
                        </ScrollGlide>

                        <ScrollGlide offset={-36}>
                            <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm">
                                <ImageSlider
                                    slides={whatWeDoSlides}
                                    interval={2600}
                                    className="rounded-xl h-44 sm:h-52 mb-6"
                                />

                                <div className="w-14 h-14 rounded-xl bg-[#123E32] text-[#C6A45A] flex items-center justify-center mb-6">
                                    <Handshake size={30} />
                                </div>

                                <h3 className="text-2xl font-bold text-[#123E32] mb-4">
                                    Your Requirements Matter
                                </h3>

                                <p className="text-gray-600 leading-8 mb-6">
                                    Every customer has different expectations.
                                    We aim to understand your needs, share relevant
                                    information and coordinate the next steps
                                    based on your requirements.
                                </p>

                                <Link
                                    to="/contact-us"
                                    className="inline-flex items-center gap-2 text-[#123E32] font-semibold hover:text-[#C6A45A] transition"
                                >
                                    Talk to Our Team
                                    <span>→</span>
                                </Link>
                            </div>
                        </ScrollGlide>

                    </div>
                </div>
            </section>

            {/* 5. Vision and Mission */}
            <section className="py-14 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
                        <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-3">
                            Our Purpose
                        </p>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32]">
                            Our Vision & Mission
                        </h2>
                    </Reveal>

                    <StaggerGrid className="grid md:grid-cols-2 gap-6 sm:gap-8">

                        {/* Vision */}
                        <StaggerItem className="bg-[#123E32] text-white p-6 sm:p-9 md:p-12 rounded-2xl">
                            <ScrollParallaxImage
                                src={visionImg}
                                alt="Strategic planning session representing YouWe Group vision"
                                className="rounded-xl h-44 sm:h-48 mb-6 sm:mb-7"
                            />

                            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center text-[#C6A45A] mb-7">
                                <Eye size={30} />
                            </div>

                            <h3 className="text-2xl font-bold mb-5">
                                Our Vision
                            </h3>

                            <p className="text-gray-200 leading-8">
                                To make finance and property decisions easier
                                to navigate through dependable information
                                and attentive service.
                            </p>
                        </StaggerItem>

                        {/* Mission */}
                        <StaggerItem className="bg-[#F7F8F4] p-6 sm:p-9 md:p-12 rounded-2xl">
                            <ScrollParallaxImage
                                src={missionImg}
                                alt="Dedicated team coordinating customer enquiries and goals"
                                className="rounded-xl h-44 sm:h-48 mb-6 sm:mb-7"
                            />

                            <div className="w-14 h-14 rounded-xl bg-[#123E32] flex items-center justify-center text-[#C6A45A] mb-7">
                                <Target size={30} />
                            </div>

                            <h3 className="text-2xl font-bold text-[#123E32] mb-5">
                                Our Mission
                            </h3>

                            <p className="text-gray-600 leading-8">
                                To connect customers with relevant opportunities
                                and support them through enquiries, documentation
                                and follow-ups.
                            </p>
                        </StaggerItem>

                    </StaggerGrid>
                </div>
            </section>

            {/* 6. Our Values */}
            <section className="py-14 sm:py-20 bg-[#F7F8F4]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
                        <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-3">
                            What Guides Us
                        </p>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32] mb-4">
                            Our Core Values
                        </h2>

                        <p className="text-gray-600">
                            The principles that guide our approach to
                            customer communication and service.
                        </p>
                    </Reveal>

                    <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {values.map((value, index) => (
                            <StaggerItem
                                key={index}
                                className="bg-white p-7 rounded-xl border border-gray-100 hover:shadow-lg transition duration-300"
                            >
                                <div className="text-[#C6A45A] mb-5">
                                    {value.icon}
                                </div>

                                <h3 className="text-xl font-bold text-[#123E32] mb-3">
                                    {value.title}
                                </h3>

                                <p className="text-gray-600 text-sm leading-7">
                                    {value.description}
                                </p>
                            </StaggerItem>
                        ))}

                    </StaggerGrid>
                </div>
            </section>

            {/* 7. Our Working Approach */}
            <section className="py-14 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
                        <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-3">
                            How We Work
                        </p>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#123E32] mb-4">
                            A Clearer Path Forward
                        </h2>

                        <p className="text-gray-600 leading-relaxed">
                            We aim to make the journey from your first enquiry
                            to the next steps simple and understandable.
                        </p>
                    </Reveal>

                    <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

                        {workflow.map((step, index) => (
                            <StaggerItem key={index} className="relative">

                                <p className="text-5xl font-bold text-[#C6A45A]/40 mb-5">
                                    {step.number}
                                </p>

                                <h3 className="text-xl font-bold text-[#123E32] mb-3">
                                    {step.title}
                                </h3>

                                <p className="text-gray-600 text-sm leading-7">
                                    {step.description}
                                </p>

                            </StaggerItem>
                        ))}

                    </StaggerGrid>
                </div>
            </section>

            {/* 8. Final CTA */}
            <section className="bg-[#123E32] py-14 sm:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="max-w-3xl mx-auto text-center">

                        <p className="text-[#C6A45A] uppercase tracking-widest text-sm font-semibold mb-4">
                            Let's Connect
                        </p>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-5">
                            Let's Take the Next Step Together
                        </h2>

                        <p className="text-gray-200 leading-relaxed mb-8">
                            Have a loan or property requirement?
                            Talk to our team and share what you are looking for.
                        </p>

                        <Link
                            to="/contact-us"
                            className="inline-flex items-center gap-2 bg-[#C6A45A] text-[#123E32] px-8 py-3 rounded-md font-semibold hover:bg-[#d8b96f] transition"
                        >
                            Get In Touch
                            <span>→</span>
                        </Link>

                    </div>
                </div>
            </section>

        </div>
    );
};

export default About;
