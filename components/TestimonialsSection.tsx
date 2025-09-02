"use client";
import { motion } from "framer-motion";
import { landingPageData } from "../data/landingPageData";

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            What People Think About Our Products
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {landingPageData.testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
            >
              <div className="mb-6 h-12 w-12 rounded-full bg-green-600 text-white flex items-center justify-center font-semibold text-lg">
                {t.avatar}
              </div>
              <p className="text-gray-600 leading-relaxed">“{t.feedback}”</p>
              <div className="mt-5">
                <p className="font-semibold text-gray-900">{t.name}</p>
                <p className="text-xs uppercase tracking-wide text-gray-500 mt-1">
                  {t.designation}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default TestimonialsSection;
