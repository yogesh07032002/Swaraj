import React from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Home,
  Sofa,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";

export default function ServicesGrid() {
  const services = [
    {
      icon: <BriefcaseBusiness size={42} strokeWidth={1.7} />,
      title: "Office Furniture Manufacturing",
      desc: "Premium office furniture designed and manufactured with modern techniques, ensuring durability, comfort, and professional aesthetics.",
    },
    {
      icon: <Home size={42} strokeWidth={1.7} />,
      title: "Residential Furniture",
      desc: "Elegant and functional home furniture crafted to enhance your living spaces with comfort, quality, and timeless style.",
    },
    {
      icon: <Sofa size={42} strokeWidth={1.7} />,
      title: "Customized Furniture Solutions",
      desc: "Tailor-made furniture solutions created according to your space, style, and functional requirements with premium craftsmanship.",
    },
  ];

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">

          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="group border border-gray-200 bg-white rounded-xl p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 8, scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="w-20 h-20 sm:w-24 sm:h-24 border border-gray-200 flex items-center justify-center text-[#96774D] group-hover:bg-[#96774D] group-hover:text-white duration-500 rounded-lg"
              >
                {item.icon}
              </motion.div>

              {/* Title */}
              <h3 className="mt-8 text-2xl font-bold text-[#222] leading-tight">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-5 text-gray-600 leading-7 text-base">
                {item.desc}
              </p>

              
            </motion.div>
          ))}

        </div>

        {/* View All Services Button */}
        <div className="flex justify-center mt-12">
          <Link
            to="/services"
            className="bg-[#96774D] hover:bg-[#262525] text-white px-10 py-4 font-semibold uppercase tracking-wide rounded-lg transition-all duration-300 inline-flex items-center gap-3"
          >
            View All Services
            <ArrowUpRight size={20} />
          </Link>
        </div>

      </div>
    </section>
  );
}