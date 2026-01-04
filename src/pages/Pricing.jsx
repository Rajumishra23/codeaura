import React from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "$29",
    description: "Perfect for individuals starting out.",
    features: [
      "✔️ 1 Premium Template",
      "✔️ Responsive Design",
      "✔️ Basic Support",
    ],
    button: "Get Started",
    highlight: false,
  },
  {
    name: "Professional",
    price: "$79",
    description: "Best for creators & small businesses.",
    features: [
      "✔️ 5 Premium Templates",
      "✔️ AI-Powered Features",
      "✔️ Lifetime Updates",
      "✔️ Priority Support",
    ],
    button: "Buy Now",
    highlight: true, // highlighted plan
  },
  {
    name: "Enterprise",
    price: "$199",
    description: "For agencies & enterprises needing scale.",
    features: [
      "✔️ Unlimited Templates",
      "✔️ Custom Integrations",
      "✔️ Dedicated Support",
      "✔️ Team License",
    ],
    button: "Contact Us",
    highlight: false,
  },
];

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="bg-gray-900 text-white py-20 px-6 md:px-20"
    >
      {/* Heading */}
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold"
        >
          💰 Choose Your Plan
        </motion.h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Flexible pricing designed for creators, startups, and businesses.
          Pick the plan that fits your needs and start building with CodeAura.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
            className={`rounded-2xl shadow-lg p-8 flex flex-col items-start ${
              plan.highlight
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 border-2 border-indigo-400"
                : "bg-gray-800 border border-gray-700"
            }`}
          >
            {/* Plan Name */}
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <p className="text-gray-300 mb-4">{plan.description}</p>

            {/* Price */}
            <div className="text-4xl font-extrabold mb-6">{plan.price}</div>

            {/* Features */}
            <ul className="space-y-2 mb-6 text-gray-200">
              {plan.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                plan.highlight
                  ? "bg-white text-indigo-600 hover:bg-gray-200"
                  : "bg-indigo-600 text-white hover:bg-indigo-500"
              }`}
            >
              {plan.button}
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Extra Trust Section */}
      <div className="text-center mt-16 text-gray-400">
        <p>✔️ 30-day money-back guarantee • Secure checkout via Gumroad</p>
      </div>
    </section>
  );
};

export default Pricing;