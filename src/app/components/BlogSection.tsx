import React from 'react';
import { Calendar, ArrowRight, Tag } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    title: 'Annual Charity Gala Exceeds Funding Goals by 200%',
    excerpt: 'Thanks to our incredible donors and partners, this year’s gala was a massive success, ensuring funding for our rural clinics through 2025.',
    image: 'https://images.unsplash.com/photo-1557660559-42497f78035b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFyaXR5JTIwZXZlbnQlMjB2b2x1bnRlZXJzJTIwZ2F0aGVyaW5nfGVufDF8fHx8MTc4MTU3ODUwMXww&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'Oct 15, 2023',
    category: 'Press Release'
  },
  {
    id: 2,
    title: 'New School Supplies Distribution Kicks Off in Kenya',
    excerpt: 'Our volunteer teams have successfully delivered over 5,000 backpacks filled with essential learning materials to 12 district schools.',
    image: 'https://images.unsplash.com/photo-1629652487043-fb2825838f8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzdXBwbGllcyUyMGRpc3RyaWJ1dGlvbiUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3ODE1Nzg1MDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'Sep 28, 2023',
    category: 'Field Update'
  }
];

export function BlogSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">News & Events</h2>
            <p className="text-xl text-gray-600">Stay updated with our latest activities, field reports, and upcoming events.</p>
          </div>
          <button className="hidden sm:flex items-center text-emerald-600 font-semibold hover:text-emerald-700 transition-colors group">
            View All Updates <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {newsItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col sm:flex-row group hover:shadow-lg transition-shadow">
              <div className="sm:w-2/5 h-48 sm:h-auto relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                <div className="flex items-center space-x-4 mb-3">
                  <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <Tag className="w-3 h-3 mr-1" /> {item.category}
                  </span>
                  <span className="flex items-center text-xs text-gray-500">
                    <Calendar className="w-3 h-3 mr-1" /> {item.date}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2">
                  {item.excerpt}
                </p>
                <button className="mt-4 text-sm font-semibold text-gray-900 flex items-center hover:text-emerald-600 transition-colors w-fit">
                  Read More <ArrowRight className="ml-1 w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
