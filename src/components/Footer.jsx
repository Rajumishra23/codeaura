import React from "react";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative bg-gray-950 text-gray-300 pt-20 pb-10 px-6 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/20 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-extrabold text-white mb-4 tracking-wide">
            CodeAura
          </h3>
          <p className="text-gray-400 leading-relaxed max-w-sm">
            Premium, modern & AI-powered website templates crafted to help
            startups and businesses stand out online.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h4 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {["Home", "About", "Templates", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="relative inline-block text-gray-400 hover:text-purple-400 transition"
                >
                  {item}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-300 hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h4 className="text-lg font-semibold text-white mb-4">
            Follow Us
          </h4>
          <div className="flex justify-center md:justify-start gap-4">
            {[Facebook, Instagram, Linkedin, Twitter].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full 
                bg-gray-800 hover:bg-gradient-to-br hover:from-purple-500 hover:to-indigo-500
                text-gray-300 hover:text-white transition-all duration-300 shadow-md hover:shadow-purple-500/40"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Line */}
      <div className="relative border-t border-gray-800 mt-16 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="text-purple-400 font-medium">CodeAura</span>.  
        All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
