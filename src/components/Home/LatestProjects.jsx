import { Link } from "react-router-dom";

export default function LatestProjects() {
  const projects = [
    "/modular-kitchen-design-pune.jpeg",
    "/swaraj-interior-design-pune.jpeg",
    "/premium-interior-design-pune.jpeg",
    "/minimalist-living-room-design-pune.jpeg",
    "/modern-bedroom-interior-pune.jpeg",
    "/modern-workspace-interior-pune.jpeg",
  ];

  return (
    <section
      className="w-full bg-[#f5f0ea] py-16 sm:py-20 lg:py-28 overflow-hidden"
      data-aos="fade-up"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 lg:mb-16">
          <div data-aos="fade-right">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2b2b2b] leading-tight">
              Design Made Real <br />
              Showcasing Latest Projects
            </h2>
          </div>

          <div data-aos="fade-left" data-aos-delay="200">
            <p className="text-gray-600 text-base sm:text-lg leading-8">
              Swaraj Interior specializes in creating modern, luxurious and
              functional spaces tailored to your unique needs. From residential
              to commercial projects, we deliver innovative designs and flawless
              execution to create interiors that truly inspire.
            </p>
          </div>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((img, index) => (
            <div
              key={index}
              data-aos="zoom-in-up"
              data-aos-delay={index * 100}
              className="overflow-hidden rounded-lg shadow-lg group h-[250px] sm:h-[300px] lg:h-[380px]"
            >
              <img
                src={img}
                alt={`Project ${index + 1}`}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="mt-12 lg:mt-16 border-2 border-white bg-[#f5f0ea]"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 px-6 sm:px-8 lg:px-10 py-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#2b2b2b]">
                Ready To Start New Project With Us?
              </h3>

              <p className="text-gray-500 mt-3 text-sm sm:text-base leading-7 max-w-2xl">
                Let us transform your vision into reality with premium
                craftsmanship, innovative design, and exceptional interior
                solutions.
              </p>
            </div>

            <Link
              to="/contact"
              className="bg-[#8b6743] hover:bg-black text-white px-8 py-4 font-semibold transition duration-300 whitespace-nowrap"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}