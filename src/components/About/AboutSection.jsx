import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="bg-[#f8f4ef] py-14 sm:py-16 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-14 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-left lg:text-left"
          >
            <span className="text-[#9c7646] font-semibold text-base sm:text-lg uppercase tracking-wider">
              About Us
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#222]">
              Craft Inspired
              <br />
              Interiors
            </h2>

            <p className="mt-6 lg:mt-8 text-gray-600 leading-8 text-base sm:text-lg">
              Our philosophy is simple — timeless elegance and exceptional
              detail. Each interior is curated with premium materials, bespoke
              elements, and refined aesthetics tailored to your lifestyle.
            </p>
          </motion.div>

          {/* Center Image */}
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-lg shadow-2xl"
          >
            <img
              src="/swaraj-interior-pune-project.jpeg"
              alt="Interior"
              className="w-full h-[300px] sm:h-[420px] lg:h-[500px] object-cover hover:scale-110 duration-700"
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lef lg:text-left"
          >
            <p className="text-gray-600 text-base sm:text-lg leading-8">
              We are a passionate interior design studio dedicated to
              transforming everyday spaces into meaningful experiences. With a
              balance of creativity, functionality, and craftsmanship, we design
              environments that reflect your lifestyle and vision.
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <button
                onClick={() => {
                  document.getElementById("vision")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className="inline-flex items-center gap-4 mt-8 lg:mt-10 bg-[#9c7646] hover:bg-black text-white px-7 sm:px-8 py-3 sm:py-4 rounded-full font-semibold transition-all duration-300"
              >
                KNOW MORE
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#9c7646] flex items-center justify-center">
                  <ArrowUpRight size={18} />
                </span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
