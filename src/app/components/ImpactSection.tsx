import React from 'react';
import { Users, Heart, GraduationCap, MapPin, Download } from 'lucide-react';
import { Button } from './ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { year: '2020', impact: 120000 },
  { year: '2021', impact: 180000 },
  { year: '2022', impact: 250000 },
  { year: '2023', impact: 420000 },
  { year: '2024', impact: 680000 },
];

export function ImpactSection() {
  return (
    <section id="impact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Global Impact</h2>
          <p className="text-xl text-gray-600">
            Transparency is at our core. Here is how your donations are making a measurable difference across the globe.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {[
            { icon: Users, label: 'People Reached', value: '1.2M+' },
            { icon: Heart, label: 'Meals Provided', value: '4.5M' },
            { icon: GraduationCap, label: 'Children Educated', value: '120k' },
            { icon: MapPin, label: 'Active Regions', value: '45' }
          ].map((stat, i) => (
            <div key={i} className="text-center p-8 rounded-2xl bg-emerald-50 border border-emerald-100 transition-transform hover:-translate-y-1">
              <stat.icon className="w-10 h-10 text-emerald-600 mx-auto mb-4" />
              <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center bg-gray-50 rounded-3xl p-8 lg:p-12 border border-gray-100">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Year-over-Year Growth in Impact</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} dx={-10} tickFormatter={(val) => `${val / 1000}k`} />
                  <Tooltip 
                    cursor={{fill: '#F3F4F6'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="impact" fill="#059669" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Fund Utilization</h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-gray-700">Program Services</span>
                  <span className="text-emerald-600">82%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-emerald-600 h-2.5 rounded-full" style={{ width: '82%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-gray-700">Administrative</span>
                  <span className="text-blue-500">10%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: '10%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-gray-700">Fundraising</span>
                  <span className="text-amber-500">8%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: '8%' }}></div>
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full flex items-center justify-center gap-2 mt-8">
              <Download className="w-4 h-4" /> Download Annual Report 2023
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
