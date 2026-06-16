import React from 'react';
import { Star, Quote } from 'lucide-react';

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Voices of Hope</h2>
          <p className="text-xl text-gray-600">Hear directly from the people whose lives have been transformed through your generosity.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <div className="bg-emerald-50 rounded-2xl p-8 relative">
            <Quote className="absolute top-6 right-6 w-12 h-12 text-emerald-200 opacity-50" />
            <div className="flex text-amber-400 mb-4">
              <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" />
            </div>
            <p className="text-gray-700 italic mb-6 relative z-10">
              "The scholarship program completely changed my life trajectory. I am now the first in my family to attend university, and I plan to become a teacher to give back to my community."
            </p>
            <div className="flex items-center mt-auto">
              <img 
                src="https://images.unsplash.com/photo-1758613171176-ea64579c2dcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBzbWlsaW5nJTIwZGl2ZXJzaXR5JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzgxNTc4NDE2fDA&ixlib=rb-4.1.0&q=80&w=200" 
                alt="Sarah" 
                className="w-12 h-12 rounded-full object-cover mr-4"
              />
              <div>
                <h4 className="font-bold text-gray-900">Sarah K.</h4>
                <p className="text-sm text-emerald-600">Education Program Beneficiary</p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-gray-50 rounded-2xl p-8 relative">
            <Quote className="absolute top-6 right-6 w-12 h-12 text-gray-200 opacity-50" />
            <div className="flex text-amber-400 mb-4">
              <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" />
            </div>
            <p className="text-gray-700 italic mb-6 relative z-10">
              "Volunteering here has been the most rewarding experience. Seeing the direct impact of our work on the faces of the children we serve is something I'll cherish forever."
            </p>
            <div className="flex items-center mt-auto">
              <div className="w-12 h-12 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-700 font-bold text-lg mr-4">
                MJ
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Michael J.</h4>
                <p className="text-sm text-gray-500">Active Volunteer</p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-emerald-50 rounded-2xl p-8 relative">
            <Quote className="absolute top-6 right-6 w-12 h-12 text-emerald-200 opacity-50" />
            <div className="flex text-amber-400 mb-4">
              <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" />
            </div>
            <p className="text-gray-700 italic mb-6 relative z-10">
              "I've been a monthly donor for 3 years. The transparency reports they provide give me absolute confidence that my contributions are being used efficiently and effectively."
            </p>
            <div className="flex items-center mt-auto">
              <div className="w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 font-bold text-lg mr-4">
                DR
              </div>
              <div>
                <h4 className="font-bold text-gray-900">David R.</h4>
                <p className="text-sm text-emerald-600">Monthly Donor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
