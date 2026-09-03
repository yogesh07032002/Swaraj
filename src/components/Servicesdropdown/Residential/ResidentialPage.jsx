import React from "react";
import { FaCheck, FaPhoneAlt, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function ResidentialPage() {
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
              Residential Furniture
            </h2>

            <h4 className="text-[#9c7646] text-xl font-semibold mt-4">
              Transform Your Home with Elegant Furniture
            </h4>

            <p className="mt-6 text-gray-600 leading-8">
              At <strong>Swaraj Interior</strong>, we specialize in
              manufacturing premium-quality residential furniture that combines
              style, comfort, and functionality. Every home has its own
              personality, and we create furniture that reflects your lifestyle
              while enhancing the beauty and practicality of your living spaces.
              Whether you're furnishing a new home or renovating your existing
              interiors, we deliver customized solutions that perfectly suit
              your needs.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              Our experienced craftsmen use premium materials, advanced
              manufacturing techniques, and meticulous attention to detail to
              create furniture that is durable, elegant, and built to withstand
              everyday use. Every product is carefully crafted to offer superior
              quality, exceptional finishing, and long-lasting performance.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              We manufacture a wide range of residential furniture including
              stylish beds, spacious wardrobes, modern TV units, comfortable
              sofa sets, dining tables, storage units, and customized furniture
              designed specifically for your home. Each piece is thoughtfully
              created to maximize space utilization while adding elegance and
              functionality to your interiors.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              From concept and design to manufacturing and installation, Swaraj
              Interior offers complete residential furniture solutions under
              one roof. Our team works closely with homeowners to understand
              their preferences, interior themes, and space requirements,
              ensuring every furniture piece is tailored to match their vision.
            </p>

            {/* Image */}

            <img
              src="designer-home-furniture-pune.jpeg"
              alt="Residential Furniture"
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
                  Contact Swaraj Interior today for premium residential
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
