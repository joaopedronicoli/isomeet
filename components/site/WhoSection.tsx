"use client";

import { motion } from "framer-motion";

interface WhoSectionProps {
  title: string;
  subtitle: string;
  categories: { id: string; name: string }[];
}

export default function WhoSection({
  title,
  subtitle,
  categories,
}: WhoSectionProps) {
  return (
    <section id="who" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">{subtitle}</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="bg-white border border-gray-200 rounded-full px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-black hover:text-white hover:border-black transition-all cursor-default"
            >
              {cat.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
