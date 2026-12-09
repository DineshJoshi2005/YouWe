
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from './Footer.jsx';


const MainLayout = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (!hash) {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);

    return (
        <div className="min-h-screen flex flex-col overflow-x-clip">
            <Navbar />

            <main className="flex-1 pt-16 md:pt-20">
                <Outlet />
            </main>

            <Footer/>
        </div>
    );
};

export default MainLayout;
