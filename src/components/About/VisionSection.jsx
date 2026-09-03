import React from "react";
import { motion } from "framer-motion";

export default function VisionSection() {
  return (
    <section id="vision" className="bg-[#f7f3ee] py-2 sm:py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Card */}
        <div className="bg-white rounded-2xl lg:rounded-3xl shadow-xl overflow-hidden">

          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">

            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 p-6 sm:p-8 md:p-10 lg:p-14 text-left lg:text-left"
            >
              <span className="text-[#9c7646] text-sm sm:text-base lg:text-lg font-semibold uppercase tracking-[3px]">
                Our Vision
              </span>

              <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight text-[#222]">
                Creating Beautiful
                <br />
                Interiors That
                <br />
                Inspire
              </h2>

              <p className="mt-6 text-gray-600 text-base sm:text-lg leading-8">
                Our vision is to transform every space into a timeless
                masterpiece that reflects elegance, comfort, and
                functionality. We focus on creating interiors that enrich
                everyday living while delivering exceptional quality and
                personalized design solutions.
              </p>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 80, scale: 0.9 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 overflow-hidden"
            >
              <img
                src="/modern-dining-room-design-pune.jpeg"
                alt="Vision"
                className="w-full
                h-[260px]
                sm:h-[350px]
                md:h-[450px]
                lg:h-[560px]
                object-cover
                transition-transform
                duration-700
                hover:scale-110"
              />
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}