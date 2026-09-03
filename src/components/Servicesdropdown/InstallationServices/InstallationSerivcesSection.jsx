import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function InstallationServicesSection() {
  const furniture = [
    {
      title: "Professional Furniture Installation",
      desc: "Expert installation services ensuring every furniture piece is assembled accurately, securely, and ready for immediate use.",
    },
    {
      title: "Office Furniture Installation",
      desc: "Complete installation of executive cabins, workstations, conference tables, reception desks, storage units, and office partitions.",
    },
    {
      title: "Residential Furniture Installation",
      desc: "Professional installation of beds, wardrobes, TV units, sofa sets, dining tables, and customized home furniture with precision.",
    },
    {
      title: "Modular Furniture Assembly",
      desc: "Efficient assembly and fitting of modular furniture systems designed for homes, offices, and commercial spaces.",
    },
    {
      title: "On-Site Furniture Setup",
      desc: "Our experienced technicians handle on-site furniture placement, alignment, and installation to ensure a perfect fit.",
    },
    {
      title: "Furniture Alignment & Finishing",
      desc: "Every installation includes detailed alignment, finishing adjustments, and quality checks for a flawless appearance.",
    },
    {
      title: "Safe & Secure Installation",
      desc: "We use professional tools and proven installation methods to ensure every furniture unit is stable, safe, and durable.",
    },
    {
      title: "Commercial Project Installation",
      desc: "Specialized installation services for offices, educational institutions, hospitals, retail outlets, and commercial buildings.",
    },
    {
      title: "Inspection & Quality Check",
      desc: "A comprehensive final inspection is carried out to verify proper installation, finishing, and overall product quality.",
    },
    {
      title: "After Installation Support",
      desc: "We provide reliable post-installation assistance to ensure complete customer satisfaction and long-lasting furniture performance.",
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
            Premium Installation Services
          </h2>

          <div className="w-24 h-1 bg-[#9c7646] mx-auto rounded-full mt-6"></div>

          <p className="mt-7 text-gray-600 leading-8 text-lg">
            We provide end-to-end furniture installation services designed to
            ensure every product is perfectly assembled, securely installed, and
            ready for immediate use. Using professional tools and industry-best
            practices, our skilled technicians deliver accurate installation,
            precise alignment, and thorough quality checks, ensuring exceptional
            workmanship, long-lasting durability, and complete customer
            satisfaction for residential, commercial, and corporate projects.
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
