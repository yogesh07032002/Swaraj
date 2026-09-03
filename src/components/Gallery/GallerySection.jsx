import { Link } from "react-router-dom";

export default function GallerySection() {
  const projects = [
    "/modern-bedroom-interior-pune.jpeg",
    "/modern-living-room-interior-pune.jpeg",
    "/modern-workspace-interior-pune.jpeg",
    "/modern-office-interior-pune.jpeg",
    "/modular-kitchen-design-pune.jpeg",
    "/office-interior-design-pune.jpeg",
    "/premium-interior-design-pune.jpeg",
    "/educational-institution-furniture.jpeg",
    "/swaraj-interior-design-pune.jpeg",
    "/swaraj-interior-home-design.jpeg",
    "/swaraj-interior-pune-project.jpeg",
    "/commercial-space-furniture-design.jpeg",
    "/designer-home-furniture-pune.jpeg",
    "/designer-living-room-interior-pune.jpeg",
    "/modern-dining-room-design-pune.jpeg",
    "/built-in-commercial-furniture.jpeg",
    "/clinic-furniture-design-pune.jpeg",
    "/swaraj-interior-commercial-furniture-pune.jpeg",
    "/commercial-display-cabinet-pune.jpeg",
    "/modern-commercial-furniture-pune.jpeg",
    "/professional-office-interior.jpeg",
    "/workspace-interior-design-pune.jpeg",
    "/retail-store-furniture-design-pune.jpeg",
    "/showroom-furniture-design-pune.jpeg",
    "/luxury-showroom-furniture.jpeg",
    "/executive-commercial-furniture.jpeg",
    "/business-lounge-furniture-design.jpeg",
    "/custom-commercial-furniture-design.jpeg",
    "/modular-commercial-furniture-pune.jpeg",
    "/commercial-workstation-furniture.jpeg",
    "/commercial-meeting-room-furniture.jpeg",
    "/modern-business-office-furniture.jpeg",
    "/school-furniture-design-pune.jpeg",
    "/g1.jpeg",
    "/g2.jpeg",
    "/g3.jpeg",
    "/g4.jpeg",
    "/g5.jpeg",
    "/g6.jpeg",
    "/g7.jpeg",
    "/g8.jpeg",
    "/g9.jpeg",
    "/g10.jpeg",
    "/g11.jpeg",
    "/g12.jpeg",
    "/g13.jpeg",
    "/g14.jpeg",
    "/g15.jpeg",
    "/g16.jpeg",
    "/g17.jpeg",
    "/g18.jpeg",
    "/g19.jpeg",
    "/g20.jpeg",
    "/g22.jpeg",
    "/g23.jpeg",
    "/g24.jpeg",
    "/g25.jpeg",
    "/g26.jpeg",
    "/g27.jpeg",
    "/g28.jpeg",
  ];

  return (
    <section className="w-full bg-[#f5f0ea] py-10">
      {/* Full Width Container */}
      <div className="w-full px-5 lg:px-34">
        {/* Heading */}
        <div className="grid lg:grid-cols-2 gap-10 items-start mb-10">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#2b2b2b] leading-tight">
              Design Made Real Showcasing <br />
              Latest Projects
            </h2>
          </div>

          <div>
            <p className="text-gray-600 text-lg leading-8 max-w-2xl">
              Swaraj Interior specializes in creating modern, luxurious, and
              functional spaces tailored to your unique needs. From residential
              to commercial projects, we deliver innovative designs and flawless
              execution to create interiors
            </p>
          </div>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-20">
          {projects.map((img, index) => (
            <div key={index} className="overflow-hidden group h-[400px]">
              <img
                src={img}
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 border-3 border-white bg-[#f5f0ea]">
          <div className="flex flex-col lg:flex-row items-center justify-between px-8 py-8 gap-6">
            <div>
              <h3 className="text-3xl font-bold text-[#2b2b2b]">
                Ready To Start New Project With Us?
              </h3>

              <p className="text-gray-500 mt-2 leading-6">
                Creating stylish, functional, and durable furniture solutions
                with thoughtful design and quality craftsmanship for every
                space.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-block bg-[#8b6743] hover:bg-black text-white px-8 py-4 transition duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
