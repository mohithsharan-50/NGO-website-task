import React from 'react';
import { Heart, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/Button';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-gray-800 pb-12">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-6">
              <Heart className="h-8 w-8 text-emerald-500 fill-emerald-500" />
              <span className="font-bold text-2xl text-white tracking-tight">Hope Foundation</span>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              Dedicated to bringing hope, education, and healthcare to vulnerable communities around the world. Every life matters.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-emerald-600 transition-colors text-white"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-emerald-600 transition-colors text-white"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-emerald-600 transition-colors text-white"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-emerald-400 transition-colors text-sm">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors text-sm">Our Impact</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors text-sm">Active Campaigns</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors text-sm">Volunteer</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors text-sm">Annual Reports</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                <span>123 Hope Street, Charity Blvd, <br/>New York, NY 10001</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                <span>contact@hopefoundation.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter & Trust */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">Stay updated with our latest impact stories and campaigns.</p>
            <form className="flex space-x-2 mb-6" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
              />
              <Button variant="primary" className="px-4 py-2 text-sm">Subscribe</Button>
            </form>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <p className="text-xs text-gray-400 text-center">
                <span className="block text-white font-semibold mb-1">Registered NGO</span>
                Reg No: 12345/NGO/2020<br/>
                All donations are 80G Tax Deductible
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Hope Foundation. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
