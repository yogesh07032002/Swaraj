import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../../data/products";

const EASE = [0.22, 1, 0.36, 1];
const pad2 = (n) => String(n).padStart(2, "0");

export default function ProductsHome() {
  const prefersReduced = useReducedMotion();
  const location = useLocation();
  const [activeCategoryId, setActiveCategoryId] = useState(
    PRODUCT_CATEGORIES[0].id
  );

  useEffect(() => {
    if (location.hash === "#our-products") {
      const el = document.getElementById("our-products");
      if (el) {
        const timer = setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
        return () => clearTimeout(timer);
      }
    }
  }, [location.hash]);

  const activeCategory = PRODUCT_CATEGORIES.find(
    (cat) => cat.id === activeCategoryId
  );

  const selectCategory = (id) => {
    setActiveCategoryId((prev) => (prev === id ? prev : id));
  };

  return (
    <section
      id="our-products"
      className="bg-white py-16 sm:py-20 lg:py-24 overflow-x-clip border-t border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <span className="text-[#9c7646] font-semibold uppercase tracking-[3px] text-xs sm:text-sm">
            Product Range
          </span>
          <div className="w-14 h-[2px] bg-[#9c7646] mx-auto mt-3 mb-5" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#222] leading-tight">
            Our Products
          </h2>
          <p className="mt-5 text-gray-600 text-base sm:text-lg leading-7 sm:leading-8">
            Explore our range of office workstations, seating solutions,
            partitions and furniture designed for modern professional spaces.
          </p>
        </motion.div>

        {/* Three Large Interactive Image-Focused Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {PRODUCT_CATEGORIES.map((category, idx) => {
            const isActive = activeCategoryId === category.id;
            return (
              <motion.button
                key={category.id}
                type="button"
                onClick={() => selectCategory(category.id)}
                aria-expanded={isActive}
                aria-controls={`home-product-grid-${category.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: EASE,
                }}
                className={`group relative aspect-[4/3] md:aspect-[4/4] lg:aspect-[5/4] w-full overflow-hidden rounded-lg text-left shadow-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFA736] transition-all duration-300 ${
                  isActive ? "ring-2 ring-[#EFA736]" : ""
                }`}
              >
                <img
                  src={category.image}
                  alt={category.imageAlt || category.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />

                {/* Base Dark Overlay + Hover Brand Tint */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15 transition-opacity duration-300" />
                <div
                  className={`absolute inset-0 bg-[#9c7646]/25 transition-opacity duration-400 ${
                    isActive
                      ? "opacity-60"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                {/* Top Category Number */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  <span className="text-white/90 text-sm font-bold tracking-[2px] tabular-nums bg-black/45 backdrop-blur-xs px-3 py-1 rounded-sm">
                    {pad2(idx + 1)}
                  </span>
                  <span className="text-[#EFA736] text-xs font-semibold uppercase tracking-wider bg-black/55 backdrop-blur-xs px-3 py-1 rounded-sm">
                    {category.products.length} Products
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end text-white">
                  <h3 className="text-2xl lg:text-[26px] font-bold leading-tight">
                    {category.name}
                  </h3>
                  <div className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#EFA736]">
                    <span>
                      {isActive ? "Showing Products" : "Explore Products"}
                    </span>
                    <ArrowRight
                      size={16}
                      className={`transition-transform duration-300 ${
                        isActive
                          ? "translate-x-1"
                          : "group-hover:translate-x-1.5"
                      }`}
                    />
                  </div>
                </div>

                {/* Active Bottom Accent Bar */}
                {isActive && (
                  <motion.span
                    layoutId="home-category-active-bar"
                    className="absolute inset-x-0 bottom-0 h-1 bg-[#EFA736]"
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Animated Product Thumbnail Grid Below Category Cards */}
        <AnimatePresence mode="wait">
          {activeCategory && (
            <motion.div
              key={activeCategory.id}
              id={`home-product-grid-${activeCategory.id}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-8 sm:mt-10 bg-[#f8f4ef] border border-gray-200/90 rounded-lg p-5 sm:p-7 lg:p-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 pb-5 mb-6 border-b border-gray-300/70">
                <div>
                  <span className="text-[#9c7646] uppercase tracking-[2.5px] text-xs font-semibold">
                    Selected Category
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-[#222] mt-1">
                    {activeCategory.name}
                  </h4>
                  <p className="text-sm text-gray-600 mt-1.5 max-w-2xl">
                    {activeCategory.description}
                  </p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#9c7646] bg-white border border-gray-200 px-3.5 py-1.5 rounded-sm tabular-nums">
                  {pad2(activeCategory.products.length)} Items
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {activeCategory.products.map((product, idx) => (
                  <motion.div
                    key={product.slug}
                    initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx * 0.06, 0.36),
                      ease: EASE,
                    }}
                  >
                    <Link
                      to={product.path}
                      className="group flex flex-col h-full bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-[#9c7646] shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="aspect-[4/3] w-full bg-[#f5f0ea] flex items-center justify-center p-2">
                        <img
                          src={product.showcaseImage || product.bannerImage}
                          alt={product.showcaseAlt || product.bannerAlt || product.name}
                          loading="lazy"
                          decoding="async"
                          className="max-w-full max-h-full w-auto h-auto object-contain object-center rounded-sm"
                        />
                      </div>
                      <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2 flex-1">
                        <span className="text-sm sm:text-[15px] font-semibold text-[#222] group-hover:text-[#9c7646] transition-colors duration-200 leading-snug">
                          {product.name}
                        </span>
                        <ArrowRight
                          size={15}
                          className="text-[#9c7646] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
