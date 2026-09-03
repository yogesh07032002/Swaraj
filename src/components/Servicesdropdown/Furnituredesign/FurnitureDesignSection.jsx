import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function FurnitureDesignSection() {
  const furniture = [
    {
      title: "Space Planning",
      desc: "Efficient space planning solutions that maximize functionality, improve movement, and create well-organized residential and commercial interiors.",
    },
    {
      title: "Furniture Layout Design",
      desc: "Customized furniture layouts carefully planned to optimize available space while ensuring comfort, accessibility, and visual balance.",
    },
    {
      title: "Custom Furniture Design",
      desc: "Tailor-made furniture designed according to your dimensions, preferences, interior style, and functional requirements.",
    },
    {
      title: "Material Selection",
      desc: "Expert guidance in choosing premium-quality materials, laminates, veneers, finishes, and hardware for durable and elegant furniture.",
    },
    {
      title: "Color & Finish Consultation",
      desc: "Professional recommendations for colors, textures, and finishes that perfectly complement your interior theme and personal style.",
    },
    {
      title: "Residential Space Planning",
      desc: "Smart furniture planning for bedrooms, living rooms, dining areas, kitchens, and other residential spaces to maximize comfort and utility.",
    },
    {
      title: "Office Space Planning",
      desc: "Modern workspace planning that enhances productivity through efficient workstation layouts, meeting areas, cabins, and storage solutions.",
    },
    {
      title: "Commercial Interior Planning",
      desc: "Comprehensive planning for offices, showrooms, retail outlets, institutions, and commercial buildings with a focus on functionality and aesthetics.",
    },
    {
      title: "3D Design Consultation",
      desc: "Visualize your furniture layout and interior concepts before manufacturing, helping you make informed design decisions with confidence.",
    },
    {
      title: "Complete Project Planning",
      desc: "End-to-end planning services covering concept development, furniture layout, material selection, manufacturing coordination, and installation planning.",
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
            Premium Furniture Design & Space Planning
          </h2>

          <div className="w-24 h-1 bg-[#9c7646] mx-auto rounded-full mt-6"></div>

          <p className="mt-7 text-gray-600 leading-8 text-lg">
            Our Furniture Design & Space Planning services are focused on
            creating intelligent, functional, and visually appealing spaces that
            perfectly suit your lifestyle or business requirements. By combining
            creative design, efficient space utilization, and practical
            planning, we ensure every corner of your space is optimized for
            comfort, productivity, and aesthetics before the manufacturing
            process begins.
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
