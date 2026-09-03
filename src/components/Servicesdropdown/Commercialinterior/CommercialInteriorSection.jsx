import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function CommercialInteriorSection() {
  const furniture = [
    {
      title: "Corporate Office Furniture",
      desc: "Complete office furniture solutions designed to create productive, organized, and professional workspaces for businesses of all sizes.",
    },
    {
      title: "Executive Cabins",
      desc: "Premium executive cabins featuring elegant designs, functional layouts, and superior finishes for senior management and leadership spaces.",
    },
    {
      title: "Reception Areas",
      desc: "Modern reception desks and waiting area furniture that create a welcoming first impression while enhancing your brand image.",
    },
    {
      title: "Conference & Meeting Rooms",
      desc: "Stylish conference tables and meeting room furniture designed to encourage collaboration, communication, and productivity.",
    },
    {
      title: "Workstations",
      desc: "Ergonomic modular workstations that maximize employee comfort, optimize office space, and improve overall workflow efficiency.",
    },
    {
      title: "Storage Solutions",
      desc: "Customized office storage cabinets, filing units, and storage racks designed to keep workplaces organized and clutter-free.",
    },
    {
      title: "Educational Furniture",
      desc: "Durable and functional furniture solutions for schools, colleges, coaching institutes, libraries, and educational campuses.",
    },
    {
      title: "Healthcare Furniture",
      desc: "High-quality furniture for hospitals, clinics, and healthcare facilities designed for comfort, hygiene, and long-lasting performance.",
    },
    {
      title: "Retail & Commercial Spaces",
      desc: "Customized furniture for showrooms, retail outlets, commercial buildings, and business establishments that combines functionality with aesthetics.",
    },
    {
      title: "Customized Commercial Interiors",
      desc: "Tailor-made commercial furniture solutions designed according to your space, business requirements, and interior theme for a seamless workspace.",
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
            Premium Commercial Inetrior Furniture
          </h2>

          <div className="w-24 h-1 bg-[#9c7646] mx-auto rounded-full mt-6"></div>

          <p className="mt-7 text-gray-600 leading-8 text-lg">
            We provide premium commercial interior furniture solutions that
            combine functionality, durability, and contemporary design. From
            corporate offices and educational institutions to healthcare
            facilities and retail spaces, our furniture is thoughtfully crafted
            to create efficient, comfortable, and visually appealing
            environments that support productivity and enhance your professional
            image.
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
