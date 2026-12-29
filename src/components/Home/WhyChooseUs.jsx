import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  Lightbulb,
  FileText,
  Image as ImageIcon,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

const features = [
  {
    icon: <Building2 size={30} />,
    title: "Fast Building",
    desc: "Premium construction with timely delivery.",
  },
  {
    icon: <Lightbulb size={30} />,
    title: "Smart Execute",
    desc: "Creative ideas with perfect execution.",
  },
  {
    icon: <FileText size={30} />,
    title: "Fine Planned",
    desc: "Every detail is professionally planned.",
  },
  {
    icon: <ImageIcon size={30} />,
    title: "Perfect Design",
    desc: "Elegant interiors crafted with precision.",
  },
];

export default function WhyChooseUs() {
  const prefersReduced = useReducedMotion();
  return (
    <section className="relative bg-white py-10 md:py-20 lg:pt-16 lg:pb-28 overflow-hidden">
      {/* Background Text */}

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* LEFT */}
        <div
          className="relative flex justify-center lg:justify-start"
          data-aos="fade-right"
        >
          {/* Left Image */}
          <img
            src="/luxury-living-room-design-pune.jpeg"
            alt=""
            data-aos="fade-right"
            data-aos-delay="100"
            className="w-[220px] sm:w-[270px] lg:w-[260px]
             h-[300px] sm:h-[420px] lg:h-[500px]
             object-cover rounded-lg shadow-xl mr-16"
          />
          {/* Right Image */}
          <img
            src="/modern-office-interior-pune.jpeg"
            alt=""
            data-aos="zoom-in"
            data-aos-delay="300"
            className="absolute top-10 right-0 sm:right-5 lg:-right-5
             w-[180px] sm:w-[240px] lg:w-[300px]
             h-[250px] sm:h-[320px] lg:h-[400px]
             object-cover rounded-lg shadow-2xl"
          />
          {/* Skill Box */}
          <div
            data-aos="fade-up"
            data-aos-delay="500"
            className="hidden lg:block
             absolute left-10 -bottom-36
             bg-[#232120] w-[520px]
             p-8 shadow-2xl rounded-lg"
          >
            {[
              ["Idea & Concept", 90],
              ["Architecture", 94],
              ["Accuracy & Execution", 85],
            ].map(([title, value], index) => (
              <div key={index} className="mb-6 last:mb-0">
                <div className="flex justify-between items-center text-white font-semibold mb-3">
                  <span>{title}</span>

                  <span className="bg-[#9b7b53] w-10 h-10 rounded-full flex items-center justify-center text-sm">
                    {value}%
                  </span>
                </div>

                <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={prefersReduced ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: value / 100 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.15 + index * 0.12,
                      ease: EASE,
                    }}
                    className="bg-[#9b7b53] h-2 rounded-full origin-left w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="mt-0 lg:mt-0" data-aos="fade-left">
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight"
          >
            A Behind-The-Scenes Look At Our{" "}
            <span className="text-[#9b7b53]">Agency</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-6 text-gray-600 leading-8 text-base sm:text-lg"
          >
            We create timeless interiors that blend creativity, functionality
            and premium craftsmanship to transform your dream spaces into
            reality.
          </p>

          <p
            data-aos="fade-up"
            data-aos-delay="300"
            className="mt-4 text-gray-600 leading-8 text-base sm:text-lg"
          >
            Every project is handled with attention to detail, quality materials
            and innovative design solutions that exceed expectations.
          </p>

          {/* Features */}
          <div
            className="border-t border-dashed mt-8 pt-8 grid sm:grid-cols-2 gap-5"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            {features.map((item, index) => (
              <div
                key={index}
                data-aos="zoom-in-up"
                data-aos-delay={index * 150}
                className="border border-gray-200 p-5 sm:p-6 flex gap-4 hover:shadow-xl duration-300 rounded-lg"
              >
                <div className="text-[#9b7b53] shrink-0">{item.icon}</div>

                <div>
                  <h3 className="text-xl font-bold text-black">{item.title}</h3>

                  <p className="text-gray-500 mt-2 leading-7 text-sm sm:text-base">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
