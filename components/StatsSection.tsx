"use client";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { landingPageData } from "../data/landingPageData";

const AnimatedNumber = ({
  value,
  suffix = "+",
}: {
  value: number;
  suffix?: string;
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start: number | null = null;
      const duration = 1200;
      const step = (ts: number) => {
        if (!start) start = ts;
        const progress = Math.min(1, (ts - start) / duration);
        setDisplay(Math.floor(progress * value));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {display === value ? suffix : ""}
    </span>
  );
};

const StatsSection = () => {
  return (
    <section id="stats" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            We are at a Glance
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {landingPageData.stats.map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="text-center p-4 rounded-xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="text-3xl font-extrabold text-green-600">
                <AnimatedNumber value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-xs font-medium tracking-wide text-gray-600 uppercase">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default StatsSection;
