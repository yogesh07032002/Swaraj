import { FaQuoteLeft } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function Testimonials() {
  const reviews = [
    {
      name: "Amit Sharma",
      role: "Homeowner",
      text: "Swaraj Interior completely transformed our living space with exceptional creativity and attention to detail. The entire process was smooth, professional, and delivered exactly as promised.",
    },
    {
      name: "Priya Deshmukh",
      role: "Business Owner",
      text: "Our office interiors were designed beautifully with a perfect balance of functionality and elegance. The team maintained quality, timelines, and exceeded our expectations.",
    },
    {
      name: "Rahul Patil",
      role: "Villa Owner",
      text: "From planning to execution, every detail was handled with precision. The premium finish, innovative ideas, and dedicated support made our dream home a reality.",
    },
    {
      name: "Sneha Kulkarni",
      role: "Apartment Owner",
      text: "The designers understood our vision perfectly and created a modern, elegant home that reflects our personality. We are extremely satisfied with the final outcome.",
    },
  ];

  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-24">
      {/* Background Split */}
      <div className="absolute inset-0 flex">
  <div className="w-full lg:w-1/2 bg-[#f8f6f4]"></div>
  <div className="hidden lg:block lg:w-1/2 bg-[#262322]"></div>
</div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left */}
          <div className="lg:col-span-4 relative text-center lg:text-left">
            <h1 className="absolute -top-8 sm:-top-12 lg:-top-16 left-1/2 lg:left-0 -translate-x-1/2 lg:translate-x-0 text-[50px] sm:text-[70px] lg:text-[90px] font-black uppercase text-transparent stroke-text select-none whitespace-nowrap">
              Reviews
            </h1>

            <span className="text-[#9d7a4d] font-semibold uppercase text-sm sm:text-base">
              Our Testimonials
            </span>

            <div className="w-12 h-[2px] bg-[#9d7a4d] mt-2 mb-5 mx-auto lg:mx-0"></div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#262322]">
              Check What They Are
            </h2>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#9d7a4d] mt-2">
              Talking About
            </h2>

            <p className="text-gray-600 mt-5 leading-7 text-[15px] sm:text-base">
              At Swaraj Interior, every project is a reflection of our
              commitment to quality, creativity, and customer satisfaction.
            </p>

            <p className="text-gray-600 mt-3 leading-7 text-[15px] sm:text-base">
              Here's what our valued clients have to say about their experience
              working with us.
            </p>
          </div>

          {/* Right */}
          <div className="lg:col-span-8">
            <Swiper
              modules={[Autoplay]}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              loop={true}
              spaceBetween={25}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                640: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 2,
                },
              }}
            >
              {reviews.map((item, index) => (
                <SwiperSlide key={index}>
                  <div
                    className="border border-[#9d7a4d] bg-[#262322]
p-6 sm:p-8 lg:p-10
text-center
min-h-[380px] sm:min-h-[420px] lg:h-[450px]
flex flex-col justify-center
hover:-translate-y-2
transition-all duration-500"
                  >
                    <FaQuoteLeft
                      size={40}
                      className="sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-white mx-auto mb-6"
                    />

                    <p className="text-gray-200 italic text-base sm:text-lg lg:text-xl leading-7 sm:leading-8 lg:leading-10">
                      {item.text}
                    </p>

                    <div className="w-12 h-[2px] bg-[#9d7a4d] mx-auto my-8"></div>

                    <h3 className="text-white text-xl sm:text-2xl font-bold">
                      {item.name}
                    </h3>

                    <p className="text-[#9d7a4d] mt-2 text-base sm:text-lg">
                      {item.role}
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      <style jsx>{`
        .stroke-text {
          -webkit-text-stroke: 2px rgba(0, 0, 0, 0.05);
        }
      `}</style>
    </section>
  );
}
