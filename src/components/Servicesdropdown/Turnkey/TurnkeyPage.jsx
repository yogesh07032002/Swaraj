import React from "react";
import { FaCheck, FaPhoneAlt, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function TurnkeyPage() {
  const services = [
    {
      title: "Office Furniture Manufacturing",
      link: "/office-furniture",
    },
    {
      title: "Residential Furniture",
      link: "/residential-furniture",
    },

    {
      title: "Commercial Interior Furniture",
      link: "/commercial-furniture",
    },
    {
      title: "Furniture Design & Space Planning",
      link: "/design-planning",
    },
    {
      title: "Furniture Manufacturing & Modern Machinery",
      link: "/manufacturing",
    },
    {
      title: "Installation Services",
      link: "/installation",
    },
    {
      title: "Turnkey Furniture Solutions",
      link: "/turnkey-solutions",
    },
    {
      title: "B2B Furniture Solutions",
      link: "/b2b-solutions",
    },
    {
      title: "B2C Furniture Solutions",
      link: "/b2c-solutions",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-6">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-8">
            <h2 className="text-3xl lg:text-5xl font-bold text-[#222]">
              Turnkey Furniture Solutions
            </h2>

            <h4 className="text-[#9c7646] text-xl font-semibold mt-4">
              End-to-End Furniture Solutions from Concept to Completion
            </h4>

            <p className="mt-6 text-gray-600 leading-8">
              At <strong>Swaraj Interior</strong>, we provide comprehensive
              turnkey furniture solutions that simplify your entire project.
              From initial consultation and design planning to manufacturing,
              delivery, installation, and final handover, we manage every stage
              with precision and professionalism. Our goal is to deliver fully
              completed furniture projects that are ready for immediate use
              while meeting the highest standards of quality and craftsmanship.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              Whether it's a corporate office, commercial establishment,
              educational institution, healthcare facility, or residential
              property, our experienced team works closely with clients to
              understand their requirements and transform their vision into
              reality. We ensure every furniture solution is customized to
              optimize space, enhance functionality, and complement the overall
              interior design.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              Our turnkey services include furniture design, material selection,
              manufacturing, quality control, logistics, on-site installation,
              and final project execution. Using advanced manufacturing
              technology and premium materials, we deliver durable, elegant, and
              high-performance furniture that perfectly aligns with your project
              goals and budget.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              With a strong commitment to timely delivery, transparent project
              management, and complete customer satisfaction, Swaraj Interior
              serves as your single-point solution for all furniture
              requirements. Our turnkey approach minimizes coordination efforts,
              ensures seamless execution, and delivers a hassle-free experience
              from start to finish.
            </p>

            {/* Image */}

            <img
              src="commercial-display-cabinet-pune.jpeg"
              alt="Turnkey Furniture Solutions"
              className="w-full h-[260px] md:h-[400px] lg:h-[520px] object-cover mt-8"
            />
          </div>

          {/* RIGHT SIDEBAR */}

          <div className="lg:col-span-4">
            <div className="sticky top-28">
              {/* Similar Services */}

              <div className="bg-[#f8f4ef] rounded-xl p-6 lg:p-8">
                <h3 className="text-2xl font-bold text-[#222]">
                  Similar Services
                </h3>

                <div className="w-16 h-1 bg-[#9c7646] mt-3 mb-6"></div>

                <div className="space-y-4">
                  {services.map((item, index) => (
                    <Link
                      key={index}
                      to={item.link}
                      className="group flex items-center justify-between border-b border-dashed border-gray-300 pb-3 hover:text-[#9c7646] transition"
                    >
                      <div className="flex items-center gap-3">
                        <FaCheck className="text-[#9c7646]" />
                        <span>{item.title}</span>
                      </div>

                      <FaArrowRight className="group-hover:translate-x-1 transition" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Contact */}

              <div className="bg-[#4d4033] text-white mt-8 p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-[#9c7646] mx-auto flex items-center justify-center text-3xl">
                  <FaPhoneAlt />
                </div>

                <h3 className="text-2xl font-bold mt-6">Need Help?</h3>

                <h4 className="text-2xl md:text-4xl font-bold mt-3">+91 77440 70754</h4>

                <p className="mt-5 text-gray-200 leading-7">
                  Contact Swaraj Interior today for premium 
                  furniture solutions, customized interiors, and expert
                  craftsmanship.
                </p>

                <Link
                  to="/contact"
                  className="inline-block mt-8 bg-[#9c7646] hover:bg-white hover:text-[#9c7646] px-8 py-4 font-semibold rounded-lg transition"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
