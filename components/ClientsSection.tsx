"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { landingPageData } from "../data/landingPageData";

const ClientsSection = () => {
  return (
    <section id="clients" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900">Our Clients</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 items-center">
          {landingPageData.clients.map((c) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center p-4 rounded-xl bg-white border border-gray-200 shadow-sm h-24"
            >
              <Image
                src={c.logo}
                alt={c.name}
                width={120}
                height={60}
                className="object-contain max-h-12"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ClientsSection;
