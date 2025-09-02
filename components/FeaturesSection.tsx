"use client";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import Image from "next/image";
import { ComponentType } from "react";
import { landingPageData } from "../data/landingPageData";

type LucideIcon = ComponentType<{ size?: number; className?: string }>;

const FeaturesSection = () => {
  const { features } = landingPageData;
  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900">
            {features.title}
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            {features.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="absolute -inset-6 bg-gradient-to-tr from-green-200/40 via-green-100/20 to-transparent rounded-3xl blur-xl" />
            <div className="relative rounded-3xl overflow-hidden border border-green-100 shadow-lg bg-white/70 backdrop-blur">
              <Image
                src={features.image}
                alt="Feature illustration"
                width={640}
                height={480}
                className="w-full h-auto"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              {features.list.map((item, i) => {
                const iconSet = Icons as unknown as Record<string, LucideIcon>;
                const Icon = iconSet[item.icon] || iconSet["Circle"];
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-green-100 text-green-700 mb-4">
                      <Icon size={24} />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
