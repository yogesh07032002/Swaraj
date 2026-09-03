import React from "react";
import { motion } from "framer-motion";

export default function ExperienceSection() {
  return (
    <section className="bg-white overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

        {/* Left - Experience */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          className="bg-black flex items-center justify-center py-14 sm:py-16 lg:py-16 px-6"
        >
          <div className="text-center">
            <motion.h2
              initial={{ scale: 0.7 }}
              whileInView={{ scale: 1 }}
              transition={{
                duration: 0.6,
                type: "spring",
              }}
              viewport={{ once: true }}
              className="text-white text-5xl sm:text-6xl lg:text-6xl font-bold"
            >
              10+
            </motion.h2>

            <p className="text-white mt-4 text-xl sm:text-2xl font-semibold uppercase tracking-wider">
              Years of Craftsmanship
            </p>
          </div>
        </motion.div>

        {/* Center */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          className="bg-[#9c7646] flex items-center justify-center py-14 sm:py-16 lg:py-20 px-6"
        >
          <div className="text-center">
            <p className="text-white/80 text-sm sm:text-base uppercase tracking-[0.3em] mb-4">
              We Design
            </p>

            <h2 className="text-white text-3xl sm:text-4xl lg:text-4xl font-bold leading-tight">
              Spaces That
              <br />
              Feel Like
              <br />
              <span className="font-bold">You</span>
            </h2>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          className="bg-black flex items-center text-center md:text-left py-12 sm:py-16 lg:py-20 px-6 sm:px-8 lg:px-10"
        >
          <div>
            <p className="text-[#c49a67] text-sm uppercase tracking-[0.2em] font-semibold mb-4">
              Designed With Purpose
            </p>

            <p className="text-white text-base sm:text-lg leading-8">
              Your space should do more than look beautiful — it should
              reflect your lifestyle, support your needs, and make every
              moment feel effortless.
            </p>

            <p className="text-white/70 text-base sm:text-lg leading-8 mt-5">
              From elegant home interiors to productive workspaces, we bring
              together refined aesthetics, smart functionality, and quality
              craftsmanship to create spaces made to last.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}