"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { landingPageData } from "../data/landingPageData";

const CtaBanner = () => {
  const { ctaBanner } = landingPageData;
  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 to-green-500 p-10 md:p-14 shadow-xl text-white"
        >
          <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_80%_20%,#ffffff55,transparent_60%)]" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight">
              {ctaBanner.title}
            </h2>
            <p className="mt-4 text-green-50/90 max-w-xl">{ctaBanner.text}</p>
            <a
              href={ctaBanner.button.href}
              className="inline-flex items-center gap-2 rounded-full bg-white text-green-700 font-semibold text-sm px-6 py-3 mt-8 hover:bg-green-50 transition shadow"
            >
              {ctaBanner.button.label} <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default CtaBanner;
