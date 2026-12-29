import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];
const pad2 = (n) => String(n).padStart(2, "0");

export default function ProductLightbox({
  images = [],
  activeIndex,
  direction = 1,
  onClose,
  onPrev,
  onNext,
}) {
  const prefersReduced = useReducedMotion();
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && Boolean(images[activeIndex]);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const closeButtonRef = useRef(null);
  const lastFocusedRef = useRef(null);

  // Capture trigger element & restore focus cleanly on close
  useEffect(() => {
    if (isOpen) {
      lastFocusedRef.current = document.activeElement;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const focusTimer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 40);

      const handleKeyDown = (e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "ArrowLeft") onPrev();
        if (e.key === "ArrowRight") onNext();
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        clearTimeout(focusTimer);
        document.body.style.overflow = prevOverflow;
        window.removeEventListener("keydown", handleKeyDown);
        if (
          lastFocusedRef.current &&
          typeof lastFocusedRef.current.focus === "function"
        ) {
          lastFocusedRef.current.focus();
        }
      };
    }
  }, [isOpen, onClose, onPrev, onNext]);

  const handleTouchStart = (e) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 48) onNext();
    if (distance < -48) onPrev();
  };

  const current = isOpen ? images[activeIndex] : null;
  const slideOffset = prefersReduced ? 0 : direction * 28;

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Product photograph preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.1 : 0.3, ease: EASE }}
          className="fixed inset-0 z-[100] bg-black/94 backdrop-blur-sm flex items-center justify-center px-4 py-16 sm:px-16 sm:py-16 md:px-20"
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Minimal Top Bar */}
          <div className="fixed top-4 left-4 right-4 sm:top-6 sm:left-8 sm:right-8 z-[110] flex items-center justify-between pointer-events-none">
            <span
              className="text-white/90 text-xs sm:text-sm font-medium tracking-widest bg-black/55 px-4 py-1.5 rounded-full tabular-nums pointer-events-auto"
              aria-live="polite"
            >
              {pad2(activeIndex + 1)}{" "}
              <span className="text-white/45 mx-0.5">/</span>{" "}
              {pad2(images.length)}
            </span>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              aria-label="Close image preview"
              className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#EFA736] text-white flex items-center justify-center transition-colors duration-300 pointer-events-auto cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFA736]"
            >
              <X size={21} />
            </button>
          </div>

          {/* Desktop Prev */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous photograph"
              className="hidden sm:flex fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-[110] w-12 h-12 rounded-full bg-white/15 hover:bg-[#EFA736] text-white items-center justify-center transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFA736]"
            >
              <ChevronLeft size={25} />
            </button>
          )}

          {/* Desktop Next */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next photograph"
              className="hidden sm:flex fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-[110] w-12 h-12 rounded-full bg-white/15 hover:bg-[#EFA736] text-white items-center justify-center transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFA736]"
            >
              <ChevronRight size={25} />
            </button>
          )}

          {/* Animated Uncropped Photograph */}
          <div
            className="relative w-full h-full max-w-6xl flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-center min-h-0 flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  initial={{
                    opacity: 0,
                    x: slideOffset,
                    scale: prefersReduced ? 1 : 0.97,
                  }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    x: -slideOffset,
                    scale: prefersReduced ? 1 : 0.97,
                  }}
                  transition={{
                    duration: prefersReduced ? 0.1 : 0.34,
                    ease: EASE,
                  }}
                  className="max-h-[calc(100svh-160px)] sm:max-h-[calc(100svh-140px)] max-w-full w-auto h-auto object-contain object-center rounded-md select-none"
                  draggable={false}
                />
              </AnimatePresence>
            </div>

            {/* Mobile Controls */}
            {images.length > 1 && (
              <div className="flex sm:hidden items-center gap-6 mt-5">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photograph"
                  className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#EFA736] text-white flex items-center justify-center transition-colors duration-250"
                >
                  <ChevronLeft size={21} />
                </button>
                <span className="text-white/55 text-[11px] uppercase tracking-[2px]">
                  Swipe
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photograph"
                  className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#EFA736] text-white flex items-center justify-center transition-colors duration-250"
                >
                  <ChevronRight size={21} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
