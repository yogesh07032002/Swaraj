import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function B2CSection() {
  const furniture = [
    {
      title: "Bedroom Furniture",
      desc: "Premium beds, wardrobes, bedside tables, and dressers designed to create comfortable, stylish, and functional bedroom interiors.",
    },
    {
      title: "Living Room Furniture",
      desc: "Elegant sofa sets, TV units, coffee tables, and display units crafted to enhance comfort and elevate your living space.",
    },
    {
      title: "Dining Room Furniture",
      desc: "Modern dining tables, chairs, and storage units designed to bring families together with style, durability, and everyday functionality.",
    },
    {
      title: "Modular Wardrobes",
      desc: "Customized modular wardrobes with smart storage solutions, premium finishes, and designs tailored to your available space.",
    },
    {
      title: "TV Units & Entertainment Centers",
      desc: "Contemporary TV units and entertainment consoles that combine elegant aesthetics with practical storage solutions.",
    },
    {
      title: "Customized Home Furniture",
      desc: "Tailor-made furniture designed according to your lifestyle, room dimensions, interior theme, and personal preferences.",
    },
    {
      title: "Kitchen & Storage Solutions",
      desc: "Functional storage cabinets, utility units, and modular solutions that maximize space while maintaining a clean and organized home.",
    },
    {
      title: "Kids' Room Furniture",
      desc: "Safe, durable, and creative furniture solutions for children's bedrooms, study areas, and play spaces with modern designs.",
    },
    {
      title: "Premium Sofa Solutions",
      desc: "Comfortable and stylish sofa sets available in various designs, fabrics, and finishes to complement every home interior.",
    },
    {
      title: "Complete Home Furniture",
      desc: "End-to-end home furnishing solutions covering design consultation, manufacturing, delivery, installation, and after-sales support for a hassle-free experience.",
    },
  ];
  return (
    <section className="bg-white py-16 lg:py-4 -mt-16">
      <div className="max-w-[1600px] mx-auto px-5 lg:px-8">
        {/* Heading */}
        <div
          className="text-left md:text-center max-w-6xl mx-auto"
          data-aos="fade-up"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-[#9c7646]/10 text-[#9c7646] text-sm font-semibold uppercase tracking-[3px]">
            Our Products
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl lg:text-5xl font-bold text-[#222] leading-tight">
            Premium B2C Furniture Solutions
          </h2>

          <div className="w-24 h-1 bg-[#9c7646] mx-auto rounded-full mt-6"></div>

          <p className="mt-7 text-gray-600 leading-8 text-lg">
            Our B2C furniture solutions are crafted to bring your dream home to
            life with customized designs, premium materials, and expert
            craftsmanship. Whether you're furnishing a single room or your
            entire home, we manage every stage—from consultation and design to
            manufacturing, delivery, and installation—ensuring a seamless
            experience and furniture that perfectly reflects your lifestyle,
            enhances everyday comfort, and adds lasting value to your home.
          </p>
        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-10 md:mt-16">
          {furniture.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group relative overflow-hidden border border-gray-200 bg-white p-6 hover:border-[#9c7646] hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500"
            >
              {/* Top Border */}
              <div className="absolute top-0 left-0 h-1 w-0 bg-[#9c7646] group-hover:w-full transition-all duration-500"></div>

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-[#9c7646]/10 flex items-center justify-center group-hover:bg-[#9c7646] transition-all duration-500">
                <FaCheckCircle className="text-2xl text-[#9c7646] group-hover:text-white transition-all duration-500" />
              </div>

              {/* Content */}
              <h3 className="mt-6 text-xl font-bold text-[#222] group-hover:text-[#9c7646] transition-colors duration-300">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7 text-sm">
                {item.desc}
              </p>

              {/* Bottom Line */}
              <div className="mt-6 h-[2px] w-10 bg-[#9c7646] group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
