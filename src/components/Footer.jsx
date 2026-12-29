import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../data/products";
import {
  FaFacebookF,
  FaInstagram,
  FaGooglePlusG,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  const prefersReduced = useReducedMotion();
  const [openProductCat, setOpenProductCat] = useState(
    PRODUCT_CATEGORIES[0].id
  );
  return (
    <footer
      className="relative bg-cover bg-center"
      style={{
        backgroundImage: "url('/homeservice.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/85"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-10 text-white">
        {/* ================= TOP ================= */}
        <div className="flex flex-col lg:flex-row items-left lg:items-center justify-between gap-10 lg:gap-14">
          <div className="flex items-center gap-4 text-center lg:text-left">
            <img
              src="/logo.png"
              alt="Swaraj group of Industries"
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
            />

            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                Swaraj group of Industries
              </h2>

              <p className="text-gray-300 text-sm sm:text-base mt-1">
                Design • Decor • Excellence
              </p>
            </div>
          </div>

          <p className="text-left lg:text-right italic text-base sm:text-lg lg:text-xl text-gray-300 leading-8 lg:max-w-3xl">
            “Transforming spaces with creativity, craftsmanship, and timeless
            design. We create interiors that reflect your personality while
            delivering comfort, elegance, and lasting value.”
          </p>
        </div>

        <hr className="border-gray-700 my-10 lg:my-10" />

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-5">About</h3>

            <p className="text-gray-300 leading-7 text-sm sm:text-base">
              Creating elegant interiors that blend style, comfort, and
              functionality for homes, offices, and commercial spaces.
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-7">
              {[
                {
                  icon: FaFacebookF,
                  link: "https://www.facebook.com/share/14oaS1dhzSA/",
                  label: "Facebook",
                },
                {
                  icon: FaInstagram,
                  link: "https://www.instagram.com/swarajinteriors_pune/",
                  label: "Instagram",
                },
              ].map(({ icon: Icon, link, label }, i) => (
                <a
                  href={link}
                  key={i}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#a88458] duration-300 flex items-center justify-center"
                >
                  <Icon />
                </a>
              ))}
            </div>

            {/* Contact */}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-bold mb-5">Quick Links</h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link to="/" className="hover:text-[#a88458] duration-300">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-[#a88458] duration-300">
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-[#a88458] duration-300"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/gallery"
                  className="hover:text-[#a88458] duration-300"
                >
                  Gallery
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#a88458] duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Products (Expandable Categories) */}
          <div>
            <h3 className="text-2xl font-bold mb-5">Products</h3>

            <div className="space-y-2">
              {PRODUCT_CATEGORIES.map((category) => {
                const isOpen = openProductCat === category.id;
                return (
                  <div
                    key={category.id}
                    className="border-b border-white/15 pb-2 last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenProductCat((prev) =>
                          prev === category.id ? null : category.id
                        )
                      }
                      aria-expanded={isOpen}
                      className={`w-full flex items-center justify-between gap-2 py-1.5 text-left text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                        isOpen
                          ? "text-[#EFA736]"
                          : "text-white hover:text-[#a88458]"
                      }`}
                    >
                      <span>{category.name}</span>
                      <ChevronDown
                        size={16}
                        className={`shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={
                            prefersReduced
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden pl-2 pt-1.5 pb-1 space-y-1.5 text-gray-300 text-sm"
                        >
                          {category.products.map((product) => (
                            <li key={product.slug}>
                              <Link
                                to={product.path}
                                className="block py-0.5 hover:text-[#a88458] transition-colors duration-200"
                              >
                                {product.name}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Services */}
          {/* Services */}
          <div>
            <h3 className="text-2xl font-bold mb-5">Our Services</h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link
                  to="/office-furniture"
                  className="hover:text-[#a88458] duration-300"
                >
                  Office Furniture Manufacturing
                </Link>
              </li>

              <li>
                <Link
                  to="/residential-furniture"
                  className="hover:text-[#a88458] duration-300"
                >
                  Residential Furniture
                </Link>
              </li>

              <li>
                <Link
                  to="/commercial-furniture"
                  className="hover:text-[#a88458] duration-300"
                >
                  Commercial Interior Furniture
                </Link>
              </li>

              <li>
                <Link
                  to="/design-planning"
                  className="hover:text-[#a88458] duration-300"
                >
                  Furniture Design & Space Planning
                </Link>
              </li>

              <li>
                <Link
                  to="/manufacturing"
                  className="hover:text-[#a88458] duration-300"
                >
                  Furniture Manufacturing & Modern Machinery
                </Link>
              </li>

              <li>
                <Link
                  to="/installation"
                  className="hover:text-[#a88458] duration-300"
                >
                  Installation Services
                </Link>
              </li>

              <li>
                <Link
                  to="/turnkey-solutions"
                  className="hover:text-[#a88458] duration-300"
                >
                  Turnkey Furniture Solutions
                </Link>
              </li>

              <li>
                <Link
                  to="/b2b-solutions"
                  className="hover:text-[#a88458] duration-300"
                >
                  B2B Furniture Solutions
                </Link>
              </li>

              <li>
                <Link
                  to="/b2c-solutions"
                  className="hover:text-[#a88458] duration-300"
                >
                  B2C Furniture Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          {/* Contact Details */}
          <div>
            <h3 className="text-2xl font-bold mb-5">Contact Details</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 min-w-[44px] rounded-full bg-[#a88458] flex items-center justify-center text-white">
                  <FaMapMarkerAlt size={18} />
                </div>

                <div>
                  <h4 className="font-semibold mb-1 text-white">Address</h4>

                  <p className="text-gray-300 text-sm leading-6">
                    <span className="font-medium text-white">
                      Swaraj Enterprises
                    </span>
                    <br />
                    Sr. No. 121/4, Near Palm Spring Society,
                    <br />
                    Ravet, PCMC, Pune – 412101,
                    <br />
                    Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#a88458] flex items-center justify-center">
                  <FaPhoneAlt />
                </div>

                <div>
                  <h4 className="font-semibold mb-1">Phone</h4>

                  <a
                    href="tel:+917744070754"
                    className="text-gray-300 hover:text-[#a88458] duration-300"
                  >
                    +91 77440 70754
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#a88458] flex items-center justify-center">
                  <FaEnvelope />
                </div>

                <div>
                  <h4 className="font-semibold mb-1">Email</h4>

                  <a
                    href="mailto:swarajenterprises@gmail.com"
                    className="text-gray-300 break-all hover:text-[#a88458] duration-300"
                  >
                    swarajenterprises@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 my-10 lg:my-14" />

        {/* ================= COPYRIGHT ================= */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 text-center">
          <p className="text-gray-300 text-sm">
            © {new Date().getFullYear()} Swaraj group of Industries. All Rights Reserved.
          </p>

          <p className="text-gray-300 text-sm">
            Designed & Developed by{" "}
            <a
              href="https://hashgridtech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#EFA736] hover:text-white font-semibold transition"
            >
              Hashgrid Technologies Pvt. Ltd.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
