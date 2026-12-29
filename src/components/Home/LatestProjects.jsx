import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

const EASE = [0.22, 1, 0.36, 1];

export default function LatestProjects() {
  const prefersReduced = useReducedMotion();
  const projects = [
    "/modular-kitchen-design-pune.jpeg",
    "/swaraj-interior-design-pune.jpeg",
    "/premium-interior-design-pune.jpeg",
    "/minimalist-living-room-design-pune.jpeg",
    "/modern-bedroom-interior-pune.jpeg",
    "/modern-workspace-interior-pune.jpeg",
  ];

  return (
    <section className="w-full bg-[#f5f0ea] py-16 sm:py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 lg:mb-16">
          <div className="overflow-hidden">
            <motion.h2
              initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2b2b2b] leading-tight"
            >
              Design Made Real <br />
              Showcasing Latest Projects
            </motion.h2>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
          >
            <p className="text-gray-600 text-base sm:text-lg leading-8">
              Swaraj Interior specializes in creating modern, luxurious and
              functional spaces tailored to your unique needs. From residential
              to commercial projects, we deliver innovative designs and flawless
              execution to create interiors that truly inspire.
            </p>
          </motion.div>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((img, index) => (
            <motion.div
              key={index}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: Math.min(index * 0.085, 0.45),
                ease: EASE,
              }}
              className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group h-[250px] sm:h-[300px] lg:h-[380px] bg-[#ece6dd]"
            >
              <img
                src={img}
                alt={`Swaraj Interior project ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
          className="mt-12 lg:mt-16 border-2 border-white bg-[#f5f0ea]"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 px-6 sm:px-8 lg:px-10 py-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#2b2b2b]">
                Ready To Start New Project With Us?
              </h3>

              <p className="text-gray-500 mt-3 text-sm sm:text-base leading-7 max-w-2xl">
                Let us transform your vision into reality with premium
                craftsmanship, innovative design, and exceptional interior
                solutions.
              </p>
            </div>

            <motion.div
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <Link
                to="/contact"
                className="inline-block bg-[#8b6743] hover:bg-black text-white px-8 py-4 font-semibold transition-colors duration-300 whitespace-nowrap"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
