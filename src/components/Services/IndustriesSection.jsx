import React from "react";
import { Building2, GraduationCap, Hospital, Home } from "lucide-react";

export default function IndustriesSection() {
  const industries = [
    {
      title: "Commercial Offices",
      desc: "Corporate office furniture solutions designed for productivity, comfort, and modern workspaces.",
    },
    {
      title: "Schools & Colleges",
      desc: "Desks, benches, classroom furniture, staff room furniture, library furniture, and laboratory solutions.",
    },
    {
      title: "Hospitals & Healthcare",
      desc: "Reception counters, patient room furniture, nursing stations, storage units, and healthcare interiors.",
    },
    {
      title: "Residential Homes",
      desc: "Customized modular furniture for living rooms, bedrooms, kitchens, wardrobes, and home interiors.",
    },
    {
      title: "Hotels & Restaurants",
      desc: "Elegant furniture solutions for hotels, cafés, restaurants, lounges, banquet halls, and hospitality spaces.",
    },
    {
      title: "Architects & Interior Designers",
      desc: "Reliable manufacturing partner for customized furniture, turnkey projects, and bespoke interior solutions.",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden">
      <div className="grid lg:grid-cols-12 items-center">
        {/* LEFT */}
        <div
          className="lg:col-span-5 relative
w-full lg:w-[900px]
min-h-[420px] sm:min-h-[520px] lg:min-h-[680px]
bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images5.alphacoders.com/134/1347174.png')",
          }}
        >
          <div className="absolute inset-0 bg-black/70"></div>

          <div
            className="relative z-10 h-full flex flex-col justify-center
px-6 sm:px-8 lg:px-16
py-14 sm:py-20 lg:py-0
text-white mt-0 md:mt-30"
          >
            <span className="uppercase tracking-[4px] text-[#9c7646] font-semibold">
              Industries We Serve
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mt-5">
              Solutions For
              <br />
              Every Corner
            </h2>

            <p className="mt-7 text-gray-300 leading-8 max-w-md">
              We manufacture premium furniture for offices, educational
              institutes, hospitals, hotels and residential projects with
              unmatched quality and craftsmanship.
            </p>

            <button className="mt-8 sm:mt-10 w-fit bg-[#9c7646] px-6 sm:px-8 py-3 sm:py-4 hover:bg-white hover:text-[#9c7646] duration-300">
              Discover More
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div
          className="lg:col-span-7
flex justify-start
lg:pl-6
mt-10 lg:mt-0
relative z-20
px-5 sm:px-6 lg:px-0"
        >
          <div
            className="grid
grid-cols-1
sm:grid-cols-2
gap-5
w-full
max-w-5xl"
          >
            {industries.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-xl
p-5 sm:p-6
hover:-translate-y-2
transition duration-300
min-h-[170px] sm:min-h-[180px]
border border-gray-100"
                data-aos={index % 2 === 0 ? "fade-up" : "fade-down"}
                data-aos-delay={index * 100}
              >
                <div className="text-[#9c7646] mb-3 text-3xl">{item.icon}</div>

                <h3 className="text-lg sm:text-xl font-bold text-[#222] mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-6 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
