import { Link } from 'react-router-dom';
import { Twitter, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold text-white mb-4">Shopbizz</h2>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
            Founded in Indonesia in 2026, Heavenly emerges as an online shopping destination committed solely to quality.            </p>
            <p className="text-xs text-gray-500">
              @ShopBizz {currentYear}. All rights reserved.
            </p>
          </div>

          {/* About Us Column */}
          <div>
            <h3 className="text-white font-semibold mb-4">About Us</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/information" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Information
                </Link>
              </li>
              <li>
                <Link to="/store-locator" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Store Locator
                </Link>
              </li>
              <li>
                <Link to="/bulk-purchase" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Bulk Purchase
                </Link>
              </li>
              <li>
                <Link to="/alteration-service" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Alteration Service
                </Link>
              </li>
              <li>
                <Link to="/gift-delivery" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Gift Delivery Service
                </Link>
              </li>
              <li>
                <Link to="/live-station" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Live Station
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Column */}
          <div>
            <h3 className="text-white font-semibold mb-4">Help</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/faq" className="text-sm text-gray-400 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/shopping-guide" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Online Shopping Guide
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/accessibility" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Accessibility
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Account & Social Media Column */}
          <div>
            <h3 className="text-white font-semibold mb-4">Account</h3>
            <ul className="space-y-3 mb-6">
              <li>
                <Link to="/membership" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Membership
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Profile
                </Link>
              </li>
              <li>
                <Link to="/coupons" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Coupons
                </Link>
              </li>
            </ul>

            <h3 className="text-white font-semibold mb-4">Social Media</h3>
            <div className="flex items-center gap-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Youtube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-gray-500">
            @Shopz {currentYear}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="text-xs text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-gray-400 hover:text-white transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

