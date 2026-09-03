import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function ResidentialSection() {
  const furniture = [
    {
      title: "Premium Beds",
      desc: "Comfortable and stylish beds crafted with premium materials, offering durability, elegant designs, and superior comfort for a perfect bedroom experience.",
    },
    {
      title: "Modern Wardrobes",
      desc: "Spacious and beautifully designed wardrobes with smart storage solutions that keep your belongings organized while enhancing your room's aesthetics.",
    },
    {
      title: "TV Units",
      desc: "Contemporary TV units designed to combine functionality and style, providing organized storage with a sophisticated look for your living room.",
    },
    {
      title: "Luxury Sofa Sets",
      desc: "Elegant and comfortable sofa sets manufactured using premium-quality materials, perfect for creating a welcoming and stylish living space.",
    },
    {
      title: "Dining Tables",
      desc: "Modern dining tables designed for everyday comfort and family gatherings, available in various sizes, finishes, and contemporary styles.",
    },
    {
      title: "Study Tables",
      desc: "Ergonomically designed study tables that provide a comfortable and organized workspace for students and professionals working from home.",
    },
    {
      title: "Shoe Racks",
      desc: "Space-saving shoe racks with practical storage solutions, keeping your footwear organized while complementing your home's interior.",
    },
    {
      title: "Storage Units",
      desc: "Versatile storage units designed to maximize space utilization while maintaining a clean, clutter-free, and organized home environment.",
    },
    {
      title: "Modular Home Furniture",
      desc: "Modern modular furniture that adapts to your lifestyle, offering flexibility, functionality, and elegant designs for every room in your home.",
    },
    {
      title: "Customized Home Furniture",
      desc: "Tailor-made furniture solutions designed according to your space, preferences, and interior style, ensuring a perfect blend of beauty and functionality.",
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
            Premium Residential Furniture
          </h2>

          <div className="w-24 h-1 bg-[#9c7646] mx-auto rounded-full mt-6"></div>

          <p className="mt-7 text-gray-600 leading-8 text-lg">
            We manufacture premium-quality residential furniture that blends
            comfort, elegance, and functionality to create beautiful living
            spaces. Every piece is thoughtfully crafted using high-quality
            materials and modern manufacturing techniques, ensuring exceptional
            durability, stylish designs, and lasting value for your home.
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
