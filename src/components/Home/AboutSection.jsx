import React from "react";
import { PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";

const AboutSection = () => {
  return (
    <section className="relative bg-[#faf8f5] pt-16 pb-0 md:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Background Text */}
        <h1 className="absolute top-4 left-1/2 -translate-x-1/2 text-[45px] sm:text-[70px] md:text-[100px] lg:text-[130px] font-extrabold uppercase text-black/5 select-none whitespace-nowrap">
          ABOUT US
        </h1>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
          {/* Left Content */}
          <div data-aos="fade-right">
            <h2
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#222]"
            >
              We Create
              <br />
              <span className="text-[#9b7b53]">Beautiful Interiors</span>
            </h2>

            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-6 text-gray-600 text-base md:text-lg leading-8"
            >
              At <b>Swaraj Interior</b>, we transform homes and commercial
              spaces into elegant, functional, and inspiring environments. Every
              project is designed with creativity, premium materials, and
              unmatched craftsmanship.
            </p>

            <p
              data-aos="fade-up"
              data-aos-delay="300"
              className="mt-5 text-gray-600 text-base md:text-lg leading-8"
            >
              From concept to completion, our experienced team ensures every
              detail reflects your personality while maintaining comfort,
              luxury, and timeless aesthetics.
            </p>

            {/* Signature */}
            <div data-aos="fade-up" data-aos-delay="400" className="mt-8">
              <h3 className="text-2xl md:text-3xl italic text-black">
                Swaraj Interior
              </h3>

              <p className="font-bold mt-2 text-base md:text-lg">
                Design • Build • Transform
              </p>
            </div>

            {/* Bottom */}
            <div
              data-aos="fade-up"
              data-aos-delay="500"
              className="mt-8 pt-6 border-t border-gray-300 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8"
            >
              <Link
                to="/about"
                className="bg-[#9b7b53] text-white px-8 py-4 font-semibold hover:bg-black duration-300 w-fit"
              >
                Read More
              </Link>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#9b7b53] text-white flex items-center justify-center">
                  <PhoneCall size={24} />
                </div>

                <div>
                  <p className="font-semibold text-lg">Have Any Questions?</p>

                  <h3 className="text-xl md:text-2xl font-bold text-[#9b7b53]">
                    +91 77440 70754
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          {/* Right Image */}
          <div
            data-aos="fade-left"
            className="relative flex justify-center items-center mt-10 lg:mt-0"
          >
            {/* Background Box - Desktop Only */}
            <div
              data-aos="zoom-in"
              data-aos-delay="200"
              className="hidden lg:block absolute top-0 right-0 w-[82%] h-[88%] bg-[#232120] rounded-lg"
            ></div>

            {/* Main Image */}
            <img
              data-aos="zoom-in"
              data-aos-delay="300"
              src="/office-interior-design-pune.jpeg"
              alt="About Swaraj Interior"
              className="relative z-10 w-full sm:w-[90%] lg:w-[88%] h-[320px] sm:h-[420px] md:h-[520px] lg:h-[620px] object-cover rounded-lg shadow-2xl lg:mt-12"
            />

            {/* Quote Box - Desktop Only */}
            <div
              data-aos="fade-up"
              data-aos-delay="500"
              className="hidden lg:block absolute -bottom-16 left-0 z-20 w-[80%] bg-[#232120] text-white p-8 rounded-lg shadow-2xl"
            >
              <div className="border-l-4 border-[#9b7b53] pl-5">
                <p className="text-lg leading-8 text-gray-200">
                  We believe every space tells a story. Our mission is to design
                  interiors that inspire, comfort, and create lasting
                  impressions.
                </p>

                <h4 className="mt-5 text-xl font-bold text-[#e7c79d]">
                  — Swaraj Interior
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
