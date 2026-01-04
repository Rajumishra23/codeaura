import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="pt-32 pb-20 bg-black text-white"
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-indigo-400 uppercase tracking-widest text-sm">
          Get In Touch
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-2">
          Contact Us
        </h1>
        <p className="text-gray-400 mt-3 max-w-xl mx-auto">
          Have questions or need support? We’re here to help you anytime.
        </p>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 px-6">

        {/* Left Contact Info */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gray-900 border border-gray-700 rounded-2xl p-8 shadow-lg shadow-indigo-700/20"
        >
          <h2 className="text-2xl font-bold mb-6">Our Contact Info</h2>

          <div className="space-y-6 text-gray-300">

            <div className="flex items-center gap-4">
              <Mail className="w-6 h-6 text-indigo-500" />
              <div>
                <p className="text-sm">Email</p>
                <p className="font-medium text-white">support@codeaura.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="w-6 h-6 text-indigo-500" />
              <div>
                <p className="text-sm">Phone</p>
                <p className="font-medium text-white">+91 7827264825</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="w-6 h-6 text-indigo-500" />
              <div>
                <p className="text-sm">Location</p>
                <p className="font-medium text-white">Delhi, India</p>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Right Contact Form */}
        <motion.form
          whileHover={{ scale: 1.02 }}
          className="bg-gray-900 border border-gray-700 rounded-2xl p-8 shadow-lg shadow-indigo-700/20"
        >
          <h2 className="text-2xl font-bold mb-6">Send a Message</h2>

          <div className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:border-indigo-500 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:border-indigo-500 outline-none"
            />

            <textarea
              placeholder="Message"
              rows="4"
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:border-indigo-500 outline-none"
            ></textarea>

            <button className="w-full py-3 bg-indigo-600 rounded-lg font-semibold hover:bg-indigo-500 transition shadow-md shadow-indigo-600/30">
              Send Message
            </button>
          </div>
        </motion.form>

      </div>
    </section>
  );
};

export default Contact;
