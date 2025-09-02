import { Facebook, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import React from "react";
import { landingPageData } from "../data/landingPageData";

const iconMap: Record<string, React.ReactNode> = {
  Facebook: <Facebook size={18} />,
  LinkedIn: <Linkedin size={18} />,
  Github: <Github size={18} />,
};

const Footer = () => {
  const { footer } = landingPageData;
  return (
    <footer
      id="contact"
      className="bg-gray-900 text-gray-300 pt-20 pb-10 mt-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              AL-BARAKA Soft
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              We build secure, scalable & intuitive digital products that
              empower decision‑makers and delight end‑users.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-green-500 mt-0.5" />
                <span>{footer.contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-green-500 mt-0.5" />
                <a
                  href={`mailto:${footer.contact.email}`}
                  className="hover:text-white"
                >
                  {footer.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-green-500 mt-0.5" />
                <a
                  href={`tel:${footer.contact.phone}`}
                  className="hover:text-white"
                >
                  {footer.contact.phone}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {footer.socials.map((s) => (
                <a
                  key={s.platform}
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 hover:bg-green-600 hover:text-white transition"
                >
                  {iconMap[s.platform] || s.platform.charAt(0)}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} AL-BARAKA Soft. All rights reserved.
          </p>
          <p>Crafted with Next.js & TailwindCSS.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
