import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function TurnkeySection() {
  const furniture = [
    {
      title: "Project Consultation",
      desc: "We begin every project with a detailed consultation to understand your requirements, budget, space, and design preferences for a seamless execution.",
    },
    {
      title: "Space Planning & Design",
      desc: "Our experts create intelligent layouts and customized furniture designs that maximize functionality while enhancing the overall aesthetics of your space.",
    },
    {
      title: "Customized Manufacturing",
      desc: "Every furniture piece is manufactured using advanced machinery, premium materials, and skilled craftsmanship to meet your exact project requirements.",
    },
    {
      title: "Material Selection",
      desc: "Choose from a wide range of premium laminates, veneers, finishes, hardware, and accessories to achieve the perfect look and durability.",
    },
    {
      title: "Office Furniture Solutions",
      desc: "Complete turnkey solutions for offices including executive cabins, workstations, reception areas, conference rooms, and storage systems.",
    },
    {
      title: "Residential Furniture Solutions",
      desc: "End-to-end furniture solutions for homes including beds, wardrobes, TV units, sofa sets, dining furniture, and customized interiors.",
    },
    {
      title: "Delivery & Logistics",
      desc: "Safe and timely transportation of furniture with proper handling to ensure every product reaches your location in perfect condition.",
    },
    {
      title: "Professional Installation",
      desc: "Our skilled installation team ensures accurate assembly, perfect alignment, and flawless finishing for every furniture project.",
    },
    {
      title: "Quality Assurance",
      desc: "Each project undergoes rigorous quality checks to ensure superior craftsmanship, durability, precision, and complete customer satisfaction.",
    },
    {
      title: "Complete Turnkey Execution",
      desc: "From concept and planning to manufacturing, delivery, installation, and final handover, we provide a single-point solution for all your furniture needs.",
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
            Premium Turnkey Furniture Solution
          </h2>

          <div className="w-24 h-1 bg-[#9c7646] mx-auto rounded-full mt-6"></div>

          <p className="mt-7 text-gray-600 leading-8 text-lg">
            We provide complete turnkey furniture solutions that cover every
            stage of your project—from consultation and space planning to
            manufacturing, delivery, installation, and final handover. With a
            single point of responsibility, we ensure seamless project
            execution, superior quality, and timely completion, delivering
            customized furniture solutions that perfectly match your vision,
            budget, and functional requirements.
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
