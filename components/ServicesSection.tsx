"use client";
import { motion, Variants } from "framer-motion";
import * as Icons from "lucide-react";
import { ComponentType } from "react";
import { landingPageData } from "../data/landingPageData";

type LucideIcon = ComponentType<{ size?: number; className?: string }>;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const transitionBase = (i: number) => ({
  delay: i * 0.08,
  duration: 0.5,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
});

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900">
            Our Solutions
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Short, scannable solutions—each with an icon, title, and one-liner
            that delivers real business value.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {landingPageData.services.map((s, i) => {
            const iconSet = Icons as unknown as Record<string, LucideIcon>;
            const Fallback = iconSet["Circle"] || (() => null);
            const Icon = iconSet[s.icon] || Fallback;
            return (
              <motion.div
                key={s.title}
                initial="hidden"
                whileInView="show"
                variants={cardVariants}
                viewport={{ once: true, amount: 0.4 }}
                transition={transitionBase(i)}
                className="group relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg hover:border-green-200 transition-all duration-300 will-change-transform"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="relative">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-green-100 text-green-700 mb-4 group-hover:bg-green-200 transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
