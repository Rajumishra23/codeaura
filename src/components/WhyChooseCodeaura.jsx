import { motion } from "framer-motion";
import {
  Rocket,
  Palette,
  Smartphone,
  Code,
  Briefcase,
  Sparkles,
} from "lucide-react";

const WhyChooseCodeAura = () => {
  const features = [
    {
      icon: Rocket,
      title: "Lightning-Fast Performance",
      desc: "Optimized layouts and clean code ensure blazing-fast load times and smooth experiences.",
    },
    {
      icon: Palette,
      title: "Premium-Grade Design",
      desc: "Luxury UI, modern aesthetics, and pixel-perfect spacing crafted to impress instantly.",
    },
    {
      icon: Smartphone,
      title: "Fully Responsive",
      desc: "Flawless responsiveness across mobile, tablet, and desktop without extra effort.",
    },
    {
      icon: Code,
      title: "Clean & Scalable Code",
      desc: "Developer-friendly, well-structured code that’s easy to customize and maintain.",
    },
    {
      icon: Briefcase,
      title: "Built for Businesses",
      desc: "Designed with real startups and business needs — not just visual demos.",
    },
    {
      icon: Sparkles,
      title: "AI-Assisted Workflow",
      desc: "Smart use of AI to speed up development while maintaining full quality control.",
    },
  ];

  return (
    <section className="relative py-24 px-4 md:px-20 bg-gray-900 text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-24 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold"
        >
          Why Choose <span className="text-indigo-400">CodeAura?</span>
        </motion.h2>

        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
          Premium, production-ready website templates designed for speed,
          scalability, and modern businesses.
        </p>

        {/* Feature Cards */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-gray-800/60 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 text-left
                hover:border-indigo-500/50 hover:shadow-indigo-500/20 hover:shadow-2xl transition-all"
              >
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 mb-4
                group-hover:bg-indigo-500/20 transition">
                  <Icon size={26} />
                </div>

                <h3 className="text-xl font-semibold mb-2 group-hover:text-indigo-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseCodeAura;
