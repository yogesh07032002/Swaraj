import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import "swiper/css";
import "swiper/css/effect-fade";

const EASE = [0.22, 1, 0.36, 1];

const slides = [
  {
    image: "/home1.jpg",
    title: "Designing For Today, Building For Tomorrow",
    subtitle:
      "Premium furniture manufacturing and interior solutions crafted with precision, elegance, and lasting quality.",
  },
  {
    image: "/home2.jpg",
    title: "Your Dream Space, Designed & Delivered",
    subtitle:
      "From concept to completion, we create customized furniture and interiors tailored to your lifestyle.",
  },
  {
    image: "/home3.jpg",
    title: "Transform Your Space Into Timeless Beauty",
    subtitle:
      "Creating modern interiors with innovative designs, superior craftsmanship, and unmatched attention to detail.",
  },
];

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden bg-[#262525]">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        loop={true}
        speed={1100}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="h-full"
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <SwiperSlide key={`${index}-${slide.title}`}>
              <div className="relative h-screen min-h-[600px] overflow-hidden">
                {/* Background Image (gentle 1.06 -> 1 settle, no aggressive crop) */}
                <motion.img
                  src={slide.image}
                  alt={slide.title}
                  initial={false}
                  animate={{
                    scale: isActive && !prefersReduced ? 1 : 1.04,
                  }}
                  transition={{ duration: 4.8, ease: EASE }}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60" />

                {/* Content */}
                <div className="relative z-10 flex items-center justify-center h-full px-5 sm:px-8 lg:px-10">
                  <div className="max-w-5xl text-center lg:mt-28">
                    {/* Heading Mask Reveal */}
                    <div className="overflow-hidden">
                      <motion.h1
                        key={`title-${index}-${isActive}`}
                        initial={
                          prefersReduced
                            ? false
                            : { y: "100%", opacity: 0 }
                        }
                        animate={
                          isActive
                            ? { y: "0%", opacity: 1 }
                            : { y: "30%", opacity: 0 }
                        }
                        transition={{ duration: 0.78, ease: EASE }}
                        className="text-white font-extrabold uppercase leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-5xl"
                      >
                        {slide.title}
                      </motion.h1>
                    </div>

                    {/* Subtitle */}
                    <motion.p
                      key={`subtitle-${index}-${isActive}`}
                      initial={
                        prefersReduced ? false : { opacity: 0, y: 26 }
                      }
                      animate={
                        isActive
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 16 }
                      }
                      transition={{
                        duration: 0.68,
                        delay: 0.22,
                        ease: EASE,
                      }}
                      className="mt-5 sm:mt-6 text-gray-200 leading-7 sm:leading-8 max-w-3xl mx-auto text-base sm:text-lg md:text-xl lg:text-2xl"
                    >
                      {slide.subtitle}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                      key={`buttons-${index}-${isActive}`}
                      initial={
                        prefersReduced ? false : { opacity: 0, y: 22 }
                      }
                      animate={
                        isActive
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 14 }
                      }
                      transition={{
                        duration: 0.62,
                        delay: 0.42,
                        ease: EASE,
                      }}
                      className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
                    >
                      <motion.div
                        whileHover={prefersReduced ? undefined : { y: -2 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="w-full sm:w-auto"
                      >
                        <Link
                          to="/services"
                          className="block w-full sm:w-auto border-2 border-white text-white px-8 py-3 md:px-10 md:py-4 uppercase font-semibold hover:bg-white hover:text-black transition-colors duration-300 text-center"
                        >
                          Our Services
                        </Link>
                      </motion.div>

                      <motion.div
                        whileHover={prefersReduced ? undefined : { y: -2 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="w-full sm:w-auto"
                      >
                        <Link
                          to="/contact"
                          className="block w-full sm:w-auto bg-[#EFA736] text-white px-8 py-3 md:px-10 md:py-4 uppercase font-semibold hover:bg-white hover:text-black transition-colors duration-300 text-center"
                        >
                          Get Quote
                        </Link>
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}
