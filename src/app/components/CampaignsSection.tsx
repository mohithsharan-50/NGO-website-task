import React from 'react';
import { Button } from './ui/Button';
import { Clock, Users, ArrowRight } from 'lucide-react';

const campaigns = [
  {
    id: 1,
    title: 'Clean Water for Rural Villages',
    image: 'https://images.unsplash.com/photo-1585842378054-ee2e52f94ba2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBoZWFsdGglMjBjYXJlJTIwdm9sdW50ZWVyfGVufDF8fHx8MTc4MTU3ODQxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    raised: 45000,
    goal: 50000,
    donors: 1240,
    daysLeft: 12,
    status: 'Active'
  },
  {
    id: 2,
    title: 'Emergency Food Distribution',
    image: 'https://images.unsplash.com/photo-1599059813005-11265ba4b4ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGlzdHJpYnV0aW9uJTIwY2hhcml0eXxlbnwxfHx8fDE3ODE1Nzg0MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    raised: 120000,
    goal: 150000,
    donors: 3500,
    daysLeft: 5,
    status: 'Urgent'
  },
  {
    id: 3,
    title: 'One Million Trees Initiative',
    image: 'https://images.unsplash.com/photo-1763856957026-a74ab4f05891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVlJTIwcGxhbnRpbmclMjBuYXR1cmUlMjBjb25zZXJ2YXRpb258ZW58MXx8fHwxNzgxNTc4NDE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    raised: 75000,
    goal: 100000,
    donors: 2100,
    daysLeft: 45,
    status: 'Active'
  }
];

export function CampaignsSection() {
  return (
    <section id="campaigns" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Active Campaigns</h2>
            <p className="text-xl text-gray-600">Discover specific projects that need immediate funding to reach their goals.</p>
          </div>
          <Button variant="outline" className="hidden sm:flex group">
            View All Campaigns <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((campaign) => {
            const progress = Math.min(100, Math.round((campaign.raised / campaign.goal) * 100));
            return (
              <div key={campaign.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 flex flex-col">
                <div className="relative h-56">
                  <img src={campaign.image} alt={campaign.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      campaign.status === 'Urgent' ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'
                    }`}>
                      {campaign.status}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{campaign.title}</h3>
                  
                  <div className="mt-auto space-y-4">
                    <div>
                      <div className="flex justify-between text-sm font-medium mb-2">
                        <span className="text-emerald-600 font-bold">${campaign.raised.toLocaleString()} raised</span>
                        <span className="text-gray-500">of ${campaign.goal.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-emerald-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm text-gray-500 py-3 border-t border-b border-gray-100">
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1 text-gray-400" /> {campaign.donors} donors
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-gray-400" /> {campaign.daysLeft} days left
                      </div>
                    </div>

                    <Button variant="primary" className="w-full mt-2">Donate to Campaign</Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-10 text-center sm:hidden">
          <Button variant="outline" className="w-full">View All Campaigns</Button>
        </div>
      </div>
    </section>
  );
}
