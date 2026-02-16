"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, UserCheck, MessageCircle, Star,
  UserPlus, Search, Users, DollarSign, Zap,
} from "lucide-react";

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

interface FeaturesSectionProps {
  title: string;
  subtitle: string;
  hirerFeatures: Feature[];
  talentFeatures: Feature[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, any> = {
  FileText, UserCheck, MessageCircle, Star,
  UserPlus, Search, Users, DollarSign, Zap,
};

export default function FeaturesSection({
  title,
  subtitle,
  hirerFeatures,
  talentFeatures,
}: FeaturesSectionProps) {
  const [activeTab, setActiveTab] = useState<"hirer" | "talent">("hirer");
  const features = activeTab === "hirer" ? hirerFeatures : talentFeatures;

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">{subtitle}</p>
        </motion.div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setActiveTab("hirer")}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === "hirer"
                  ? "bg-black text-white shadow-sm"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              For Hirers
            </button>
            <button
              onClick={() => setActiveTab("talent")}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === "talent"
                  ? "bg-black text-white shadow-sm"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              For Talent
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, i) => {
              const Icon = iconMap[feature.icon] || Zap;
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-gray-50 rounded-2xl p-6 text-center"
                >
                  <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-white" size={24} />
                  </div>
                  <div className="text-xs font-semibold text-gray-400 mb-2">
                    STEP {i + 1}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
