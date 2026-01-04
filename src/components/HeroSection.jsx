import React from "react";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col md:flex-row items-center justify-between 
      px-4 sm:px-6 md:px-20 bg-gray-900 text-white overflow-hidden pt-28 md:pt-0"
    >
      <motion.div
        className="absolute top-5 left-5 w-32 h-32 sm:w-56 sm:h-56 bg-purple-500/20 rounded-full blur-3xl"
        animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-40 h-40 sm:w-72 sm:h-72 bg-cyan-500/40 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <div className="z-10 flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
        <motion.h1
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight"
        >
           🚀Welcome to <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">CodeAura</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-gray-300 text-base sm:text-lg max-w-md md:max-w-lg leading-relaxed"
        >
          CodeAura provides premium website templates — modern, fast, and
          AI-powered. Build your next project with ready-to-use designs.
        </motion.p>

        {/* Bullet Points */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="space-y-2 text-gray-400"
        >
          <li>✔️ Luxury-Grade Templates</li>
          <li>✔️ AI-Powered Features</li>
          <li>✔️ Ready-to-Deploy for Businesses</li>
        </motion.ul>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="flex flex-wrap justify-center md:justify-start gap-4 pt-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-semibold shadow-md"
          >
            By Templates
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 border border-indigo-500 text-indigo-400 
            hover:bg-indigo-500 hover:text-white rounded-lg font-semibold"
          >
            Partner With Us
          </motion.a>
        </motion.div>
      </div>
      <motion.div
        className="flex-1 mt-10 md:mt-0 z-10 w-full flex justify-center"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="relative w-full md:w-[500px] lg:w-[600px] xl:w-[700px]
            h-64 sm:h-72 md:h-[380px] 
            rounded-2xl overflow-hidden 
           bg-gray-900 border border-white/10 shadow-2xl">
      <div className="absolute top-0 left-0 w-full h-8 
     bg-gray-800 flex items-center px-4 gap-2 z-20">
    <span className="w-3 h-3 bg-red-500 rounded-full"></span>
    <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
    <span className="w-3 h-3 bg-green-500 rounded-full"></span>
  </div>
  <video
    src="/Videos/myweb.mp4"
    autoPlay
    loop
    muted
    playsInline
    className="w-full h-full object-cover mt-8"
  />

  {/* Glass overlay */}
  <div className="absolute inset-0 bg-gradient-to-tr 
  from-purple-500/10 via-transparent to-cyan-500/10 pointer-events-none" />
</div>

      </motion.div>
    </section>
  );
};

export default HeroSection;
