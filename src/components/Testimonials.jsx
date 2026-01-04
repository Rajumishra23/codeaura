import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Amit Sharma",
    role: "Freelance Web Developer",
    feedback:
      "CodeAura templates are simply stunning! I built my client’s website in hours with modern design and fast performance.",
    image: "/client1.png",
  },
  {
    id: 2,
    name: "Priya Singh",
    role: "Startup Founder",
    feedback:
      "The templates saved me time and money. Super responsive and beautifully crafted — perfect for my business launch!",
    image: "/girl.png",
  },
  {
    id: 3,
    name: "Rahul Verma",
    role: "UI/UX Designer",
    feedback:
      "Loved the clean structure and Tailwind integration. Great for both developers and non-coders. Highly recommended!",
    image: "/client3.png",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative bg-gray-900 py-28 px-6 text-white overflow-hidden"
    >
      {/* Glow Background */}
      <div className="absolute -top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>

      {/* Heading */}
      <div className="max-w-7xl mx-auto text-center mb-20 relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          Loved by <span className="text-indigo-400">Creators</span>
        </h2>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
          Developers, founders, and designers trust CodeAura for premium-grade templates.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto relative z-10">
        {testimonials.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="relative group rounded-3xl p-[1px] bg-gradient-to-br from-indigo-500/60 to-purple-500/60"
          >
            {/* Card */}
            <div className="h-full bg-gray-900/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
              <div className="flex flex-col items-center text-center">
                {/* Avatar */}
                <div className="relative mb-5">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-indigo-500/60 shadow-lg"
                  />
                </div>

                <h3 className="text-xl font-semibold">{review.name}</h3>
                <p className="text-indigo-400 text-sm mb-4">{review.role}</p>

                <p className="text-gray-300 italic leading-relaxed mb-6">
                  “{review.feedback}”
                </p>

                {/* Stars */}
                <div className="flex space-x-1 text-yellow-400 text-lg">
                  ★★★★★
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
