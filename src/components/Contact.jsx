import React from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="bg-gradient-to-r from-purple-50 to-indigo-50 py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4"
        >
          Let’s <span className="text-purple-600">Connect</span>
        </motion.h2>

        <p className="text-gray-600 text-lg mb-10">
          Have a project in mind or want to collaborate? We’d love to hear from you.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-6">
          <a
            href="mailto:hello@codeaura.com"
            className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-all duration-300"
          >
            <Mail size={20} /> Email Us
          </a>

          <a
            href="/contact"
            className="flex items-center gap-2 border-2 border-purple-500 text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-purple-100 transition-all duration-300"
          >
            <MessageSquare size={20} /> Go to Contact Page
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
