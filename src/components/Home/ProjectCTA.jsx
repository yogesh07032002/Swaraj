import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { Link } from "react-router-dom";

const EASE = [0.22, 1, 0.36, 1];

export default function ProjectCTA() {
  const prefersReduced = useReducedMotion();
  return (
    <section
      className="bg-white py-16 sm:py-20 lg:py-24 overflow-hidden"
      data-aos="fade-up"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        {/* Small Title */}
        <div data-aos="fade-down">
          <span className="text-[#a88458] font-semibold uppercase tracking-wider text-sm sm:text-base">
            Ready For a Project?
          </span>

          <div className="w-14 h-[2px] bg-[#a88458] mx-auto mt-3 mb-6"></div>
        </div>

        {/* Heading */}
        <h2
          data-aos="fade-up"
          data-aos-delay="150"
          className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#222] max-w-4xl mx-auto"
        >
          Ready To Assist & Cast Your
          <br className="hidden sm:block" />
          Impression With A{" "}
          <span className="text-[#a88458]">Designs</span>
        </h2>

        {/* Description */}
        <p
          data-aos="fade-up"
          data-aos-delay="300"
          className="max-w-3xl mx-auto text-gray-500 text-base sm:text-lg leading-7 sm:leading-8 mt-6 sm:mt-8"
        >
          Let us bring your vision to life with thoughtfully designed interiors
          that combine elegance, functionality, and exceptional craftsmanship.
        </p>

        {/* Button */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
          whileHover={prefersReduced ? undefined : { y: -2 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          className="inline-block"
        >
          <Link
            to="/contact"
            className="inline-block mt-8 bg-[#a88458] hover:bg-black duration-300 text-white px-8 sm:px-10 py-3 sm:py-4 font-semibold transition-colors"
          >
            Start Project
          </Link>
        </motion.div>

        {/* Image */}
        <div
          data-aos="zoom-in-up"
          data-aos-delay="600"
          className="relative mt-12 sm:mt-16 lg:mt-20 overflow-hidden rounded-lg shadow-2xl group"
        >
          <img
            src="/premium-living-room-interior.jpeg"
            alt="Project CTA"
            className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30"></div>

          {/* Play Button */}
          <button className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex items-center justify-center">
              {/* Ripple Animation */}
              <span className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-white animate-ping opacity-30"></span>

              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full bg-white/20 backdrop-blur-md border-2 border-white flex items-center justify-center hover:scale-110 transition duration-300">
                <Play
                  size={24}
                  className="text-white ml-1 sm:w-8 sm:h-8 lg:w-10 lg:h-10"
                  fill="white"
                />
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}