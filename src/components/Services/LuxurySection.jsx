import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function LuxurySection() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <section className="bg-[#f8f4ef] py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-8xl mx-auto px-5 sm:px-8 lg:px-16 xl:px-32 2xl:px-46">

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left Content */}
          <div data-aos="fade-right">

            <span className="uppercase tracking-[4px] text-[#9c7646] text-sm font-semibold">
              Premium Interior Design
            </span>

            <div
              data-aos="zoom-in-right"
              data-aos-delay="200"
              className="w-16 h-[2px] bg-[#e5d1b0] mt-5 mb-6"
            ></div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#9c7646]">
              Creating Timeless
              <br />
              Spaces You'll
              <br />
              Always Love
            </h2>

            <p
              data-aos="fade-up"
              data-aos-delay="300"
              className="mt-8 text-black leading-8 sm:leading-9 text-base sm:text-lg"
            >
              At Swaraj Interior, we transform ordinary spaces into elegant
              environments that blend comfort, functionality, and modern
              aesthetics. Every project is thoughtfully designed with premium
              materials and meticulous attention to detail.
            </p>

            <p
              data-aos="fade-up"
              data-aos-delay="500"
              className="mt-4 text-black leading-8 sm:leading-9 text-base sm:text-lg"
            >
              Whether it's a luxurious home, stylish office, or commercial
              space, our team delivers interiors that perfectly reflect your
              personality and lifestyle while maintaining exceptional quality.
            </p>

          </div>

          {/* Right Images */}
          <div className="relative h-[430px] sm:h-[520px] lg:h-[560px] flex justify-center">

            {/* Back Image */}
            <img
              data-aos="fade-up-right"
              src="corporate-office-interior-design.jpeg"
              alt=""
              className="
                absolute
                left-0 sm:left-5 lg:left-0
                bottom-0 lg:top-14
                w-[170px] sm:w-[240px] lg:w-[300px]
                h-[250px] sm:h-[340px] lg:h-[430px]
                object-cover
                shadow-2xl
                rounded-lg
                hover:scale-105
                transition duration-700
              "
            />

            {/* Front Image */}
            <img
              data-aos="fade-down-left"
              data-aos-delay="300"
              src="WhatsApp Image 2026-08-17 at 2.32.53 PM.jpeg"
              alt=""
              className="
                absolute
                right-0 sm:right-5 lg:right-0
                top-0
                w-[180px] sm:w-[250px] lg:w-[300px]
                h-[300px] sm:h-[420px] lg:h-[500px]
                object-cover
                shadow-2xl
                rounded-lg
                border-4 sm:border-6 lg:border-8 border-[#8b6a3f]
                hover:scale-105
                transition duration-700
              "
            />

            {/* Floating Box */}
            <div
              data-aos="flip-up"
              data-aos-delay="700"
              className="
                hidden md:flex
                absolute
                left-1/2
                bottom-4
                -translate-x-1/2
                bg-white
                shadow-2xl
                px-6
                py-4
                rounded-lg
              "
            >
              <div className="text-center">
                <h3 className="text-3xl font-bold text-[#9c7646]">10+</h3>
                <p className="text-gray-600 font-medium">
                  Years Experience
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}