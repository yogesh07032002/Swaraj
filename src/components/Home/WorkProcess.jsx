export default function WorkProcess() {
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
    <section
      className="relative bg-[#252322] py-16 sm:py-20 lg:py-20 overflow-hidden"
      data-aos="fade-up"
    >
      {/* Background Text */}
      <h1
        data-aos="zoom-in"
        className="absolute inset-0 flex items-center justify-center text-[40px] sm:text-[70px] lg:text-[170px] font-extrabold uppercase text-transparent stroke-text pointer-events-none select-none whitespace-nowrap"
      >
        WORK PROCESS
      </h1>
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {steps.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 200}
              className="group relative border-b lg:border-b-0 border-white/10 pb-8 last:border-b-0"
            >
              {/* Number */}
              <h2
                data-aos="zoom-in"
                data-aos-delay={index * 200 + 100}
                className="text-[55px] sm:text-[70px] lg:text-[90px] leading-none font-bold text-transparent number-stroke group-hover:text-[#d6a05c]/10 duration-500"
              >
                {item.number}
              </h2>

              {/* Title */}
              <h3
                data-aos="fade-right"
                data-aos-delay={index * 200 + 200}
                className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold mt-4 lg:mt-6"
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                data-aos="fade-up"
                data-aos-delay={index * 200 + 300}
                className="text-gray-300 text-base sm:text-lg lg:text-xl leading-7 sm:leading-8 lg:leading-9 mt-4 lg:mt-6"
              >
                {item.desc}
              </p>
            </div>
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
