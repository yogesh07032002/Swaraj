import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Maximize2, ArrowRight } from "lucide-react";
import ProductLightbox from "./ProductLightbox";

const EASE = [0.22, 1, 0.36, 1];

export default function ProductDetailPage({ product }) {
  const prefersReduced = useReducedMotion();

  // Derived per-product lightbox state (resets automatically on route switch)
  const [lightboxState, setLightboxState] = useState({
    slug: product.slug,
    index: null,
  });

  const gallery = product.gallery || [];
  const lightboxIndex =
    lightboxState.slug === product.slug ? lightboxState.index : null;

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

  const handleLightboxClose = useCallback(
    () => setLightboxState({ slug: product.slug, index: null }),
    [product.slug]
  );
  const handleLightboxPrev = useCallback(() => {
    setLightboxState((prev) => {
      const idx = prev.slug === product.slug ? prev.index : null;
      return {
        slug: product.slug,
        index:
          idx === null ? null : (idx - 1 + gallery.length) % gallery.length,
      };
    });
  }, [gallery.length, product.slug]);
  const handleLightboxNext = useCallback(() => {
    setLightboxState((prev) => {
      const idx = prev.slug === product.slug ? prev.index : null;
      return {
        slug: product.slug,
        index: idx === null ? null : (idx + 1) % gallery.length,
      };
    });
  }, [gallery.length, product.slug]);

  const showcaseImage = product.showcaseImage || product.bannerImage;
  const showcaseAlt = product.showcaseAlt || product.bannerAlt || product.name;

  return (
    <motion.div
      key={product.slug}
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="bg-white overflow-x-clip"
    >
      {/* =====================================================
          SECTION 01 – COMPACT PRODUCT SPLIT (48% / 52%)
      ====================================================== */}
      <section className="bg-[#faf8f5] pt-20 sm:pt-22 lg:pt-[156px] pb-10 sm:pb-12 lg:pb-14 border-b border-gray-200/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:grid lg:grid-cols-[48%_1fr] gap-6 lg:gap-10 xl:gap-12 items-center">
            {/* LEFT: Breadcrumb, Category, Title (mobile order 1) */}
            <div className="w-full lg:col-start-1 lg:row-start-1 order-1">
              <motion.nav
                aria-label="Breadcrumb"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] text-gray-500 mb-3"
              >
                <Link
                  to="/"
                  className="hover:text-[#9c7646] transition-colors duration-200"
                >
                  Home
                </Link>
                <ChevronRight size={13} className="text-gray-400 shrink-0" />
                <Link
                  to="/#our-products"
                  className="hover:text-[#9c7646] transition-colors duration-200"
                >
                  Products
                </Link>
                <ChevronRight size={13} className="text-gray-400 shrink-0" />
                <span className="text-[#9c7646] font-semibold">
                  {product.name}
                </span>
              </motion.nav>

              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
                className="block text-[#9c7646] uppercase tracking-[2.5px] font-semibold text-[11px] sm:text-xs"
              >
                {product.categoryName}
              </motion.span>

              <div className="overflow-hidden mt-2">
                <motion.h1
                  initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#222] leading-tight tracking-tight"
                >
                  {product.name}
                </motion.h1>
              </div>

              <div className="w-11 h-[2px] bg-[#9c7646] mt-3.5" />

              {/* Desktop paragraphs + CTA */}
              <div className="hidden lg:block mt-4">
                <div className="space-y-3">
                  {product.paragraphs.map((para, idx) => (
                    <motion.p
                      key={idx}
                      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.2 + idx * 0.09,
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
                  transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
                  className="mt-6"
                >
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2.5 bg-[#9c7646] hover:bg-[#262525] text-white px-7 py-3 text-sm font-semibold uppercase tracking-wider rounded-sm transition-colors duration-300"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </motion.div>
              </div>
            </div>

            {/* RIGHT: SINGLE FIXED PRODUCT PHOTOGRAPH (52% desktop, static after entrance) */}
            <motion.div
              className="w-full lg:col-start-2 lg:row-start-1 order-2"
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
              }
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            >
              <div className="w-full aspect-[16/10] lg:max-h-[380px] overflow-hidden rounded-lg bg-[#ece6dd]">
                <img
                  src={showcaseImage}
                  alt={showcaseAlt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>

            {/* MOBILE: Description + CTA directly below single photo */}
            <div className="w-full lg:hidden order-3">
              <div className="space-y-3">
                {product.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-gray-600 text-sm sm:text-[15px] leading-7"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-5">
                <Link
                  to="/contact"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#9c7646] hover:bg-[#262525] text-white px-7 py-3 text-sm font-semibold uppercase tracking-wider rounded-sm transition-colors duration-300"
                >
                  <span>Enquire Now</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          SECTION 02 – EXPLORE THE COLLECTION (4×2 GRID)
      ====================================================== */}
      {gallery.length > 0 && (
        <section className="py-12 sm:py-14 lg:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="mb-7 sm:mb-8"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-[#222] leading-tight">
                Explore the Collection
              </h2>
              <div className="w-12 h-[2px] bg-[#9c7646] mt-3" />
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {gallery.map((img, idx) => (
                <motion.button
                  key={img.src}
                  type="button"
                  onClick={() =>
                    setLightboxState({ slug: product.slug, index: idx })
                  }
                  aria-label={`View larger image: ${img.alt}`}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, clipPath: "inset(8% 0 0 0)" }
                  }
                  whileInView={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: Math.min(idx * 0.06, 0.36),
                    ease: EASE,
                  }}
                  className="group relative aspect-[4/3] lg:max-h-[220px] w-full overflow-hidden rounded-md bg-[#f5f0ea] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFA736]"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/28 transition-colors duration-300 flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-white/92 text-[#222] flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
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
            transition={{ duration: 0.55, ease: EASE }}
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

            <Link
              to="/contact"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#EFA736] hover:bg-white text-white hover:text-[#262525] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider rounded-sm transition-colors duration-300 whitespace-nowrap shrink-0"
            >
              <span>Enquire Now</span>
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Full-Screen Lightbox (prev/next/keyboard/swipe inside lightbox only) */}
      <ProductLightbox
        images={gallery}
        activeIndex={lightboxIndex}
        onClose={handleLightboxClose}
        onPrev={handleLightboxPrev}
        onNext={handleLightboxNext}
      />
    </motion.div>
  );
}
