
import { createBrowserRouter } from "react-router-dom";

// Layout
import MainLayout from "./layout/MainLayout";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import NotFound from "./pages/NotFound";

// Service Pages
import Services from "./pages/services/Services";
import BankingFinance from "./pages/services/BankingFinance";
import RealEstate from "./pages/services/RealEstate";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "about-us",
                element: <About />,
            },
            {
                path: "services",
                element: <Services />,
            },
            {
                path: "services/banking-finance",
                element: <BankingFinance />,
            },
            {
                path: "services/real-estate",
                element: <RealEstate />,
            },
            {
                path: "contact-us",
                element: <Contact />,
            },
            {
                path: "faqs",
                element: <FAQ />,
            },
            {
                path: "privacy-policy",
                element: <PrivacyPolicy />,
            },
            {
                path: "terms",
                element: <TermsConditions />,
            },
            {
                path: "*",
                element: <NotFound />,
            },
        ],
    },
]);

export default router;
