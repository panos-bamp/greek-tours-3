"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, User } from "lucide-react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [destinationsOpen, setDestinationsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="text-2xl md:text-3xl font-bold">
              <span className="text-primary">Greek</span>
              <span className="text-secondary"> Transfer</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div 
              className="relative group"
              onMouseEnter={() => setDestinationsOpen(true)}
              onMouseLeave={() => setDestinationsOpen(false)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-primary font-medium transition-colors">
                <span>Destinations</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              
              {destinationsOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white shadow-xl rounded-lg py-2 border border-gray-100">
                  <Link href="/destinations/athens" className="block px-4 py-3 hover:bg-gray-50 text-gray-700">
                    Athens Airport
                  </Link>
                  <Link href="/destinations/santorini" className="block px-4 py-3 hover:bg-gray-50 text-gray-700">
                    Santorini Airport
                  </Link>
                  <Link href="/destinations/mykonos" className="block px-4 py-3 hover:bg-gray-50 text-gray-700">
                    Mykonos Airport
                  </Link>
                  <Link href="/destinations/crete" className="block px-4 py-3 hover:bg-gray-50 text-gray-700">
                    Crete Airport
                  </Link>
                  <Link href="/destinations" className="block px-4 py-3 hover:bg-gray-50 text-primary font-semibold">
                    View All Destinations →
                  </Link>
                </div>
              )}
            </div>
            
            <Link href="/services" className="text-gray-700 hover:text-primary font-medium transition-colors">
              Services
            </Link>
            
            <Link href="/about" className="text-gray-700 hover:text-primary font-medium transition-colors">
              Company
            </Link>
            
            <Link href="/partnerships" className="text-gray-700 hover:text-primary font-medium transition-colors">
              Partnerships
            </Link>
            
            <Link href="/help" className="text-gray-700 hover:text-primary font-medium transition-colors">
              Help
            </Link>
          </div>

          {/* Right side buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link href="/login" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Log in</span>
            </Link>
            <Link href="#booking" className="btn-primary !py-3">
              Book now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/destinations" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Destinations
              </Link>
              <Link 
                href="/services" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </Link>
              <Link 
                href="/about" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Company
              </Link>
              <Link 
                href="/partnerships" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Partnerships
              </Link>
              <Link 
                href="/help" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Help
              </Link>
              <hr />
              <Link 
                href="/login" 
                className="text-gray-700 hover:text-primary font-medium py-2 flex items-center space-x-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <User className="h-5 w-5" />
                <span>Log in</span>
              </Link>
              <Link 
                href="#booking" 
                className="btn-primary text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
