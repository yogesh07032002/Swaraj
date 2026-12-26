import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Services from "./pages/Services";
import OfficeFurniture from "./pages/OfficeFurniture";
import Residential from "./pages/Residential";
import CommercialInterior from "./pages/CommercialInterior";
import FurnitureDesign from "./pages/FurnitureDesign";
import ModernMachinery from "./pages/ModernMachinery";
import InstallationServices from "./pages/InstallationServices";
import TurnKey from "./pages/TurnKey";
import B2B from "./pages/B2B";
import B2C from "./pages/B2C";
import ProductDetailPage from "./components/Products/ProductDetailPage";
import { ALL_PRODUCTS } from "./data/products";


function AppRoutes() {
  const location = useLocation();
  const isProductRoute = location.pathname.startsWith("/products/");

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes
        location={location}
        key={isProductRoute ? location.pathname : "site"}
      >
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/office-furniture" element={<OfficeFurniture />} />
        <Route path="/residential-furniture" element={<Residential />} />
        <Route path="/commercial-furniture" element={<CommercialInterior />} />
        <Route path="/design-planning" element={<FurnitureDesign />} />
        <Route path="/manufacturing" element={<ModernMachinery />} />
        <Route path="/installation" element={<InstallationServices />} />
        <Route path="/turnkey-solutions" element={<TurnKey />} />
        <Route path="/b2b-solutions" element={<B2B />} />
        <Route path="/b2c-solutions" element={<B2C />} />
        {ALL_PRODUCTS.map((product) => (
          <Route
            key={product.slug}
            path={product.path}
            element={<ProductDetailPage product={product} />}
          />
        ))}
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Navbar />

      {/* PAGE CONTENT */}
      <main className="">
        <AppRoutes />
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
