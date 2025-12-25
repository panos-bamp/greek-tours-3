import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-300 hover:text-white transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link href="/why-choose-us" className="text-gray-300 hover:text-white transition-colors">
                  Why Choose Us?
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-300 hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="text-gray-300 hover:text-white transition-colors">
                  Destinations
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/services/airport" className="text-gray-300 hover:text-white transition-colors">
                  Airport Taxi Services
                </Link>
              </li>
              <li>
                <Link href="/services/chauffeur" className="text-gray-300 hover:text-white transition-colors">
                  Chauffeur Services
                </Link>
              </li>
              <li>
                <Link href="/services/holiday" className="text-gray-300 hover:text-white transition-colors">
                  Holiday Transfers
                </Link>
              </li>
              <li>
                <Link href="/services/intercity" className="text-gray-300 hover:text-white transition-colors">
                  Intercity Taxi Service
                </Link>
              </li>
              <li>
                <Link href="/services/hotel" className="text-gray-300 hover:text-white transition-colors">
                  Hotel Transfers
                </Link>
              </li>
              <li>
                <Link href="/services/executive" className="text-gray-300 hover:text-white transition-colors">
                  Executive Transfers
                </Link>
              </li>
            </ul>
          </div>

          {/* Partnerships */}
          <div>
            <h4 className="font-bold text-lg mb-4">Partnerships</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/business" className="text-gray-300 hover:text-white transition-colors">
                  Business Solution
                </Link>
              </li>
              <li>
                <Link href="/travel-agencies" className="text-gray-300 hover:text-white transition-colors">
                  Travel Agencies
                </Link>
              </li>
              <li>
                <Link href="/affiliates" className="text-gray-300 hover:text-white transition-colors">
                  Affiliate & Webmasters
                </Link>
              </li>
              <li>
                <Link href="/become-driver" className="text-gray-300 hover:text-white transition-colors">
                  Drive with Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-300 hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-gray-300 hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-bold text-lg mb-4">Help</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/help-center" className="text-gray-300 hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-gray-300 hover:text-white transition-colors">
                  Get support
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-300 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-600 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm text-center md:text-left">
              © 2025 Greek Transfer Services. All rights reserved
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-gray-400 text-sm">Payment Methods:</div>
              <div className="flex space-x-3">
                <div className="bg-white rounded px-3 py-1 text-xs font-semibold text-gray-700">
                  VISA
                </div>
                <div className="bg-white rounded px-3 py-1 text-xs font-semibold text-gray-700">
                  MC
                </div>
                <div className="bg-white rounded px-3 py-1 text-xs font-semibold text-gray-700">
                  PayPal
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
