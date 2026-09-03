import React from "react";
import {
  Building2,
  FileText,
  Lightbulb,
} from "lucide-react";
import { motion } from "framer-motion";

export default function WhyChooseSection() {
  const features = [
    {
      icon: <Building2 size={42} strokeWidth={1.5} />,
      title: "Custom Interior Design Concepts",
      desc: "Explore our comprehensive interior solutions tailored to your lifestyle and preferences.",
    },
    {
      icon: <FileText size={42} strokeWidth={1.5} />,
      title: "Interior Design & Styling",
      desc: "Premium planning, styling and execution to create timeless living spaces.",
    },
    {
      icon: <Lightbulb size={42} strokeWidth={1.5} />,
      title: "Bespoke Interior Design",
      desc: "Creative and personalized interiors crafted with premium materials and elegant finishes.",
    },
  ];

  return (
    <section className="relative bg-white py-14 sm:py-16 lg:py-24 overflow-hidden">

      {/* Background Text */}
      <h2 className="absolute top-4 sm:top-6 lg:top-8 left-1/2 -translate-x-1/2 text-[40px] sm:text-[70px] lg:text-[120px] font-black uppercase text-[#f6f3ef] whitespace-nowrap select-none">
        WHY US
      </h2>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-10 lg:mb-14 text-center lg:text-left"
        >
          <span className="text-[#9c7646] font-semibold text-lg sm:text-xl">
            Why Choose Us
          </span>

          <div className="w-12 h-[2px] bg-[#9c7646] mt-2 mx-auto lg:mx-0"></div>
        </motion.div>

        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-xl shadow-2xl"
          >
            <motion.img
              src="/residential-interior-design-pune.jpeg"
              alt="Why Choose Us"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.6 }}
              className="w-full h-[260px] sm:h-[380px] lg:h-[450px] object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#222]">
              A Behind-The-Scenes Look At{" "}
              <span className="text-[#9c7646]">Our Agency</span>
            </h2>

            <p className="mt-6 text-gray-600 text-base sm:text-lg leading-8">
              We create inspiring interiors that blend creativity,
              functionality and elegance. Every design is carefully planned
              to reflect your personality while maximizing comfort and
              aesthetics.
            </p>

            <p className="mt-5 text-gray-600 text-base sm:text-lg leading-8">
              Our experienced designers work closely with every client,
              delivering customized solutions with premium craftsmanship
              and attention to every detail.
            </p>
          </motion.div>

        </div>

        {/* Divider */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="border-t border-dashed border-gray-300 my-12 lg:my-16"
        />

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="p-7 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="text-[#9c7646] mb-5">
                {item.icon}
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold text-[#222] mb-4 leading-snug">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-8 text-[15px] sm:text-base">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}