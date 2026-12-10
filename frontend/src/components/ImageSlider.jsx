import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * Auto-advancing stock image slider with fast, smooth crossfade,
 * subtle zoom, hover pause, and manual slide dots.
 */
export default function ImageSlider({
  slides,
  interval = 2500,
  className = "",
  priority = false,
  showCaptions = true,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || !slides || slides.length <= 1) return undefined;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, interval);

    return () => clearInterval(timer);
  }, [isPaused, slides, interval]);

  if (!slides || slides.length === 0) return null;

  const activeSlide = slides[currentIndex];

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence initial={false} mode="sync">
        <motion.img
          key={activeSlide.src}
          src={activeSlide.src}
          alt={activeSlide.alt}
          loading={priority ? "eager" : "lazy"}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Subtle bottom gradient for legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
      />

      {/* Caption & Dot Controls */}
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 flex items-center justify-between gap-3 z-10">
        {showCaptions && activeSlide.caption ? (
          <span className="inline-block bg-[#123E32]/85 backdrop-blur-sm text-white text-xs sm:text-sm font-medium px-3 py-1 rounded-full border border-[#C6A45A]/40 truncate">
            {activeSlide.caption}
          </span>
        ) : (
          <span />
        )}

        {slides.length > 1 && (
          <div className="flex items-center gap-1.5 shrink-0">
            {slides.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`View slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "w-5 bg-[#C6A45A]"
                    : "w-1.5 bg-white/65 hover:bg-white"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
