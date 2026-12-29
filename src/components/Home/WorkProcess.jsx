import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export default function WorkProcess() {
  const prefersReduced = useReducedMotion();
  const steps = [
    {
      number: "01",
      title: "Strategy And Planning",
      desc: "We understand your space, requirements, lifestyle, and budget to create a clear and practical interior design plan.",
    },
    {
      number: "02",
      title: "Concept Design",
      desc: "We transform your ideas into creative design concepts that combine elegance, functionality, comfort, and your personal style.",
    },
    {
      number: "03",
      title: "Design Development",
      desc: "We refine every detail with thoughtful layouts, material selection, customized furniture, and modular solutions for your space.",
    },
  ];

  return (
    <section className="relative bg-[#252322] py-16 sm:py-20 lg:py-20 overflow-hidden">
      {/* Background Decorative Text */}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center text-[40px] sm:text-[70px] lg:text-[170px] font-extrabold uppercase text-transparent stroke-text pointer-events-none select-none whitespace-nowrap"
      >
        WORK PROCESS
      </span>
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {steps.map((item, index) => (
            <motion.div
              key={index}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
                ease: EASE,
              }}
              className="group relative border-b lg:border-b-0 border-white/10 pb-8 last:border-b-0"
            >
              {/* Number */}
              <h2 className="text-[55px] sm:text-[70px] lg:text-[90px] leading-none font-bold text-transparent number-stroke group-hover:text-[#d6a05c]/15 transition-colors duration-300">
                {item.number}
              </h2>

              {/* Animated hairline accent */}
              <motion.div
                initial={prefersReduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: 0.15 + index * 0.12,
                  ease: EASE,
                }}
                className="w-14 h-[2px] bg-[#b48b53] mt-4 origin-left"
              />

              {/* Title */}
              <h3 className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold mt-4 lg:mt-5">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-base sm:text-lg lg:text-xl leading-7 sm:leading-8 lg:leading-9 mt-4 lg:mt-5">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 2px rgba(255,255,255,0.06);
        }

        .number-stroke {
          -webkit-text-stroke: 1.5px #b48b53;
        }
      `}</style>
    </section>
  );
}
