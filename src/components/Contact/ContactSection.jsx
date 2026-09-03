import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneNumber = "917744070754"; // +91 शिवाय

    const text = `
*New Inquiry - Swaraj Enterprises*

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📱 Phone: ${formData.phone}
🏠 Project: ${formData.project}

📝 Message:
${formData.message}
`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
  };

  return (
    <section
      className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div
          className="text-left md:text-center max-w-4xl mx-auto"
          data-aos="fade-down"
          data-aos-duration="1000"
        >
          <h2 className="text-3xl lg:text-5xl font-bold leading-tight text-[#232120]">
            We'd Love To Hear From You,
            <br />
            <span className="text-[#9b7b53]">Let's Build Your Dream Space</span>
          </h2>

          <p className="mt-8 text-lg text-gray-500 leading-8">
            Have a project in mind? Whether it's a home, office, or commercial
            space, our experts are ready to transform your vision into
            beautifully crafted interiors.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8 mt-12">
          {/* Location */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="900"
            className="flex items-start sm:items-center gap-5 bg-[#f7f4f2] p-6 lg:p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-500"
          >
            <div className="min-w-[50px] w-12 h-12 rounded-full bg-[#9b7b53] flex items-center justify-center text-white text-2xl">
              <FaMapMarkerAlt />
            </div>

            <div>
              <h3 className="text-2xl lg:text-2xl font-bold text-[#232120]">
                Location
              </h3>

              <p className="text-gray-500 mt-2 leading-7 text-sm lg:text-base">
                Swaraj Enterprises Sr. No. 121/4, Near Palm Spring Society,
                Ravet, PCMC, Pune – 412101,
                <br />
                Maharashtra, India
              </p>
            </div>
          </div>

          {/* Email */}
          <div
            data-aos="fade-up"
            data-aos-delay="250"
            data-aos-duration="900"
            className="flex items-start sm:items-center gap-5 bg-[#f7f4f2] p-6 lg:p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-500"
          >
            <div className="min-w-[50px] w-12 h-12 rounded-full bg-[#9b7b53] flex items-center justify-center text-white text-2xl">
              <FaEnvelope />
            </div>

            <div className="min-w-0">
              <h3 className="text-2xl lg:text-2xl font-bold text-[#232120]">
                Email
              </h3>

              <p className="text-gray-500 mt-2 break-all text-sm lg:text-base">
                swarajenterprises@gmail.com
              </p>
            </div>
          </div>

          {/* Contact */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            data-aos-duration="900"
            className="flex items-start sm:items-center gap-5 bg-[#f7f4f2] p-6 lg:p-6 hover:-translate-y-2 hover:shadow-xl transition-all duration-500"
          >
            <div className="min-w-[50px] w-12 h-12 rounded-full bg-[#9b7b53] flex items-center justify-center text-white text-2xl">
              <FaPhoneAlt />
            </div>

            <div>
              <h3 className="text-2xl lg:text-2xl font-bold text-[#232120]">
                Contact
              </h3>

              <p className="text-gray-500 mt-2 text-sm lg:text-base">
                +91 77440 70754
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-16">
          {/* Google Map */}
          <div data-aos="fade-right" data-aos-duration="1200">
            <iframe
              className="w-full h-[300px] sm:h-[400px] lg:h-[570px] rounded-xl"
              src="https://maps.google.com/maps?q=Sr.%20No.%20121/4,%20Near%20Palm%20Spring%20Society,%20Ravet,%20PCMC,%20Pune%20412101&t=&z=16&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
            ></iframe>
          </div>
          {/* Form */}

          <div data-aos="fade-left" data-aos-duration="1200">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232120]">
              Send Us A Message
            </h3>

            <p className="text-gray-500 mt-5 leading-8">
              Tell us about your project and our team will contact you with the
              best interior design solutions tailored to your needs.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="grid md:grid-cols-2 gap-5">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full border border-gray-200 px-5 py-4 outline-none focus:border-[#9b7b53] rounded-lg"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full border border-gray-200 px-5 py-4 outline-none focus:border-[#9b7b53] rounded-lg"
                />
              </div>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full border border-gray-200 px-5 py-4 outline-none focus:border-[#9b7b53] rounded-lg"
              />

              <input
                type="text"
                name="project"
                value={formData.project}
                onChange={handleChange}
                placeholder="Project Type"
                className="w-full border border-gray-200 px-5 py-4 outline-none focus:border-[#9b7b53] rounded-lg"
              />

              <textarea
                rows={3}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                className="w-full border border-gray-200 px-5 py-4 outline-none focus:border-[#9b7b53] rounded-lg"
              />

              <button
                type="submit"
                className="w-full sm:w-auto bg-[#9b7b53] hover:bg-[#232120] text-white px-10 py-4 font-semibold rounded-lg transition"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
