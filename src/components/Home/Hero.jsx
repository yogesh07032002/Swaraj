import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/effect-fade";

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
  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        loop={true}
        speed={1200}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
        }}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={`${index}-${slide.title}`}>
            <div className="relative h-screen min-h-[600px] overflow-hidden">
              {/* Background Image */}
              <motion.img
                src={slide.image}
                alt={slide.title}
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 5, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60"></div>

              {/* Content */}
              <div className="relative z-10 flex items-center justify-center h-full px-5 sm:px-8 lg:px-10">
                <div className="max-w-5xl text-center lg:mt-28">
                  {/* Heading */}
                  <motion.h1
                    key={`title-${index}`}
                    initial={{ opacity: 0, y: 70 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.9,
                      ease: "easeOut",
                    }}
                    className="text-white font-extrabold uppercase leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-5xl"
                  >
                    {slide.title}
                  </motion.h1>

                  {/* Subtitle */}
                  <motion.p
                    key={`subtitle-${index}`}
                    initial={{ opacity: 0, y: 70 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.3,
                      ease: "easeOut",
                    }}
                    className="mt-5 sm:mt-6 text-gray-200 leading-7 sm:leading-8 max-w-3xl mx-auto text-base sm:text-lg md:text-xl lg:text-2xl"
                  >
                    {slide.subtitle}
                  </motion.p>

                  {/* Buttons */}
                  <motion.div
                    key={`buttons-${index}`}
                    initial={{ opacity: 0, y: 70 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.6,
                      ease: "easeOut",
                    }}
                    className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
                  >
                    <Link
                      to="/services"
                      className="w-full sm:w-auto border-2 border-white text-white px-8 py-3 md:px-10 md:py-4 uppercase font-semibold hover:bg-white hover:text-black duration-300 text-center"
                    >
                      Our Services
                    </Link>

                    <Link
                      to="/contact"
                      className="w-full sm:w-auto bg-[#EFA736] text-white px-8 py-3 md:px-10 md:py-4 uppercase font-semibold hover:bg-white hover:text-black duration-300 text-center"
                    >
                      Get Quote
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}