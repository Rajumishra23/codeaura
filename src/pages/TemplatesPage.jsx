import React, { useState } from "react";
import { motion } from "framer-motion";

const templatesData = [
  {
    title: "Agency Landing Page",
    category: "Landing",
    image: "/1.jpg",
  },
  {
    title: "Personal Portfolio",
    category: "Portfolio",
    image: "/2.jpg",
  },
  {
    title: "SaaS Dashboard",
    category: "Dashboard",
    image: "/3.jpg",
  },
  {
    title: "Restaurant Website",
    category: "Landing",
    image: "/4.jpg",
  },
];

const categories = ["All", "Landing", "Portfolio", "Dashboard"];

const Templates = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTemplates =
    activeCategory === "All"
      ? templatesData
      : templatesData.filter((item) => item.category === activeCategory);

  return (
    <section id="templates" className="pt-32 pb-20 bg-black text-white">
      
      {/* Top Heading */}
      <div className="text-center mb-12">
        <p className="text-indigo-400 uppercase tracking-widest text-sm">
          Explore Templates
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-2">
          Ready-to-Use Designs
        </h1>
        <p className="text-gray-400 mt-3 max-w-xl mx-auto">
          Choose from professionally built templates that are modern, fast, and fully responsive.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full border text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-indigo-600 border-indigo-500 text-white"
                : "border-gray-600 text-gray-300 hover:border-indigo-400 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
        {filteredTemplates.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="group relative bg-gray-900 border border-gray-700 rounded-xl overflow-hidden shadow-lg hover:shadow-indigo-600/40 transition-all"
          >
            {/* Card Image */}
            <div className="overflow-hidden">
              <motion.img
                whileHover={{ scale: 1.08 }}
                src={item.image}
                alt={item.title}
                className="w-full h-56 object-cover rounded-t-xl transition-all duration-700"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-xl font-bold">{item.title}</h2>
              <p className="text-indigo-400 text-sm mt-1">{item.category}</p>

              <button className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-all shadow-lg shadow-indigo-700/30">
                Live Preview
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Templates;
