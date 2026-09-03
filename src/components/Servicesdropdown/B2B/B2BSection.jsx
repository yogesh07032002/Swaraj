import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function B2BSection() {
  const furniture = [
    {
      title: "Corporate Office Solutions",
      desc: "Complete office furniture solutions for corporate offices, startups, and business organizations with customized layouts and premium finishes.",
    },
    {
      title: "Executive Cabins",
      desc: "Elegant executive cabins designed to provide comfort, privacy, and a professional environment for leadership and management teams.",
    },
    {
      title: "Modular Workstations",
      desc: "Ergonomically designed modular workstations that maximize productivity while optimizing office space and workflow efficiency.",
    },
    {
      title: "Conference & Meeting Rooms",
      desc: "Premium conference tables and meeting room furniture designed to encourage collaboration, communication, and professional discussions.",
    },
    {
      title: "Reception & Waiting Areas",
      desc: "Modern reception desks and comfortable waiting area furniture that create a welcoming first impression for clients and visitors.",
    },
    {
      title: "Office Storage Systems",
      desc: "Customized storage cabinets, filing systems, and storage racks designed to keep workplaces organized, secure, and clutter-free.",
    },
    {
      title: "Institutional Furniture",
      desc: "Durable furniture solutions for schools, colleges, training centers, hospitals, banks, and other institutional environments.",
    },
    {
      title: "Retail & Commercial Furniture",
      desc: "Tailor-made furniture for showrooms, retail outlets, restaurants, hotels, and commercial establishments with stylish and functional designs.",
    },
    {
      title: "Bulk Manufacturing",
      desc: "High-capacity manufacturing for large-scale B2B projects with consistent quality, timely delivery, and precision craftsmanship.",
    },
    {
      title: "Turnkey Project Execution",
      desc: "Complete project execution including consultation, design, manufacturing, delivery, installation, and after-sales support for commercial clients.",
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
            Premium B2B Furniture Solutions
          </h2>

          <div className="w-24 h-1 bg-[#9c7646] mx-auto rounded-full mt-6"></div>

          <p className="mt-7 text-gray-600 leading-8 text-lg">
            Our B2B furniture solutions are tailored to support businesses with
            high-quality, customized furniture that combines innovation,
            functionality, and long-lasting durability. From workspace planning
            and bulk manufacturing to professional installation and turnkey
            project execution, we deliver complete furniture solutions that help
            organizations create efficient, modern, and inspiring commercial
            environments while ensuring timely delivery and exceptional
            craftsmanship.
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
