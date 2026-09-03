import React from "react";
import { FaCheck, FaPhoneAlt, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function ModernMachineryPage() {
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
              Furniture Manufacturing & Modern Manufacturing
            </h2>

            <h4 className="text-[#9c7646] text-xl font-semibold mt-4">
              Precision Manufacturing with Advanced Technology
            </h4>

            <p className="mt-5 text-gray-600 leading-8">
              At <strong>Swaraj Interior</strong>, we are committed to
              delivering premium-quality furniture through a modern
              manufacturing process that combines advanced technology, skilled
              craftsmanship, and strict quality standards. Our fully equipped
              manufacturing facility enables us to produce customized furniture
              solutions for residential, commercial, and institutional projects
              with exceptional precision and consistency.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              Equipped with state-of-the-art machinery and a highly experienced
              production team, we ensure every furniture component is
              manufactured with accuracy, durability, and flawless finishing.
              From raw material processing and precision cutting to assembly,
              polishing, and final inspection, every stage follows a systematic
              quality-controlled process to deliver products that exceed
              customer expectations.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              Our manufacturing capabilities include office furniture,
              residential furniture, customized furniture, modular solutions,
              storage systems, executive cabins, workstations, wardrobes, TV
              units, sofa sets, and many more. Every product is designed to meet
              individual customer requirements while maintaining superior
              strength, functionality, and aesthetic appeal.
            </p>

            

            {/* Main Image */}

            <img
              src="custom-furniture-design-pune.jpeg"
              alt="Furniture Manufacturing"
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

              <h3 className="text-2xl md:text-4xl font-bold mt-3">+91 77440 70754</h3>

              <p className="mt-5 leading-7 text-gray-200">
                Contact Swaraj Interior today for premium furniture
                Services customized workspace solutions tailored to
                your business.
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
