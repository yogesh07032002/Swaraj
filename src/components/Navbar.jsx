import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PRODUCT_CATEGORIES } from "../data/products";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaGooglePlusG,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";

const Header = () => {
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [productsOpenPath, setProductsOpenPath] = useState(null);
  const productsOpen = productsOpenPath === location.pathname;
  const setProductsOpen = (value) => {
    setProductsOpenPath((prev) => {
      const current = prev === location.pathname;
      const next = typeof value === "function" ? value(current) : value;
      return next ? location.pathname : null;
    });
  };
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileProductCat, setMobileProductCat] = useState(
    PRODUCT_CATEGORIES[0].id
  );

  const productsMenuRef = useRef(null);
  const productsTriggerRef = useRef(null);
  const hoverCloseTimer = useRef(null);

  const clearHoverTimer = () => {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
  };

  const openProductsDesktop = () => {
    clearHoverTimer();
    setProductsOpenPath(location.pathname);
  };

  const scheduleCloseProductsDesktop = () => {
    clearHoverTimer();
    hoverCloseTimer.current = setTimeout(() => {
      setProductsOpenPath(null);
    }, 160);
  };

  // ================= OUTSIDE CLICK & ESCAPE FOR PRODUCTS MEGA MENU =================
  useEffect(() => {
    if (!productsOpen) return;

    const handleClickOutside = (e) => {
      if (
        productsMenuRef.current &&
        !productsMenuRef.current.contains(e.target) &&
        productsTriggerRef.current &&
        !productsTriggerRef.current.contains(e.target)
      ) {
        setProductsOpenPath(null);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setProductsOpenPath(null);
        productsTriggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [productsOpen]);

  useEffect(() => () => clearHoverTimer(), []);

  // ================= ACTIVE PRODUCTS ROUTE =================
  const isProductsActive = () => {
    return location.pathname.startsWith("/products/");
  };

  // ================= SCROLL =================
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ================= BODY SCROLL LOCK =================
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  // ================= ACTIVE ROUTE =================
  const isActive = (path) => {
    return location.pathname === path;
  };

  // ================= SERVICES ROUTES =================
  const serviceRoutes = [
    "/services",
    "/office-furniture",
    "/residential-furniture",
    "/commercial-furniture",
    "/design-planning",
    "/manufacturing",
    "/installation",
    "/turnkey-solutions",
    "/b2b-solutions",
    "/b2c-solutions",
  ];

  const isServiceActive = () => {
    return serviceRoutes.includes(location.pathname);
  };

  // ================= CLOSE MOBILE MENU =================
  const closeMobileMenu = () => {
    setMenuOpen(false);
    setServiceOpen(false);
    setMobileProductsOpen(false);
    setProductsOpen(false);
  };

  const handleProductsTriggerKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setProductsOpen((prev) => !prev);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setProductsOpen(true);
      requestAnimationFrame(() => {
        const firstLink = productsMenuRef.current?.querySelector("a");
        firstLink?.focus();
      });
    } else if (e.key === "Escape") {
      setProductsOpen(false);
    }
  };

  const handleMegaMenuKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const links = Array.from(
        productsMenuRef.current?.querySelectorAll("a") || []
      );
      if (!links.length) return;
      const idx = links.indexOf(document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      const nextIdx =
        e.key === "ArrowDown"
          ? (idx + 1) % links.length
          : (idx - 1 + links.length) % links.length;
      links[nextIdx]?.focus();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 text-white transition-all duration-500 ${
        scrolled || isProductsActive()
          ? "bg-[#262525]/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      {/* =====================================================
          TOP BAR
      ====================================================== */}

      <div
        className={`hidden lg:block border-b border-white/20 overflow-hidden transition-all duration-500 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-24 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto h-20 lg:h-16 flex items-center justify-between px-4 lg:px-6">
          {/* LEFT CONTACT INFO */}
          <div className="flex items-center text-sm">
            {/* Phone */}
            <a
              href="tel:+917744070754"
              className="flex items-center gap-2 pr-6 border-r border-white/20 hover:text-[#EFA736] transition duration-300"
            >
              <FaPhoneAlt className="text-xs" />
              <span>+91 77440 70754</span>
            </a>

            {/* Email */}
            <a
              href="mailto:swarajenterprises@gmail.com"
              className="flex items-center gap-2 px-6 border-r border-white/20 hover:text-[#EFA736] transition duration-300"
            >
              <FaEnvelope className="text-xs" />
              <span>swarajenterprises@gmail.com</span>
            </a>

            {/* Timing */}
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-[#EFA736] mt-1" />
              <span>
                {" "}
                Swaraj Enterprises Sr. No. 121/4, Near Palm Spring Society,
                Ravet, PCMC, Pune – 412101,
              </span>
            </div>
          </div>

          {/* SOCIAL LINKS */}
          {/* SOCIAL LINKS */}
          <div className="flex items-center gap-3">
            {/* FACEBOOK */}
            <a
              href="https://www.facebook.com/share/14oaS1dhzSA/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="
      w-9 h-9
      flex items-center justify-center
      rounded-full
      border border-white/20
      bg-white/5
      text-white
      hover:bg-[#EFA736]
      hover:border-[#EFA736]
      hover:text-white
      hover:scale-110
      transition-all
      duration-300
    "
            >
              <FaFacebookF size={14} />
            </a>

            {/* INSTAGRAM */}
            <a
              href="https://www.instagram.com/swarajinteriors_pune/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="
      w-9 h-9
      flex items-center justify-center
      rounded-full
      border border-white/20
      bg-white/5
      text-white
      hover:bg-[#EFA736]
      hover:border-[#EFA736]
      hover:text-white
      hover:scale-110
      transition-all
      duration-300
    "
            >
              <FaInstagram size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* =====================================================
          MAIN NAVBAR
      ====================================================== */}

      <div
        className="
          relative
          max-w-7xl
          mx-auto
          flex
          items-center
          justify-between
          px-4
          sm:px-6
          lg:px-6
          h-16
          lg:h-20
          transition-all
          duration-500
        "
      >
        {/* =================================================
            LOGO
        ================================================== */}

        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex items-center gap-3"
        >
          <img
            src="/logo.png"
            alt="Swaraj Enterprises"
            className="w-10 sm:w-12 lg:w-14"
          />

          <div className="leading-none">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold uppercase tracking-wide">
              Swaraj
            </h2>

            <h3 className="text-[#EFA736] text-base sm:text-lg lg:text-xl font-semibold uppercase">
              Interior
            </h3>

            <p className="hidden lg:block text-white/80 text-[11px] mt-1 tracking-widest uppercase">
              Design • Décor • Excellence
            </p>
          </div>
        </Link>

        {/* =================================================
            DESKTOP NAVIGATION
        ================================================== */}

        <ul className="hidden lg:flex items-center gap-5 xl:gap-8 uppercase font-semibold tracking-wide text-[14px] xl:text-[15px] whitespace-nowrap">
          {/* HOME */}
          <li>
            <Link
              to="/"
              className={`relative py-2 transition duration-300 ${
                isActive("/") ? "text-[#EFA736]" : "hover:text-[#EFA736]"
              }`}
            >
              Home
              {isActive("/") && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#EFA736]"
                />
              )}
            </Link>
          </li>

          {/* ABOUT */}
          <li>
            <Link
              to="/about"
              className={`relative py-2 transition duration-300 ${
                isActive("/about") ? "text-[#EFA736]" : "hover:text-[#EFA736]"
              }`}
            >
              About
              {isActive("/about") && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#EFA736]"
                />
              )}
            </Link>
          </li>

          {/* =================================================
              SERVICES DROPDOWN
          ================================================== */}

          <li className="relative group">
            <Link
              to="/services"
              className={`relative flex items-center gap-1 py-2 transition duration-300 ${
                isServiceActive() ? "text-[#EFA736]" : "hover:text-[#EFA736]"
              }`}
            >
              Services
              <ChevronDown
                size={16}
                className="transition-transform duration-300 group-hover:rotate-180"
              />
              {isServiceActive() && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 right-4 -bottom-1 h-[2px] bg-[#EFA736]"
                />
              )}
            </Link>

            {/* DROPDOWN */}
            <div
              className="
                absolute
                left-0
                top-10
                w-80
                bg-white
                text-black
                shadow-2xl
                opacity-0
                invisible
                group-hover:opacity-100
                group-hover:visible
                transition-all
                duration-300
                z-50
              "
            >
              {/* ALL SERVICES */}
              <Link
                to="/services"
                className={`block px-6 py-3 border-b hover:bg-[#EFA736] hover:text-white transition ${
                  isActive("/services") ? "bg-[#EFA736] text-white" : ""
                }`}
              >
                All Services
              </Link>

              {/* OFFICE */}
              <Link
                to="/office-furniture"
                className={`block px-6 py-3 border-b hover:bg-[#EFA736] hover:text-white transition ${
                  isActive("/office-furniture") ? "bg-[#EFA736] text-white" : ""
                }`}
              >
                Office Furniture Manufacturing
              </Link>

              {/* RESIDENTIAL */}
              <Link
                to="/residential-furniture"
                className={`block px-6 py-3 border-b hover:bg-[#EFA736] hover:text-white transition ${
                  isActive("/residential-furniture")
                    ? "bg-[#EFA736] text-white"
                    : ""
                }`}
              >
                Residential Furniture
              </Link>

              {/* COMMERCIAL */}
              <Link
                to="/commercial-furniture"
                className={`block px-6 py-3 border-b hover:bg-[#EFA736] hover:text-white transition ${
                  isActive("/commercial-furniture")
                    ? "bg-[#EFA736] text-white"
                    : ""
                }`}
              >
                Commercial Interior Furniture
              </Link>

              {/* DESIGN */}
              <Link
                to="/design-planning"
                className={`block px-6 py-3 border-b hover:bg-[#EFA736] hover:text-white transition ${
                  isActive("/design-planning") ? "bg-[#EFA736] text-white" : ""
                }`}
              >
                Furniture Design & Space Planning
              </Link>

              {/* MANUFACTURING */}
              <Link
                to="/manufacturing"
                className={`block px-6 py-3 border-b hover:bg-[#EFA736] hover:text-white transition ${
                  isActive("/manufacturing") ? "bg-[#EFA736] text-white" : ""
                }`}
              >
                Furniture Manufacturing & Modern Machinery
              </Link>

              {/* INSTALLATION */}
              <Link
                to="/installation"
                className={`block px-6 py-3 border-b hover:bg-[#EFA736] hover:text-white transition ${
                  isActive("/installation") ? "bg-[#EFA736] text-white" : ""
                }`}
              >
                Installation Services
              </Link>

              {/* TURNKEY */}
              <Link
                to="/turnkey-solutions"
                className={`block px-6 py-3 border-b hover:bg-[#EFA736] hover:text-white transition ${
                  isActive("/turnkey-solutions")
                    ? "bg-[#EFA736] text-white"
                    : ""
                }`}
              >
                Turnkey Furniture Solutions
              </Link>

              {/* B2B */}
              <Link
                to="/b2b-solutions"
                className={`block px-6 py-3 border-b hover:bg-[#EFA736] hover:text-white transition ${
                  isActive("/b2b-solutions") ? "bg-[#EFA736] text-white" : ""
                }`}
              >
                B2B Furniture Solutions
              </Link>

              {/* B2C */}
              <Link
                to="/b2c-solutions"
                className={`block px-6 py-3 hover:bg-[#EFA736] hover:text-white transition ${
                  isActive("/b2c-solutions") ? "bg-[#EFA736] text-white" : ""
                }`}
              >
                B2C Furniture Solutions
              </Link>
            </div>
          </li>

          {/* PRODUCTS MEGA DROPDOWN TRIGGER */}
          <li
            onMouseEnter={openProductsDesktop}
            onMouseLeave={scheduleCloseProductsDesktop}
          >
            <button
              ref={productsTriggerRef}
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              onKeyDown={handleProductsTriggerKeyDown}
              aria-expanded={productsOpen}
              aria-haspopup="menu"
              aria-controls="products-mega-menu"
              className={`relative flex items-center gap-1 py-2 uppercase transition duration-300 cursor-pointer focus:outline-none focus-visible:text-[#EFA736] ${
                isProductsActive() || productsOpen
                  ? "text-[#EFA736]"
                  : "hover:text-[#EFA736]"
              }`}
            >
              Products
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${
                  productsOpen ? "rotate-180" : ""
                }`}
              />
              {isProductsActive() && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 right-4 -bottom-1 h-[2px] bg-[#EFA736]"
                />
              )}
            </button>
          </li>

          {/* GALLERY */}
          <li>
            <Link
              to="/gallery"
              className={`relative py-2 transition duration-300 ${
                isActive("/gallery") ? "text-[#EFA736]" : "hover:text-[#EFA736]"
              }`}
            >
              Gallery
              {isActive("/gallery") && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#EFA736]"
                />
              )}
            </Link>
          </li>

          {/* CONTACT */}
          <li>
            <Link
              to="/contact"
              className={`relative py-2 transition duration-300 ${
                isActive("/contact") ? "text-[#EFA736]" : "hover:text-[#EFA736]"
              }`}
            >
              Contact
              {isActive("/contact") && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#EFA736]"
                />
              )}
            </Link>
          </li>
        </ul>

        {/* =================================================
            DESKTOP QUOTE BUTTON
        ================================================== */}

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="
              bg-[#EFA736]
              hover:bg-white
              hover:text-[#262525]
              text-white
              px-7
              py-3
              font-semibold
              uppercase
              transition
              duration-300
            "
          >
            Get A Quote
          </Link>
        </div>

        {/* =================================================
            MOBILE MENU BUTTON
        ================================================== */}

        <button
          onClick={() => {
            setMenuOpen(!menuOpen);

            if (menuOpen) {
              setServiceOpen(false);
              setMobileProductsOpen(false);
            }
          }}
          className="lg:hidden p-1"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* =================================================
            DESKTOP PRODUCTS 3-COLUMN MEGA DROPDOWN
        ================================================== */}
        <AnimatePresence>
          {productsOpen && (
            <motion.div
              ref={productsMenuRef}
              id="products-mega-menu"
              role="menu"
              aria-label="Products menu"
              onMouseEnter={openProductsDesktop}
              onMouseLeave={scheduleCloseProductsDesktop}
              onKeyDown={handleMegaMenuKeyDown}
              initial={
                prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-full w-[min(calc(100%-2rem),1100px)] max-h-[calc(100vh-110px)] overflow-y-auto bg-white text-[#222] shadow-2xl rounded-b-lg border-t-2 border-[#EFA736] z-50"
            >
              <div className="grid grid-cols-3 divide-x divide-gray-100 p-6 xl:p-7">
                {PRODUCT_CATEGORIES.map((category, colIdx) => (
                  <motion.div
                    key={category.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.26,
                      delay: colIdx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`group/col ${
                      colIdx === 0
                        ? "pr-6"
                        : colIdx === 1
                        ? "px-6"
                        : "pl-6"
                    }`}
                  >

                    <h3 className="text-[13px] font-bold uppercase tracking-wider text-[#262525] pb-2.5 mb-2 border-b border-gray-200 flex items-center justify-between">
                      <span>{category.name}</span>
                      <span className="text-[11px] font-semibold text-[#9c7646] bg-[#f8f4ef] px-2 py-0.5 rounded-sm tabular-nums">
                        {category.products.length}
                      </span>
                    </h3>

                    <ul className="space-y-0.5">
                      {category.products.map((product, itemIdx) => {
                        const active = isActive(product.path);
                        return (
                          <motion.li
                            key={product.slug}
                            initial={
                              prefersReduced ? false : { opacity: 0, x: -6 }
                            }
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.24,
                              delay: Math.min(
                                colIdx * 0.045 + itemIdx * 0.022,
                                0.3
                              ),
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            <Link
                              role="menuitem"
                              to={product.path}
                              onClick={() => setProductsOpen(false)}
                              className={`group/item flex items-center justify-between gap-2 px-2.5 py-1.5 text-[13.5px] font-medium normal-case tracking-normal rounded-sm transition-all duration-250 ${
                                active
                                  ? "bg-[#EFA736] text-white"
                                  : "text-[#333] hover:bg-[#f8f4ef] hover:text-[#9c7646] hover:translate-x-1"
                              }`}
                            >
                              <span className="truncate">{product.name}</span>
                              <ArrowRight
                                size={13}
                                className={`shrink-0 transition-all duration-250 ${
                                  active
                                    ? "opacity-100 text-white"
                                    : "opacity-0 -translate-x-1 text-[#9c7646] group-hover/item:opacity-100 group-hover/item:translate-x-0"
                                }`}
                              />
                            </Link>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* =====================================================
          MOBILE MENU
      ====================================================== */}

      {menuOpen && (
        <div
          className="
            lg:hidden
            fixed
            top-16
            left-0
            w-full
            h-[calc(100vh-64px)]
            bg-[#262525]
            z-40
            overflow-y-auto
            pb-10
          "
          style={{
            WebkitOverflowScrolling: "touch",
          }}
        >
          {/* HOME */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className={`block px-6 py-4 border-b border-white/10 text-lg ${
              isActive("/") ? "text-[#EFA736] bg-white/5" : ""
            }`}
          >
            Home
          </Link>

          {/* ABOUT */}
          <Link
            to="/about"
            onClick={closeMobileMenu}
            className={`block px-6 py-4 border-b border-white/10 text-lg ${
              isActive("/about") ? "text-[#EFA736] bg-white/5" : ""
            }`}
          >
            About
          </Link>

          {/* SERVICES */}
          <div className="border-b border-white/10">
            <button
              onClick={() => setServiceOpen(!serviceOpen)}
              className={`w-full flex justify-between items-center px-6 py-4 text-lg ${
                isServiceActive() ? "text-[#EFA736]" : ""
              }`}
            >
              <span>Services</span>

              <ChevronDown
                size={20}
                className={`transition-transform duration-300 ${
                  serviceOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* MOBILE SERVICE DROPDOWN */}
            {serviceOpen && (
              <div className="bg-[#1d1d1d]">
                {/* ALL SERVICES */}
                <Link
                  to="/services"
                  onClick={closeMobileMenu}
                  className={`block py-3 pl-10 border-b border-white/10 ${
                    isActive("/services")
                      ? "text-[#EFA736] bg-white/5"
                      : "text-gray-300"
                  }`}
                >
                  All Services
                </Link>

                {/* OFFICE */}
                <Link
                  to="/office-furniture"
                  onClick={closeMobileMenu}
                  className={`block py-3 pl-10 border-b border-white/10 ${
                    isActive("/office-furniture")
                      ? "text-[#EFA736] bg-white/5"
                      : "text-gray-300"
                  }`}
                >
                  Office Furniture Manufacturing
                </Link>

                {/* RESIDENTIAL */}
                <Link
                  to="/residential-furniture"
                  onClick={closeMobileMenu}
                  className={`block py-3 pl-10 border-b border-white/10 ${
                    isActive("/residential-furniture")
                      ? "text-[#EFA736] bg-white/5"
                      : "text-gray-300"
                  }`}
                >
                  Residential Furniture
                </Link>

                {/* COMMERCIAL */}
                <Link
                  to="/commercial-furniture"
                  onClick={closeMobileMenu}
                  className={`block py-3 pl-10 border-b border-white/10 ${
                    isActive("/commercial-furniture")
                      ? "text-[#EFA736] bg-white/5"
                      : "text-gray-300"
                  }`}
                >
                  Commercial Interior Furniture
                </Link>

                {/* DESIGN */}
                <Link
                  to="/design-planning"
                  onClick={closeMobileMenu}
                  className={`block py-3 pl-10 border-b border-white/10 ${
                    isActive("/design-planning")
                      ? "text-[#EFA736] bg-white/5"
                      : "text-gray-300"
                  }`}
                >
                  Furniture Design & Space Planning
                </Link>

                {/* MANUFACTURING */}
                <Link
                  to="/manufacturing"
                  onClick={closeMobileMenu}
                  className={`block py-3 pl-10 border-b border-white/10 ${
                    isActive("/manufacturing")
                      ? "text-[#EFA736] bg-white/5"
                      : "text-gray-300"
                  }`}
                >
                  Furniture Manufacturing & Modern Machinery
                </Link>

                {/* INSTALLATION */}
                <Link
                  to="/installation"
                  onClick={closeMobileMenu}
                  className={`block py-3 pl-10 border-b border-white/10 ${
                    isActive("/installation")
                      ? "text-[#EFA736] bg-white/5"
                      : "text-gray-300"
                  }`}
                >
                  Installation Services
                </Link>

                {/* TURNKEY */}
                <Link
                  to="/turnkey-solutions"
                  onClick={closeMobileMenu}
                  className={`block py-3 pl-10 border-b border-white/10 ${
                    isActive("/turnkey-solutions")
                      ? "text-[#EFA736] bg-white/5"
                      : "text-gray-300"
                  }`}
                >
                  Turnkey Furniture Solutions
                </Link>

                {/* B2B */}
                <Link
                  to="/b2b-solutions"
                  onClick={closeMobileMenu}
                  className={`block py-3 pl-10 border-b border-white/10 ${
                    isActive("/b2b-solutions")
                      ? "text-[#EFA736] bg-white/5"
                      : "text-gray-300"
                  }`}
                >
                  B2B Furniture Solutions
                </Link>

                {/* B2C */}
                <Link
                  to="/b2c-solutions"
                  onClick={closeMobileMenu}
                  className={`block py-3 pl-10 ${
                    isActive("/b2c-solutions")
                      ? "text-[#EFA736] bg-white/5"
                      : "text-gray-300"
                  }`}
                >
                  B2C Furniture Solutions
                </Link>
              </div>
            )}
          </div>

          {/* PRODUCTS MOBILE ACCORDION */}
          <div className="border-b border-white/10">
            <button
              type="button"
              onClick={() => setMobileProductsOpen((prev) => !prev)}
              aria-expanded={mobileProductsOpen}
              className={`w-full flex justify-between items-center px-6 py-4 text-lg ${
                isProductsActive() ? "text-[#EFA736]" : ""
              }`}
            >
              <span>Products</span>

              <ChevronDown
                size={20}
                className={`transition-transform duration-300 ${
                  mobileProductsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {mobileProductsOpen && (
                <motion.div
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  exit={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[#1d1d1d] overflow-hidden"
                >
                  {PRODUCT_CATEGORIES.map((category) => {
                    const catOpen = mobileProductCat === category.id;
                    return (
                      <div
                        key={category.id}
                        className="border-t border-white/10 first:border-t-0"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setMobileProductCat((prev) =>
                              prev === category.id ? null : category.id
                            )
                          }
                          aria-expanded={catOpen}
                          className={`w-full flex justify-between items-center pl-8 pr-6 py-3 text-sm font-semibold uppercase tracking-wider ${
                            catOpen ? "text-[#EFA736]" : "text-white/90"
                          }`}
                        >
                          <span>{category.name}</span>
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-300 shrink-0 ${
                              catOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {catOpen && (
                            <motion.div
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
                              transition={{ duration: 0.24, ease: "easeOut" }}
                              className="bg-[#171717] overflow-hidden"
                            >
                              {category.products.map((product) => (
                                <Link
                                  key={product.slug}
                                  to={product.path}
                                  onClick={closeMobileMenu}
                                  className={`block py-3 pl-12 pr-6 border-t border-white/5 text-[15px] ${
                                    isActive(product.path)
                                      ? "text-[#EFA736] bg-white/5"
                                      : "text-gray-300 hover:text-[#EFA736]"
                                  }`}
                                >
                                  {product.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* GALLERY */}
          <Link
            to="/gallery"
            onClick={closeMobileMenu}
            className={`block px-6 py-4 border-b border-white/10 text-lg ${
              isActive("/gallery") ? "text-[#EFA736] bg-white/5" : ""
            }`}
          >
            Gallery
          </Link>

          {/* CONTACT */}
          <Link
            to="/contact"
            onClick={closeMobileMenu}
            className={`block px-6 py-4 border-b border-white/10 text-lg ${
              isActive("/contact") ? "text-[#EFA736] bg-white/5" : ""
            }`}
          >
            Contact
          </Link>

          {/* =================================================
              MOBILE QUOTE BUTTON
          ================================================== */}

          <div className="p-6">
            <Link
              to="/contact"
              onClick={closeMobileMenu}
              className="
                block
                text-center
                bg-[#EFA736]
                text-white
                py-3
                rounded-md
                font-semibold
                hover:bg-white
                hover:text-[#262525]
                transition
              "
            >
              Get A Quote
            </Link>
          </div>

          {/* =================================================
              MOBILE CONTACT INFO
          ================================================== */}

          <div className="border-t border-white/10 px-6 py-6 space-y-4">
            {/* PHONE */}
            <a
              href="tel:+917744070754"
              className="flex items-center gap-3 hover:text-[#EFA736] transition"
            >
              <FaPhoneAlt className="text-[#EFA736]" />
              <span>+91 77440 70754</span>
            </a>

            {/* EMAIL */}
            <a
              href="mailto:swarajenterprises@gmail.com"
              className="flex items-center gap-3 break-all hover:text-[#EFA736] transition"
            >
              <FaEnvelope className="text-[#EFA736]" />
              <span>swarajenterprises@gmail.com</span>
            </a>

            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-[#EFA736] mt-1" />
              <span>
                {" "}
                Swaraj Enterprises Sr. No. 121/4, Near Palm Spring Society,
                Ravet, PCMC, Pune – 412101,
              </span>
            </div>

            {/* MOBILE SOCIAL */}
            {/* MOBILE SOCIAL */}
            <div className="flex items-center gap-3 pt-3">
              {/* FACEBOOK */}
              <a
                href="https://www.facebook.com/share/14oaS1dhzSA/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="
      w-10 h-10
      flex items-center justify-center
      rounded-full
      border border-white/20
      bg-white/5
      hover:bg-[#EFA736]
      hover:border-[#EFA736]
      hover:scale-110
      transition-all
      duration-300
    "
              >
                <FaFacebookF size={15} />
              </a>

              {/* INSTAGRAM */}
              <a
                href="https://www.instagram.com/swarajinteriors_pune/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="
      w-10 h-10
      flex items-center justify-center
      rounded-full
      border border-white/20
      bg-white/5
      hover:bg-[#EFA736]
      hover:border-[#EFA736]
      hover:scale-110
      transition-all
      duration-300
    "
              >
                <FaInstagram size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
