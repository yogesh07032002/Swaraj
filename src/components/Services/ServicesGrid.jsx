import { motion } from "framer-motion";
import {
  Sofa,
  Building2,
  PencilRuler,
  Hammer,
  Wrench,
  PackageCheck,
  BriefcaseBusiness,
  Home,
  Store,
  Ruler,
  Cog,
  ClipboardCheck,
  Layers3,
  Handshake,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: <BriefcaseBusiness size={40} strokeWidth={1.5} />,
    title: "Office Furniture Manufacturing",
    desc: "Smart and durable office furniture designed to create productive, comfortable, and professional workspaces.",
    link: "/office-furniture",
  },
  {
    icon: <Home size={40} strokeWidth={1.5} />,
    title: "Residential Furniture",
    desc: "Elegant and functional furniture solutions crafted to complement your home's style, comfort, and everyday needs.",
    link: "/residential-furniture",
  },
  {
    icon: <Store size={40} strokeWidth={1.5} />,
    title: "Commercial Interior Furniture",
    desc: "Customized furniture solutions for commercial spaces that balance aesthetics, functionality, durability, and brand identity.",
    link: "/commercial-furniture",
  },
  {
    icon: <Ruler size={40} strokeWidth={1.5} />,
    title: "Furniture Design & Space Planning",
    desc: "Thoughtful furniture layouts and space planning that maximize usability while creating visually balanced interiors.",
    link: "/design-planning",
  },
  {
    icon: <Cog size={40} strokeWidth={1.5} />,
    title: "Furniture Manufacturing & Modern Machinery",
    desc: "Advanced manufacturing processes and modern machinery ensure precision, quality, consistency, and superior finishing.",
    link: "/manufacturing",
  },
  {
    icon: <ClipboardCheck size={40} strokeWidth={1.5} />,
    title: "Installation Services",
    desc: "Professional installation handled with precision to ensure every furniture piece is fitted, aligned, and finished perfectly.",
    link: "/installation",
  },
  {
    icon: <Layers3 size={40} strokeWidth={1.5} />,
    title: "Turnkey Furniture Solutions",
    desc: "Complete furniture solutions from planning and manufacturing to delivery and installation, all managed under one roof.",
    link: "/turnkey-solutions",
  },
  {
    icon: <Handshake size={40} strokeWidth={1.5} />,
    title: "B2B Furniture Solutions",
    desc: "Reliable furniture solutions for businesses, offices, institutions, and commercial projects with scalable requirements.",
    link: "/b2b-solutions",
  },
  {
    icon: <ShoppingBag size={40} strokeWidth={1.5} />,
    title: "B2C Furniture Solutions",
    desc: "Personalized furniture solutions for individual customers with a focus on quality, design, comfort, and value.",
    link: "/b2c-solutions",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
};

export default function ServicesGrid() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#9c7646] uppercase font-semibold tracking-[4px] text-sm sm:text-base">
            Our Services
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#222] leading-tight">
            Complete Furniture Solutions
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-gray-600 leading-7 sm:leading-8 text-sm sm:text-base lg:text-lg">
            From furniture design and manufacturing to installation and
            turnkey solutions, we create spaces with quality craftsmanship,
            modern technology, and thoughtful design.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((itemData, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{
                y: -12,
              }}
              className="group bg-white border border-gray-200 rounded-xl p-6 sm:p-8 lg:p-10 hover:shadow-2xl transition-all duration-500"
            >
              {/* Icon */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto flex items-center justify-center border border-gray-200 rounded-full text-[#9c7646] group-hover:bg-[#9c7646] group-hover:text-white transition-all duration-500">
                {itemData.icon}
              </div>

              {/* Title */}
              <h3 className="mt-8 text-2xl sm:text-3xl font-bold text-[#222] text-center">
                {itemData.title}
              </h3>

              {/* Description */}
              <p className="mt-5 text-gray-600 leading-7 sm:leading-8 text-center text-sm sm:text-base">
                {itemData.desc}
              </p>

              {/* View More */}
              <div className="mt-7 text-center">
                <Link
                  to={itemData.link}
                  className="inline-flex items-center gap-2 text-[#9c7646] font-semibold text-sm uppercase tracking-wider hover:gap-3 transition-all duration-300"
                >
                  Explore Service
                  <span className="text-lg">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}