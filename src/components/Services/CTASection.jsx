import React from "react";
import { MessageSquareMore } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="bg-white py-12 lg:py-10">
      <div className="max-w-8xl mx-auto px-5 sm:px-8 lg:px-16 xl:px-32 2xl:px-30">

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-10 items-center">

          {/* Left */}
          <div className="flex flex-col sm:flex-row items-center lg:items-center gap-5 text-center sm:text-left">

            <div className="flex justify-center items-center w-16 h-16 rounded-full border border-[#d7c7b5] text-[#9c7646] shrink-0">
              <MessageSquareMore size={38} strokeWidth={1.5} />
            </div>

            <div className="sm:border-l border-[#d7c7b5] sm:pl-5">
              <p className="text-[#222] font-semibold text-base">
                Book Your Schedule
              </p>

              <h3 className="text-xl sm:text-xl font-bold text-[#555] tracking-wide mt-1">
                +91 77440 70754
              </h3>
            </div>

          </div>

          {/* Center */}
          <div className="lg:col-span-2 text-center lg:text-left">
            <p className="text-gray-600 text-base sm:text-base leading-7 sm:leading-8">
              Looking for premium furniture manufacturing and customized
              interior solutions? Contact our experts today to discuss your
              project and get a personalized consultation.
            </p>
          </div>

          {/* Right */}
          <div className="flex justify-center lg:justify-end">
            <Link
              to="/contact"
              className="w-full sm:w-auto text-center bg-[#9c7646] text-white px-8 py-4 font-semibold hover:bg-[#222] transition-all duration-300 rounded-md"
            >
              Book An Appointment
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}