import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Templates", path: "/templates" },
    { name: "Showcase", path: "/showcase" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-gray-900/95 backdrop-blur-md border-b border-indigo-500/40 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-4">

       <motion.h1
  whileHover={{ scale: 1.06 }}
  className="
    text-2xl md:text-3xl font-extrabold tracking-wide cursor-pointer
    bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400
    bg-clip-text text-transparent
    drop-shadow-[0_0_20px_rgba(99,102,241,0.35)]
  "
>
  CodeAura
</motion.h1>


        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className="text-gray-400 hover:text-indigo-400 font-medium border-b-2 border-transparent hover:border-indigo-400 transition-all"
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <NavLink
  to="/login"
  className="hidden md:block px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition-all shadow-md hover:shadow-indigo-500/40"
>
  Login
</NavLink>


        {/* Mobile Menu */}
        <div className="md:hidden">
          {open ? (
            <X onClick={() => setOpen(false)} className="w-7 h-7 text-gray-300 cursor-pointer" />
          ) : (
            <Menu onClick={() => setOpen(true)} className="w-7 h-7 text-gray-300 cursor-pointer" />
          )}
        </div>
      </div>

      {/* Mobile Nav */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-gray-700"
        >
          <div className="flex flex-col items-center space-y-6 py-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className="text-gray-300 hover:text-indigo-400 text-lg font-medium"
                onClick={() => setOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
           <NavLink
  to="/login"
  className="hidden md:block px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition-all shadow-md hover:shadow-indigo-500/40"
>
  Login
</NavLink>

          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
