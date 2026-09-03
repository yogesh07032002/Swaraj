import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Counter({ end, duration = 2000, suffix = "+" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const stats = [
    {
      number: 542,
      title: "Successful Projects",
    },
    {
      number: 152,
      title: "Happy Clients",
    },
    {
      number: 105,
      title: "Awards Achievement",
    },
  ];

  return (
    <section
      className="relative bg-cover bg-center lg:bg-fixed py-14 sm:py-16 md:py-20 lg:py-24 overflow-hidden"
      style={{
        backgroundImage: "url('/home1.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-center lg:text-left">
              Milestones That We Are Proud Of
              
              Reaching
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-white/90 text-base sm:text-lg leading-8 text-center lg:text-left"
          >
            We deliver timeless interiors with creativity and exceptional
            craftsmanship. Every completed project reflects our dedication to
            quality and customer satisfaction.
          </motion.p>

        </div>

        {/* Divider */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="border-t border-white/20 my-10 sm:my-12 lg:my-14"
        />

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-8 text-center">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 transition-all"
            >
              <h3 className="text-white text-5xl sm:text-5xl font-bold">
                <Counter end={item.number} />
              </h3>

              <div className="w-16 h-[2px] bg-[#b98d58] mx-auto my-5"></div>

              <p className="text-white text-lg sm:text-xl font-semibold">
                {item.title}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}