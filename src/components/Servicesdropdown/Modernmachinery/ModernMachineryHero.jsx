
import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ModernMachineryHero() {
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden
      h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px] xl:h-[460px]
      bg-cover bg-center lg:bg-center bg-no-repeat lg:bg-fixed"
      style={{
        backgroundImage: "url('/custom-furniture-design-pune.jpeg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-5 sm:px-6 mt-12 lg:mt-26">
        {/* Title */}
        <h1
          data-aos="fade-up"
          data-aos-duration="1000"
          className="text-white font-bold uppercase tracking-wider
          text-3xl sm:text-4xl md:text-5xl lg:text-5xl"
        >
          Furniture Manufacturing & Modern Machinery
        </h1>


        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 mt-5
          text-sm
          sm:text-base
          md:text-lg"
        >
          <Link
            to="/"
            className="text-white hover:text-[#EFA736] duration-300"
          >
            Home
          </Link>

          <ChevronRight
            size={18}
            className="text-white"
          />

          <span className="text-[#EFA736] font-semibold">
            Services
          </span>
        </motion.div>
      </div>
    </section>
  );
}