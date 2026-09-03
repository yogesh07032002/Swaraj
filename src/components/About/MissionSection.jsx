import React from "react";
import { motion } from "framer-motion";

export default function MissionSection() {
  return (
    <section className="bg-[#f7f3ee] py-14 sm:py-16 lg:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 items-center">

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="overflow-hidden"
            >
              <motion.img
                src="/designer-living-room-interior-pune.jpeg"
                alt="Our Mission"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.6 }}
                className="w-full h-[280px] sm:h-[380px] md:h-[450px] lg:h-[560px] object-cover"
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 md:p-10 lg:p-14"
            >
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="text-[#9c7646] uppercase tracking-[3px] font-semibold text-sm sm:text-base"
              >
                Our Mission
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#222]"
              >
                Designing Spaces
                <br />
                That Reflect
                <br />
                Your Lifestyle
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="mt-6 text-gray-600 text-base sm:text-lg leading-8"
              >
                Our mission is to create inspiring interiors that combine
                creativity, functionality, and timeless elegance. We believe
                every space should tell a unique story while enhancing comfort,
                beauty, and everyday living through thoughtful design and
                exceptional craftsmanship.
              </motion.p>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}