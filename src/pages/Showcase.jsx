import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const showcaseItems = [
  {
    title: "Agency Landing Page",
    desc: "Clean, modern, high-converting landing page for agencies.",
    image: "/1.jpg",
    tags: ["React", "Tailwind", "Framer Motion"],
    link: "#",
  },
  {
    title: "Portfolio Template",
    desc: "Perfect for developers. Smooth animations & sections.",
    image: "/2.jpg",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "#",
  },
  {
    title: "E-Commerce Homepage",
    desc: "Product grid, category UI, filters and modern hero.",
    image: "/dempsy.webp",
    tags: ["React", "Tailwind"],
    link: "#",
  },
  {
    title: "Blog & Articles Template",
    desc: "Beautiful reading experience with sidebar, tags & hero cards.",
    image: "/4.jpg",
    tags: ["React", "Tailwind"],
    link: "#",
  },
   {
    title: "SaaS Dashboard UI",
    desc: "Modern analytics dashboard with charts, cards, sidebar & dark mode UI.",
    image: "/5.jpg",
    tags: ["React", "Tailwind", "Chart.js"],
    link: "#",
  },
  {
    title: "Restaurant Landing Page",
    desc: "A clean food ordering landing page with hero image, menu grid & CTA.",
    image: "/resturent.webp",
    tags: ["HTML", "CSS", "Responsive"],
    link: "#",
  },
];

const Showcase = () => {
  return (
    <section className="pt-28 pb-20 bg-black min-h-screen">
      
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-wide">
          CodeAura Template Showcase
        </h2>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
          Explore beautifully crafted templates designed using modern UI
          principles. Perfect for SaaS, portfolio, business, blogs and more.
        </p>
      </div>

      {/* Showcase Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
        
        {showcaseItems.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-4 transition-all hover:border-indigo-500/40 hover:shadow-indigo-600/30 cursor-pointer"
          >
            {/* Image */}
            <div className="w-full h-52 rounded-xl overflow-hidden mb-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-white">{item.title}</h3>

            {/* Description */}
            <p className="text-gray-400 text-sm mt-2">{item.desc}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {item.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-white/10 text-gray-300 text-xs rounded-full border border-white/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex justify-between items-center mt-6">
              <button className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                Live Preview <ArrowRight size={16} />
              </button>

              <button className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm">
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Showcase;
