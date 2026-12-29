import { motion, useReducedMotion } from "framer-motion";
import { Sofa, Briefcase, Home } from "lucide-react";
import { Link } from "react-router-dom";

const EASE = [0.22, 1, 0.36, 1];

const services = [
  {
    icon: <Briefcase size={42} />,
    title: "Office Furniture",
    desc: "Premium office furniture including executive cabins, workstations, conference tables, reception desks, and storage solutions.",
  },
  {
    icon: <Home size={42} />,
    title: "Residential Furniture",
    desc: "Customized home furniture such as beds, wardrobes, TV units, sofa sets, dining tables, and modular storage solutions.",
  },
  {
    icon: <Sofa size={42} />,
    title: "Customized Furniture",
    desc: "Tailor-made furniture solutions designed to perfectly match your space, interior style, and functional requirements.",
  },
];

export default function ServicesHome() {
  const prefersReduced = useReducedMotion();
  return (
    <section className="bg-[#faf8f5] py-16 lg:py-28">

      {/* ================= Banner ================= */}
      <div
        className="relative flex flex-col lg:flex-row"
        data-aos="fade-up"
      >

        {/* ================= Left Image ================= */}
        <div
          className="relative w-full lg:w-[72%] h-[320px] sm:h-[400px] lg:h-[400px]"
          data-aos="fade-right"
        >

          {/* Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url('/modern-living-room-interior-pune.jpeg')",
              backgroundAttachment: "fixed",
            }}
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Content */}
          <div className="relative z-10 h-full flex items-center px-6 sm:px-10 lg:px-16">
            <div className="max-w-2xl">

              <h2
                data-aos="fade-up"
                data-aos-delay="100"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
              >
                Solutions For Every{" "}
                <span className="text-[#9b7b53]">
                  Corner
                </span>
              </h2>

              <p
                data-aos="fade-up"
                data-aos-delay="250"
                className="mt-5 text-base sm:text-lg text-gray-200 leading-8"
              >
                We deliver creative architecture and premium interior
                solutions that transform every space into a masterpiece.
              </p>

            </div>
          </div>
        </div>

        {/* ================= Right Button ================= */}
        <div className="w-full lg:w-[28%] bg-[#faf8f5] flex justify-center items-center py-10 lg:py-0">

          <Link
            to="/services"
            data-aos="zoom-in"
            data-aos-delay="400"
            className="bg-[#9b7b53] text-white px-8 sm:px-10 py-4 font-semibold text-lg hover:bg-black duration-300"
          >
            View All Services
          </Link>

        </div>
      </div>

      {/* ================= Cards ================= */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-20 lg:-mt-24 mt-2">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((item, index) => (

            <motion.div
              key={index}
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.62,
                delay: index * 0.12,
                ease: EASE,
              }}
              className="
                group
                bg-white
                border border-gray-200
                text-center
                p-8 lg:p-10
                shadow-xl
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all duration-300
              "
            >

              {/* Icon */}
              <div
                className="
                  w-20 h-20
                  lg:w-24 lg:h-24
                  border border-gray-200
                  group-hover:border-[#9b7b53]
                  group-hover:bg-[#9b7b53]
                  group-hover:text-white
                  flex items-center justify-center
                  mx-auto
                  text-[#9b7b53]
                  transition-colors duration-300
                "
              >
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="mt-6 text-2xl lg:text-3xl font-bold text-[#222]">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-5 text-gray-600 leading-8 text-[15px]">
                {item.desc}
              </p>

            </motion.div>

          ))}

        </div>
      </div>

    </section>
  );
}