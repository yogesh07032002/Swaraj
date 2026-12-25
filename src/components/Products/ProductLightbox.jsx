import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const EASE_OUT = [0.22, 1, 0.36, 1];

export default function ProductLightbox({
  images = [],
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && images[activeIndex];
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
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
    if (distance > 50) onNext();
    if (distance < -50) onPrev();
  };

  const current = isOpen ? images[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Product image viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-10"
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div className="fixed top-4 left-4 right-4 sm:top-6 sm:left-8 sm:right-8 z-[110] flex items-center justify-between pointer-events-none">
            <span className="text-white/90 text-sm sm:text-base font-medium bg-black/50 px-4 py-1.5 rounded-full pointer-events-auto">
              {activeIndex + 1} / {images.length}
            </span>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              aria-label="Close image viewer"
              className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#EFA736] text-white flex items-center justify-center transition-colors duration-300 pointer-events-auto cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFA736]"
            >
              <X size={22} />
            </button>
          </div>

          {/* Prev Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous image"
              className="hidden sm:flex fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-[110] w-12 h-12 rounded-full bg-white/15 hover:bg-[#EFA736] text-white items-center justify-center transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFA736]"
            >
              <ChevronLeft size={26} />
            </button>
          )}

          {/* Next Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next image"
              className="hidden sm:flex fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-[110] w-12 h-12 rounded-full bg-white/15 hover:bg-[#EFA736] text-white items-center justify-center transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFA736]"
            >
              <ChevronRight size={26} />
            </button>
          )}

          {/* Image Container */}
          <div
            className="relative max-w-5xl w-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.alt}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
                className="max-h-[76vh] w-auto max-w-full object-contain rounded-lg shadow-2xl select-none"
                draggable={false}
              />
            </AnimatePresence>

            {current.alt && (
              <p className="mt-4 text-center text-white/85 text-sm sm:text-base max-w-2xl px-2">
                {current.alt}
              </p>
            )}

            {/* Mobile Nav Controls */}
            {images.length > 1 && (
              <div className="flex sm:hidden items-center gap-6 mt-5">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous image"
                  className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#EFA736] text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft size={22} />
                </button>
                <span className="text-white/60 text-xs uppercase tracking-wider">
                  Swipe to navigate
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next image"
                  className="w-11 h-11 rounded-full bg-white/15 hover:bg-[#EFA736] text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight size={22} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
