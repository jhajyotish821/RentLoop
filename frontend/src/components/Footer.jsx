import { Link } from "react-router-dom";

import { Repeat2, Mail, MapPin, ArrowRight } from "lucide-react";

import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#173D32] text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <div className="bg-[#C6A66B] p-2.5 rounded-xl">
                <Repeat2 size={23} color="#173D32" />
              </div>

              <span className="text-2xl font-bold">RentLoop</span>
            </Link>

            <p className="text-gray-300 text-sm leading-7 mt-5 max-w-xs">
              Don't Buy. Just Rent. Discover a smarter way to access the things
              you need and earn from the things you own.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-5 mt-6">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-gray-300 hover:text-[#E4405F] transition-colors"
              >
                <FaInstagram size={22} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-gray-300 hover:text-[#1877F2] transition-colors"
              >
                <FaFacebookF size={22} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-gray-300 hover:text-[#0A66C2] transition-colors"
              >
                <FaLinkedinIn size={22} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-bold text-lg mb-5">Explore</h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <Link to="/explore" className="hover:text-[#C6A66B] transition">
                  All Rentals
                </Link>
              </li>

              <li>
                <Link
                  to="/categories"
                  className="hover:text-[#C6A66B] transition"
                >
                  Categories
                </Link>
              </li>

              <li>
                <Link to="/explore" className="hover:text-[#C6A66B] transition">
                  Popular Items
                </Link>
              </li>

              <li>
                <Link to="/login" className="hover:text-[#C6A66B] transition">
                  List an Item
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-5">Company</h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <Link to="/about" className="hover:text-[#C6A66B] transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-[#C6A66B] transition">
                  Contact Us
                </Link>
              </li>

              <li>
                <Link to="/login" className="hover:text-[#C6A66B] transition">
                  Login
                </Link>
              </li>

              <li>
                <Link to="/signup" className="hover:text-[#C6A66B] transition">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-5">Get in Touch</h3>

            <div className="flex items-start gap-3 text-sm text-gray-300 mb-4">
              <Mail size={19} className="shrink-0 text-[#C6A66B]" />
              <span>support@rentloop.com</span>
            </div>

            <div className="flex items-start gap-3 text-sm text-gray-300">
              <MapPin size={19} className="shrink-0 text-[#C6A66B]" />
              <span>Kolkata, West Bengal, India</span>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-[#C6A66B] font-semibold text-sm mt-6 hover:gap-3 transition-all"
            >
              Contact our team
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/15 mt-14 pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} RentLoop. All rights reserved.</p>

          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white transition">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-white transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
