import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section
      className="relative w-full
      h-[260px]
      sm:h-[320px]
      md:h-[380px]
      lg:h-[420px]
      xl:h-[450px]
      bg-center lg:bg-bottom
      bg-cover
      lg:bg-fixed
      flex items-center justify-center
      overflow-hidden"
      style={{
        backgroundImage: "url('/home2.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-5 sm:px-6 mt-12 lg:mt-26">

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-white font-bold uppercase tracking-wide
          text-3xl
          sm:text-4xl
          md:text-5xl
          lg:text-5xl
          xl:text-5xl"
        >
          About Us
        </motion.h1>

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
            About Us
          </span>
        </motion.div>

        
      </div>
    </section>
  );
}