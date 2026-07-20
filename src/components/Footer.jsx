import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800 transition-all duration-300">
      <div className="px-6 md:px-16 lg:px-24 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand Section */}
          <div className="flex flex-col items-start gap-6 col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <img src={assets.logo} alt="logo" className="h-9 dark:invert" />
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-xs font-light">
              Experience unparalleled luxury and comfort at our handpicked destinations. Your perfect gateway awaits with QuickStay.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2.5 rounded-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 hover:bg-primary hover:text-white transition-all">
                <img src={assets.facebookIcon} alt="facebook" className="h-4 dark:invert group-hover:invert-0" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 hover:bg-primary hover:text-white transition-all">
                <img src={assets.twitterIcon} alt="twitter" className="h-4 dark:invert group-hover:invert-0" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 hover:bg-primary hover:text-white transition-all">
                <img src={assets.instagramIcon} alt="instagram" className="h-4 dark:invert group-hover:invert-0" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 hover:bg-primary hover:text-white transition-all">
                <img src={assets.linkendinIcon} alt="linkedin" className="h-4 dark:invert group-hover:invert-0" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white font-playfair">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium">Home</Link></li>
              <li><Link to="/rooms" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium">All Rooms</Link></li>
              <li><Link to="/destinations" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium">Destinations</Link></li>
              <li><Link to="/exclusive-offers" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium">Exclusive Offers</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-6">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white font-playfair">Company</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/about" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors text-sm font-medium">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white font-playfair">Contact</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <img src={assets.locationIcon} alt="location" className="h-4 mt-0.5 dark:invert opacity-60" />
                <span className="text-gray-500 dark:text-gray-400 text-sm font-light leading-relaxed">
                  123 Luxury Avenue, Suite 456<br />New York, NY 10001, USA
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gray-500 dark:text-gray-400 text-sm font-light">Email: support@quickstay.com</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gray-500 dark:text-gray-400 text-sm font-light">Phone: +1 (234) 567-8900</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-100 dark:border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-400 dark:text-gray-500 text-xs font-medium uppercase tracking-widest">
            © 2026 QuickStay. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <img src={assets.logo} alt="brand" className="h-4 opacity-20 dark:invert grayscale" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
