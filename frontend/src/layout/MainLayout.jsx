
import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import Navbar from "./Navbar.jsx";
import Footer from './Footer.jsx';


const MainLayout = () => {
    const { pathname, hash } = useLocation();
    const lenisRef = useRef(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return undefined;

        const lenis = new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });
        lenisRef.current = lenis;

        let rafId = 0;
        const raf = (time) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (!hash) {
            if (lenisRef.current) {
                lenisRef.current.scrollTo(0, { immediate: true });
            } else {
                window.scrollTo(0, 0);
            }
        }
    }, [pathname, hash]);

    return (
        <MotionConfig reducedMotion="user">
            <div className="min-h-screen flex flex-col overflow-x-clip">
                <Navbar />

                <main className="flex-1 pt-16 md:pt-20">
                    <Outlet />
                </main>

                <Footer/>
            </div>
        </MotionConfig>
    );
};

export default MainLayout;
