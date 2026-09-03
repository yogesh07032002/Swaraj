import React from "react";
import { FaCheck, FaPhoneAlt, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function B2BPage() {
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
              B2B Furniture Solutions
            </h2>

            <h4 className="text-[#9c7646] text-xl font-semibold mt-4">
              End-to-End Furniture Solutions for Businesses & Commercial
              Projects
            </h4>

            <p className="mt-5 text-gray-600 leading-8">
              At <strong>Swaraj Interior</strong>, we specialize in delivering
              comprehensive B2B furniture solutions tailored to the needs of
              corporate offices, commercial establishments, educational
              institutions, healthcare facilities, hotels, retail outlets, and
              industrial organizations. With our modern manufacturing facility
              and experienced team, we provide customized furniture that
              combines functionality, durability, and contemporary aesthetics to
              enhance every business environment.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              We understand that every business has unique operational
              requirements, workspace layouts, and brand identity. Our experts
              work closely with clients to design and manufacture furniture
              solutions that optimize space, improve employee productivity, and
              create a professional atmosphere. From concept development and
              space planning to production and installation, we ensure every
              project is executed with precision and attention to detail.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              Our B2B product range includes executive cabins, modular
              workstations, conference tables, reception desks, office storage
              systems, filing cabinets, partitions, waiting area furniture,
              training room furniture, cafeteria furniture, and complete
              commercial interior solutions. Every product is manufactured using
              premium-quality materials and advanced machinery to deliver
              exceptional strength, superior finishing, and long-lasting
              performance.
            </p>

            {/* Main Image */}

            <img
              src="built-in-commercial-furniture.jpeg"
              alt="B2B Furniture Solutions"
              className="w-full h-[300px] lg:h-[520px] object-cover mt-8"
            />
          </div>

          {/* RIGHT SIDEBAR */}

          <div className="lg:col-span-4">
            {/* Similar Services */}

            <div className="bg-[#f8f4ef] p-6 lg:p-8">
              <h3 className="text-2xl font-bold text-[#222]">
                Similar Services
              </h3>

              <div className="w-14 h-[2px] bg-[#9c7646] my-4"></div>

              <div className="space-y-4">
                {services.map((item, index) => (
                  <Link
                    key={index}
                    to={item.link}
                    className="group flex items-center justify-between border-b border-dashed border-gray-300 pb-3 hover:text-[#9c7646] transition-all duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <FaCheck className="text-[#9c7646] text-sm" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        {item.title}
                      </span>
                    </div>

                    <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Box */}

            <div className="bg-[#4d4033] text-white text-center mt-8 p-10">
              <div className="w-20 h-20 rounded-full bg-[#9c7646] mx-auto flex items-center justify-center text-3xl">
                <FaPhoneAlt />
              </div>

              <h4 className="text-2xl font-bold mt-8">Need Help?</h4>

              <h3 className="text-2xl md:text-4xl font-bold mt-3">
                +91 77440 70754
              </h3>

              <p className="mt-5 leading-7 text-gray-200">
                Contact Swaraj Interior today for premium furniture Services
                customized workspace solutions tailored to your business.
              </p>

              <Link
                to="/contact"
                className="inline-block mt-8 bg-[#9c7646] hover:bg-white hover:text-[#9c7646] px-8 py-4 font-semibold duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
