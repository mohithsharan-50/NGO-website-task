import React from 'react';
import { ArrowDown, Heart, Shield, Users } from 'lucide-react';
import { Button } from './ui/Button';

export function HeroSection() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1594708767771-a7502209ff51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHN0dWR5aW5nJTIwZWR1Y2F0aW9uJTIwbmdvfGVufDF8fHx8MTc4MTU3ODQxNXww&ixlib=rb-4.1.0&q=80&w=1080")' }}
      >
        <div className="absolute inset-0 bg-gray-900/60" /> {/* Dark overlay */}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16">
        <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/20 text-emerald-300 font-medium text-sm mb-6 border border-emerald-500/30 backdrop-blur-sm">
          Empowering Communities Globally
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-8">
          Together, We Can Bring <br className="hidden md:block"/> Hope to the Hopeless
        </h1>
        <p className="mt-4 text-xl sm:text-2xl text-gray-200 max-w-3xl mx-auto mb-10 font-light">
          Join our mission to provide education, healthcare, and sustainable living to vulnerable communities worldwide.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
          <Button variant="primary" className="w-full sm:w-auto text-lg px-8 py-4 bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-500/30">
            <Heart className="w-5 h-5 mr-2" /> Make a Donation
          </Button>
          <Button variant="outline" className="w-full sm:w-auto text-lg px-8 py-4 border-white text-white hover:bg-white/10 hover:text-white">
            Become a Volunteer
          </Button>
        </div>

        {/* Trust Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-white mb-1">1M+</span>
            <span className="text-emerald-300 text-sm font-medium">Lives Impacted</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-white mb-1">50+</span>
            <span className="text-emerald-300 text-sm font-medium">Countries Reached</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-white mb-1">10k</span>
            <span className="text-emerald-300 text-sm font-medium">Active Volunteers</span>
          </div>
          <div className="flex flex-col items-center">
            <Shield className="w-8 h-8 text-white mb-1" />
            <span className="text-emerald-300 text-sm font-medium">100% Transparent</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-white/60 h-8 w-8" />
      </div>
    </section>
  );
}
