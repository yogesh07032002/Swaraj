import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Maximize2, ArrowRight } from "lucide-react";
import ProductLightbox from "./ProductLightbox";

const EASE = [0.22, 1, 0.36, 1];

export default function ProductDetailPage({ product }) {
  const prefersReduced = useReducedMotion();

  // Derived per-product lightbox state (resets cleanly on product switch)
  const [lightboxState, setLightboxState] = useState({
    slug: product.slug,
    index: null,
    direction: 1,
  });

  const gallery = product.gallery || [];
  const lightboxIndex =
    lightboxState.slug === product.slug ? lightboxState.index : null;
  const lightboxDirection =
    lightboxState.slug === product.slug ? lightboxState.direction : 1;

  // Per-product SEO title & meta description (restored cleanly on unmount)
  useEffect(() => {
    const prevTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const createdMeta = !metaDesc;
    const targetMeta = metaDesc || document.createElement("meta");
    const prevDesc = metaDesc?.getAttribute("content") ?? "";

    document.title = product.metaTitle || `${product.name} | Swaraj Interior`;
    if (createdMeta) {
      targetMeta.setAttribute("name", "description");
      document.head.appendChild(targetMeta);
    }
    targetMeta.setAttribute("content", product.metaDescription || "");

    return () => {
      document.title = prevTitle;
      if (createdMeta) {
        targetMeta.remove();
      } else {
        targetMeta.setAttribute("content", prevDesc);
      }
    };
  }, [product]);

  const handleLightboxOpen = useCallback(
    (idx) => {
      setLightboxState({ slug: product.slug, index: idx, direction: 1 });
    },
    [product.slug]
  );

  const handleLightboxClose = useCallback(() => {
    setLightboxState({ slug: product.slug, index: null, direction: 1 });
  }, [product.slug]);

  const handleLightboxPrev = useCallback(() => {
    setLightboxState((prev) => {
      const idx = prev.slug === product.slug ? prev.index : null;
      return {
        slug: product.slug,
        index:
          idx === null ? null : (idx - 1 + gallery.length) % gallery.length,
        direction: -1,
      };
    });
  }, [gallery.length, product.slug]);

  const handleLightboxNext = useCallback(() => {
    setLightboxState((prev) => {
      const idx = prev.slug === product.slug ? prev.index : null;
      return {
        slug: product.slug,
        index: idx === null ? null : (idx + 1) % gallery.length,
        direction: 1,
      };
    });
  }, [gallery.length, product.slug]);

  const showcaseImage = product.showcaseImage || product.bannerImage;
  const showcaseAlt = product.showcaseAlt || product.bannerAlt || product.name;

  // Shared Enquire Now micro-interaction link
  const renderEnquireButton = (fullWidthMobile = false) => (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -1 }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.25, ease: EASE }}
      className={fullWidthMobile ? "w-full sm:w-auto" : "inline-block"}
    >
      <Link
        to="/contact"
        className={`group inline-flex items-center justify-center gap-2.5 bg-[#9c7646] hover:bg-[#262525] text-white px-7 py-3.5 text-sm font-semibold uppercase tracking-wider rounded-sm transition-colors duration-300 ${
          fullWidthMobile ? "w-full sm:w-auto" : ""
        }`}
      >
        <span>Enquire Now</span>
        <ArrowRight
          size={16}
          className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
        />
      </Link>
    </motion.div>
  );

  return (
    <motion.div
      key={product.slug}
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: 0.28, ease: EASE }}
      className="bg-white overflow-x-clip"
    >
      {/* =====================================================
          SECTION 01 – PREMIUM FIXED-IMAGE PRODUCT HERO
          Navbar heights: mobile/tablet = 64px, desktop (lg) = 144px
          Balanced spacing below Navbar:
            Mobile  : 64 + 20 = 84px
            Tablet  : 64 + 24 = 88px
            Desktop : 144 + 32 = 176px
      ====================================================== */}
      <section className="bg-[#faf8f5] pt-[84px] sm:pt-[88px] lg:pt-[176px] pb-12 sm:pb-14 lg:pb-16 border-b border-gray-200/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:grid lg:grid-cols-[48%_1fr] gap-7 lg:gap-12 xl:gap-14 items-center">
            {/* LEFT COLUMN: Choreographed Content Reveal */}
            <div className="w-full lg:col-start-1 lg:row-start-1 order-1">
              {/* 1. Breadcrumb (350-450ms) */}
              <motion.nav
                aria-label="Breadcrumb"
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.04, ease: EASE }}
                className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] text-gray-500 mb-3.5"
              >
                <Link
                  to="/"
                  className="hover:text-[#9c7646] transition-colors duration-250"
                >
                  Home
                </Link>
                <ChevronRight size={13} className="text-gray-400 shrink-0" />
                <Link
                  to="/#our-products"
                  className="hover:text-[#9c7646] transition-colors duration-250"
                >
                  Products
                </Link>
                <ChevronRight size={13} className="text-gray-400 shrink-0" />
                <span className="text-[#9c7646] font-semibold">
                  {product.name}
                </span>
              </motion.nav>

              {/* 2. Category Label (400-500ms) */}
              <motion.span
                initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
                className="block text-[#9c7646] uppercase tracking-[2.5px] font-semibold text-[11px] sm:text-xs"
              >
                {product.categoryName}
              </motion.span>

              {/* 3. Product Heading Mask Reveal (600-800ms) */}
              <div className="overflow-hidden mt-2">
                <motion.h1
                  initial={prefersReduced ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.18, ease: EASE }}
                  className="text-2xl sm:text-3xl lg:text-[2.35rem] xl:text-[2.5rem] font-bold text-[#222] leading-[1.14] tracking-tight"
                >
                  {product.name}
                </motion.h1>
              </div>

              {/* Accent hairline divider */}
              <motion.div
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
                className="w-12 h-[2px] bg-[#9c7646] mt-4 origin-left"
              />

              {/* 4 & 5. Desktop Description + CTA */}
              <div className="hidden lg:block mt-5">
                <div className="space-y-3.5">
                  {product.paragraphs.map((para, idx) => (
                    <motion.p
                      key={idx}
                      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.58,
                        delay: 0.34 + idx * 0.11,
                        ease: EASE,
                      }}
                      className="text-gray-600 text-[15px] leading-7"
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.54, ease: EASE }}
                  className="mt-6"
                >
                  {renderEnquireButton(false)}
                </motion.div>
              </div>
            </div>

            {/* RIGHT COLUMN: Cinematic Clip-Path Hero Image Reveal (800-1000ms, completely static afterward) */}
            <motion.div
              className="w-full lg:col-start-2 lg:row-start-1 order-2"
              initial={
                prefersReduced
                  ? false
                  : { clipPath: "inset(0 100% 0 0)" }
              }
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
            >
              <div className="w-full aspect-[16/10] lg:max-h-[380px] overflow-hidden rounded-lg bg-[#ece6dd]">
                <motion.img
                  src={showcaseImage}
                  alt={showcaseAlt}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  initial={
                    prefersReduced
                      ? false
                      : { scale: 1.06, opacity: 0.6 }
                  }
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.95, delay: 0.12, ease: EASE }}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>

            {/* MOBILE: Description + CTA stacked below hero image */}
            <div className="w-full lg:hidden order-3">
              <div className="space-y-3">
                {product.paragraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25 + idx * 0.08,
                      ease: EASE,
                    }}
                    className="text-gray-600 text-sm sm:text-[15px] leading-7"
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.42, ease: EASE }}
                className="mt-5"
              >
                {renderEnquireButton(true)}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          SECTION 02 – EXPLORE THE COLLECTION (4×2 / 3 / 2 GRID)
      ====================================================== */}
      {gallery.length > 0 && (
        <section className="py-12 sm:py-14 lg:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            {/* Heading Mask Reveal (triggers once on scroll) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mb-7 sm:mb-8"
            >
              <div className="overflow-hidden">
                <motion.h2
                  initial={prefersReduced ? false : { y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, ease: EASE }}
                  className="text-2xl sm:text-3xl font-bold text-[#222] leading-tight"
                >
                  Explore the Collection
                </motion.h2>
              </div>
              <motion.div
                initial={prefersReduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
                className="w-12 h-[2px] bg-[#9c7646] mt-3 origin-left"
              />
            </motion.div>

            {/* Staggered Scroll-Triggered Catalogue Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {gallery.map((img, idx) => (
                <motion.button
                  key={`${product.slug}-g-${idx}`}
                  type="button"
                  onClick={() => handleLightboxOpen(idx)}
                  aria-label={`View larger photograph: ${img.alt}`}
                  initial={
                    prefersReduced
                      ? false
                      : {
                          opacity: 0,
                          y: 18,
                          clipPath: "inset(10% 0 0 0)",
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    clipPath: "inset(0% 0 0 0)",
                  }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.62,
                    delay: Math.min(idx * 0.09, 0.63),
                    ease: EASE,
                  }}
                  className="group relative aspect-[4/3] lg:max-h-[220px] w-full overflow-hidden rounded-md bg-[#f5f0ea] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFA736]"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.045]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/26 transition-colors duration-300 flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-white/92 text-[#222] flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-out">
                      <Maximize2 size={16} />
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================
          SECTION 03 – COMPACT ENQUIRY CTA
      ====================================================== */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="bg-[#262525] text-white rounded-lg px-6 py-8 sm:px-10 sm:py-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left"
          >
            <div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
                Let&apos;s Plan Your{" "}
                <span className="text-[#EFA736]">Workspace.</span>
              </h2>
              <p className="mt-2 text-gray-300 text-sm sm:text-[15px] max-w-xl leading-6">
                Connect with Swaraj Interior to discuss furniture solutions
                tailored to your space and requirements.
              </p>
            </div>

            <motion.div
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="w-full sm:w-auto shrink-0"
            >
              <Link
                to="/contact"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#EFA736] hover:bg-white text-white hover:text-[#262525] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider rounded-sm transition-colors duration-300 whitespace-nowrap"
              >
                <span>Enquire Now</span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Premium Full-Screen Lightbox */}
      <ProductLightbox
        images={gallery}
        activeIndex={lightboxIndex}
        direction={lightboxDirection}
        onClose={handleLightboxClose}
        onPrev={handleLightboxPrev}
        onNext={handleLightboxNext}
      />
    </motion.div>
  );
}
