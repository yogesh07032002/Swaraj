const clients = [
  "/clients/client1.png",
  "/clients/client2.png",
  "/clients/client3.png",
  "/clients/client4.png",
  "/clients/client5.png",
  "/clients/client6.png",
];

export default function Clients() {
  return (
    <section className="bg-[#faf8f5] py-14 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="border-t border-dashed border-gray-300 pt-10 md:pt-12">

          <div className="flex flex-col lg:flex-row items-center lg:items-center gap-8 lg:gap-12">

            {/* Left Box */}
            <div className="w-full lg:w-auto border border-gray-200 bg-white px-6 md:px-8 py-6 text-center lg:text-left shadow-sm">

              <h2 className="text-3xl md:text-4xl font-bold text-[#9b7b53]">
                500+
              </h2>

              <p className="mt-2 text-xl md:text-2xl font-bold text-[#222]">
                Our Trusted Clients
              </p>

            </div>

            {/* Client Logos */}
            <div className="flex-1 w-full">

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-10 items-center">

                {clients.map((logo, index) => (
                  <div
                    key={index}
                    className="flex justify-center items-center"
                  >
                    <img
                      src={logo}
                      alt={`Client ${index + 1}`}
                      className="h-10 sm:h-12 md:h-14 object-contain opacity-50 grayscale hover:opacity-100 hover:grayscale-0 hover:scale-110 transition-all duration-300"
                    />
                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}