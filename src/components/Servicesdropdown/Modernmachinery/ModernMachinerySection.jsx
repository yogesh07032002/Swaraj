import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function ModernMachinerySection() {
  const furniture = [
    {
      title: "Advanced Machinery",
      desc: "Our manufacturing facility is equipped with modern machinery that ensures precision cutting, shaping, finishing, and high-quality furniture production.",
    },
    {
      title: "Customized Manufacturing",
      desc: "We manufacture furniture according to your exact dimensions, design preferences, material choices, and functional requirements.",
    },
    {
      title: "Office Furniture Production",
      desc: "Specialized manufacturing of executive cabins, workstations, conference tables, reception desks, storage units, and modular office furniture.",
    },
    {
      title: "Residential Furniture",
      desc: "Premium-quality manufacturing of beds, wardrobes, TV units, sofa sets, dining tables, and customized home furniture with elegant finishes.",
    },
    {
      title: "Precision Engineering",
      desc: "Every furniture component is manufactured with exceptional accuracy using advanced technology and skilled craftsmanship for superior quality.",
    },
    {
      title: "Quality Control",
      desc: "Every product undergoes strict quality inspections to ensure durability, flawless finishing, structural strength, and long-lasting performance.",
    },
    {
      title: "Premium Materials",
      desc: "We use carefully selected premium materials, hardware, laminates, and finishes to deliver furniture that is both durable and aesthetically appealing.",
    },
    {
      title: "Efficient Production",
      desc: "Our streamlined manufacturing process ensures faster production timelines without compromising on quality or precision.",
    },
    {
      title: "Professional Installation",
      desc: "Beyond manufacturing, we provide safe delivery and expert installation services, ensuring every furniture piece is perfectly assembled on-site.",
    },
    {
      title: "End-to-End Manufacturing",
      desc: "From design consultation and material selection to production, quality inspection, delivery, and installation, we provide complete furniture manufacturing solutions.",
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
            We leverage state-of-the-art manufacturing technology and modern
            production techniques to deliver high-quality furniture that meets
            the highest industry standards. Our fully equipped manufacturing
            plant enables us to create customized furniture solutions with
            precision engineering, flawless finishing, and long-lasting
            performance, ensuring every product reflects our commitment to
            quality, innovation, and customer satisfaction.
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
