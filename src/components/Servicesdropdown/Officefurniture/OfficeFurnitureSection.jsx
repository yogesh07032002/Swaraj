import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function OfficeFurnitureSection() {
  const furniture = [
    {
      title: "Executive MD Cabins",
      desc: "Premium executive cabins designed with elegant finishes, smart layouts, and luxurious aesthetics for senior management and leadership spaces.",
    },
    {
      title: "Office Workstations",
      desc: "Ergonomic modular workstations that maximize productivity while providing a comfortable and organized working environment.",
    },
    {
      title: "Conference Tables",
      desc: "Modern conference tables crafted for boardrooms and meeting spaces with premium finishes and functional designs.",
    },
    {
      title: "Reception Desks",
      desc: "Stylish reception counters that create a professional first impression while offering functionality and durability.",
    },
    {
      title: "Office Storage Cabinets",
      desc: "Secure and spacious storage cabinets designed to keep documents, files, and office essentials organized.",
    },
    {
      title: "Storage Racks",
      desc: "Heavy-duty storage racks engineered for warehouses, offices, and commercial spaces with maximum load capacity.",
    },
    {
      title: "Filing Cabinets",
      desc: "Durable filing cabinets with premium locking systems to securely manage important office records.",
    },
    {
      title: "Meeting Room Furniture",
      desc: "Sophisticated meeting room furniture that encourages collaboration while enhancing the overall office ambience.",
    },
    {
      title: "Modular Office Furniture",
      desc: "Flexible modular office furniture designed to adapt to evolving workspace requirements with modern styling.",
    },
    {
      title: "Office Partitions",
      desc: "Contemporary partition systems that provide privacy, improve workflow, and optimize office layouts.",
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
            Premium Office Furniture
             Manufacturing
          </h2>

          <div className="w-24 h-1 bg-[#9c7646] mx-auto rounded-full mt-6"></div>

          <p className="mt-7 text-gray-600 leading-8 text-lg">
            We manufacture premium-quality office furniture that combines
            functionality, aesthetics, durability, and ergonomic design.
            Every furniture solution is crafted with precision to create
            modern workspaces that inspire productivity and professionalism.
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