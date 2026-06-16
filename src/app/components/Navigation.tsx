import React, { useState } from 'react';
import { Menu, Search, Globe, X, Heart } from 'lucide-react';
import { Button } from './ui/Button';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-emerald-600 fill-emerald-600" />
            <span className="font-bold text-xl text-gray-900 tracking-tight">Hope Foundation</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="#about" className="text-gray-600 hover:text-emerald-600 font-medium">About</a>
            <a href="#impact" className="text-gray-600 hover:text-emerald-600 font-medium">Impact</a>
            <a href="#campaigns" className="text-gray-600 hover:text-emerald-600 font-medium">Campaigns</a>
            <a href="#volunteer" className="text-gray-600 hover:text-emerald-600 font-medium">Volunteer</a>
            
            <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
              <button className="text-gray-500 hover:text-gray-900"><Search className="h-5 w-5" /></button>
              <button className="text-gray-500 hover:text-gray-900"><Globe className="h-5 w-5" /></button>
              <Button variant="primary" className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-md">
                Donate Now
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <Button variant="primary" className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2">
              Donate
            </Button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-b border-gray-200 shadow-lg">
            <a href="#about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-emerald-50 hover:text-emerald-600">About</a>
            <a href="#impact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-emerald-50 hover:text-emerald-600">Impact</a>
            <a href="#campaigns" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-emerald-50 hover:text-emerald-600">Campaigns</a>
            <a href="#volunteer" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-emerald-50 hover:text-emerald-600">Volunteer</a>
            <div className="flex items-center space-x-4 px-3 py-4">
              <button className="flex items-center text-gray-600 hover:text-gray-900"><Search className="h-5 w-5 mr-2" /> Search</button>
              <button className="flex items-center text-gray-600 hover:text-gray-900"><Globe className="h-5 w-5 mr-2" /> EN</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
