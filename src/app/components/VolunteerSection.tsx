import React from 'react';
import { Button } from './ui/Button';

export function VolunteerSection() {
  return (
    <section id="volunteer" className="py-24 bg-emerald-900 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-800/50 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-emerald-800/50 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-emerald-300 font-semibold tracking-wider uppercase text-sm mb-4 block">Get Involved</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              Become a Volunteer and Be the Change
            </h2>
            <p className="text-emerald-100 text-lg mb-8 leading-relaxed">
              We rely on passionate volunteers to help execute our programs on the ground. Whether you can offer a few hours a week or want to join us for a full-time fellowship, there's a place for you here.
            </p>
            
            <ul className="space-y-4 mb-10 text-emerald-50">
              <li className="flex items-start">
                <span className="bg-emerald-500 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 shrink-0">1</span>
                <span>Fill out the interest form with your skills and availability.</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-500 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 shrink-0">2</span>
                <span>Attend a brief virtual orientation session.</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-500 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 shrink-0">3</span>
                <span>Get matched with a program and start making an impact!</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl text-gray-900">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Volunteer Application</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">First Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="John" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Last Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="john@example.com" />
              </div>
              
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Interest Area</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white">
                  <option>Education & Mentoring</option>
                  <option>Healthcare Support</option>
                  <option>Environmental Conservation</option>
                  <option>Administrative / Tech</option>
                  <option>Event Organizing</option>
                </select>
              </div>

              <div className="space-y-2 pt-2">
                <label className="text-sm font-medium text-gray-700 block">Availability</label>
                <div className="flex flex-wrap gap-2">
                  {['Weekdays', 'Weekends', 'Remote', 'On-site'].map(tag => (
                    <label key={tag} className="flex items-center px-3 py-1.5 border border-gray-200 rounded-full text-sm cursor-pointer hover:bg-gray-50 has-[:checked]:bg-emerald-50 has-[:checked]:border-emerald-500 has-[:checked]:text-emerald-700 transition-colors">
                      <input type="checkbox" className="hidden" />
                      {tag}
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Button variant="primary" className="w-full py-3">Submit Application</Button>
                <p className="text-xs text-center text-gray-500 mt-4">
                  By submitting, you agree to our privacy policy and volunteer code of conduct.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
