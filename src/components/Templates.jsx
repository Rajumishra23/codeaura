import React, { useState } from "react";
import { motion } from "framer-motion";

const templates = [
  {
    id: 1,
    title: "Restaurant & Bar Website template",
    description: "High-converting template for restaurants & cafés.",
    image: "/resturent.webp",
  },
  {
    id: 2,
    title: "Matrimonial Website template",
    description: "Elegant & modern design for matchmaking platforms.",
    image: "/metrimonial.webp",
  },
  {
    id: 3,
    title: "Art & Portfolio Website template",
    description: "Minimal, creative layout for artists & designers.",
    image: "/art.webp",
  },
  {
    id: 4,
    title: "Real-Estate Website template",
    description: "Premium UI for property listings & agencies.",
    image: "/realestae.webp",
  },
];

const Templates = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="relative py-32 px-6 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold"
        >
            
          <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            {" "}CodeAura Templates
          </span>
        </motion.h2>
        <p className="text-gray-400 mt-5 text-lg max-w-2xl mx-auto">
          Hand-crafted, responsive templates designed for performance and premium feel.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="group relative rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-indigo-500/30 transition-all"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={template.image}
                alt={template.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Content */}
            <div className="p-7">
              <h3 className="text-xl font-semibold mb-2">
                {template.title}
              </h3>
              <p className="text-gray-400 text-sm mb-6">
                {template.description}
              </p>

              <button
                onClick={() => setSelectedImage(template.image)}
                className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full
                bg-gradient-to-r from-indigo-500 to-purple-500 hover:scale-105 transition-transform shadow-lg"
              >
                Live Preview →
              </button>
            </div>

            {/* Glow */}
            <div className="absolute inset-0 rounded-3xl bg-indigo-500/10 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity pointer-events-none" />
          </motion.div>
        ))}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={selectedImage}
            alt="Template Preview"
            className="max-w-6xl w-full rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
};

export default Templates;
