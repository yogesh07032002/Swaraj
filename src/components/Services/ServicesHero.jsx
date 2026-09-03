import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function ServicesHero() {
  return (
    <section
      className="relative overflow-hidden
      h-[260px]
      sm:h-[320px]
      md:h-[380px]
      lg:h-[420px]
      xl:h-[450px]
      flex items-center justify-center"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat lg:bg-fixed animate-[zoomHero_15s_ease-in-out_infinite_alternate]"
        style={{
          backgroundImage: "url('/home2.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center justify-center text-center
        px-5 sm:px-6 lg:px-8
        mt-12 lg:mt-26"
      >
        {/* Title */}
        <h1
          data-aos="fade-up"
          className="text-white font-bold uppercase tracking-wide
          text-3xl
          sm:text-4xl
          md:text-5xl
          lg:text-5xl"
        >
          Services
        </h1>

        

        {/* Breadcrumb */}
        <div
          data-aos="fade-up"
          data-aos-delay="400"
          className="flex items-center gap-2 mt-5
          text-sm
          sm:text-base
          md:text-lg"
        >
          <Link
            to="/"
            className="text-white hover:text-[#EFA736] transition duration-300"
          >
            Home
          </Link>

          <ChevronRight size={18} className="text-white" />

          <span className="text-[#EFA736] font-semibold">
            Services
          </span>
        </div>
      </div>

      {/* Custom Animation */}
      <style>{`
        @keyframes zoomHero {
          0%{
            transform:scale(1);
          }
          100%{
            transform:scale(1.08);
          }
        }
      `}</style>
    </section>
  );
}