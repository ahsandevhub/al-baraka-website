"use client";
import { motion, Variants } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import { landingPageData } from "../data/landingPageData";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const HeroSection = () => {
  const hero = landingPageData.hero;
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-gray-50 pt-20 pb-32"
    >
      <div className="absolute inset-0 pointer-events-none [background:radial-gradient(circle_at_30%_20%,rgba(15,169,88,0.15),transparent_60%)]" />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center"
      >
        <div className="text-center lg:text-left">
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight"
          >
            {hero.headline}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0"
          >
            {hero.subHeadline}
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-sm font-medium text-green-700 bg-green-50 rounded-full px-4 py-2 inline-block"
          >
            {hero.trustLine}
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            {hero.ctas.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className={
                  c.style === "primary"
                    ? "inline-flex items-center gap-2 rounded-full bg-green-600 text-white px-8 py-4 text-base font-semibold shadow-lg hover:bg-green-700 hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                    : "inline-flex items-center gap-2 rounded-full border-2 border-green-600 text-green-700 px-8 py-4 text-base font-semibold hover:bg-green-50 transition-all"
                }
              >
                {c.style === "primary" && (
                  <Play size={18} fill="currentColor" />
                )}
                {c.label}
                {c.style === "ghost" && <ArrowRight size={18} />}
              </a>
            ))}
          </motion.div>
        </div>
        <motion.div
          variants={fadeUp}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-md">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-green-200 to-green-100 blur-2xl opacity-60" />
            <div className="relative rounded-3xl border border-green-100 bg-white/70 backdrop-blur p-6 shadow-xl">
              <Image
                src={hero.illustration}
                alt="Diagnostic platform illustration"
                width={540}
                height={420}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
