import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

/**
 * Deliberate, smooth entrance reveal triggered when scrolling into view.
 */
export function Reveal({
  children,
  delay = 0.22,
  direction = "up",
  className = "",
}) {
  const initialOffset =
    direction === "up"
      ? { y: 36, x: 0 }
      : direction === "down"
        ? { y: -36, x: 0 }
        : direction === "left"
          ? { x: 38, y: 0 }
          : direction === "right"
            ? { x: -38, y: 0 }
            : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.85, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered grid container with a deliberate initial delay and sequential cascade.
 */
export function StaggerGrid({
  children,
  className = "",
  stagger = 0.14,
  delayChildren = 0.2,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren,
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual card item inside a StaggerGrid with smooth hover lift.
 */
export function StaggerItem({ children, className = "" }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 32 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.72, ease: EASE_OUT_EXPO },
        },
      }}
      whileHover={{ y: -5, transition: { duration: 0.25, ease: "easeOut" } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-linked motion wrapper that continuously shifts elements along X or Y
 * as the user scrolls past them.
 */
export function ScrollGlide({
  children,
  offset = 42,
  direction = "y",
  className = "",
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rawMove = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const smoothMove = useSpring(rawMove, {
    stiffness: 130,
    damping: 22,
    mass: 0.35,
  });

  const motionStyle =
    direction === "x" ? { x: smoothMove } : { y: smoothMove };

  return (
    <div ref={containerRef} className={className}>
      <motion.div style={motionStyle}>{children}</motion.div>
    </div>
  );
}

/**
 * Scroll-linked parallax image frame: image pans and gently zooms while scrolling.
 */
export function ScrollParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "lazy",
}) {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.08, 1.14]);

  return (
    <div ref={frameRef} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        style={{ y, scale }}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/**
 * Thin top scroll progress indicator synced to page scroll position.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="h-[2.5px] w-full bg-[#C6A45A] origin-left"
    />
  );
}
