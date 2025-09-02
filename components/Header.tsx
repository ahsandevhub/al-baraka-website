"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { landingPageData } from "../data/landingPageData";

const links = [
  { href: "#services", label: "Products" },
  { href: "#features", label: "About" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-green-600 text-white text-center py-2 px-4 text-sm">
        <p>{landingPageData.topBar.text}</p>
      </div>

      <motion.header
        className="sticky top-0 backdrop-blur bg-white/95 border-b border-gray-200 z-50"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a
              href="#top"
              className="text-xl font-bold tracking-tight text-green-600"
            >
              AL-BARAKA <span className="text-gray-900">SOFT</span>
            </a>
            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-gray-600 hover:text-green-600 transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                className="ml-4 inline-flex items-center rounded-full bg-green-600 text-white px-4 py-2 text-sm font-semibold hover:bg-green-700 transition"
              >
                Request Demo
              </a>
            </nav>
            <div className="md:hidden">
              <button
                onClick={() => setOpen((o) => !o)}
                aria-label="Toggle navigation"
                className="p-2 rounded-md text-gray-600 hover:text-green-600 hover:bg-gray-100"
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-gray-200 bg-white"
            >
              <div className="px-4 py-4 flex flex-col space-y-4 text-sm">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-gray-700 hover:text-green-600"
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center rounded-full bg-green-600 text-white px-4 py-2 text-sm font-semibold hover:bg-green-700 transition"
                >
                  Request Demo
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Header;
