import {
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
  Youtube,
} from "lucide-react";
import React from "react";
import { landingPageData } from "../data/landingPageData";

const iconMap: Record<string, React.ReactNode> = {
  Facebook: <Facebook size={18} />,
  LinkedIn: <Linkedin size={18} />,
  Github: <Github size={18} />,
  Twitter: <Twitter size={18} />,
  Youtube: <Youtube size={18} />,
};

const Footer = () => {
  const { footer } = landingPageData;
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-16">
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-2xl mb-4">
              AL-BARAKA SOFT
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              We build secure, scalable & intuitive digital products that
              empower decision‑makers and delight end‑users. From diagnostic
              management to e-commerce solutions.
            </p>

            {/* Contact Form */}
            <div className="bg-gray-800 rounded-2xl p-6">
              <h4 className="text-white font-semibold mb-4">
                Send us a message
              </h4>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
                  />
                </div>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-green-500 focus:outline-none resize-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
                >
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-green-500 mt-0.5 flex-shrink-0"
                />
                <span>{footer.contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  size={18}
                  className="text-green-500 mt-0.5 flex-shrink-0"
                />
                <a
                  href={`mailto:${footer.contact.email}`}
                  className="hover:text-white transition"
                >
                  {footer.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  size={18}
                  className="text-green-500 mt-0.5 flex-shrink-0"
                />
                <a
                  href={`tel:${footer.contact.phone}`}
                  className="hover:text-white transition"
                >
                  {footer.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 mt-0.5">🌐</span>
                <a
                  href={`https://${footer.contact.website}`}
                  className="hover:text-white transition"
                >
                  {footer.contact.website}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <div className="space-y-6">
              <div>
                <h5 className="text-gray-400 font-medium mb-3 text-xs uppercase tracking-wide">
                  Company
                </h5>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#features" className="hover:text-white transition">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#testimonials"
                      className="hover:text-white transition"
                    >
                      Testimonials
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="hover:text-white transition">
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a href="#clients" className="hover:text-white transition">
                      Partners
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h5 className="text-gray-400 font-medium mb-3 text-xs uppercase tracking-wide">
                  Services
                </h5>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#services" className="hover:text-white transition">
                      Custom Software
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white transition">
                      UI/UX Design
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white transition">
                      E-Commerce
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white transition">
                      Cloud & DevOps
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h5 className="text-gray-400 font-medium mb-3 text-xs uppercase tracking-wide">
                  Follow Us
                </h5>
                <div className="flex gap-3">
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
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} AL-BARAKA SOFT — All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300 transition">
              Terms & Service
            </a>
            <a href="#" className="hover:text-gray-300 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-300 transition">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
