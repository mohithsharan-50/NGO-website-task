import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Check, Shield, Info, CreditCard } from 'lucide-react';

export function DonationSection() {
  const [donationType, setDonationType] = useState<'one-time' | 'monthly'>('monthly');
  const [amount, setAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');

  const presetAmounts = [10, 25, 50, 100, 250];

  return (
    <section id="donate" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Info Side */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Your Contribution Creates <span className="text-emerald-600">Lasting Impact</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Every dollar you donate goes directly towards our field programs. By becoming a monthly donor, you provide sustainable support that allows us to plan for the future.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Check className="w-5 h-5 text-emerald-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold text-gray-900">Tax Deductible</h3>
                  <p className="mt-1 text-gray-500">All donations are eligible for 80G tax exemption. You'll receive an automated email receipt instantly.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-emerald-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold text-gray-900">Secure Payments</h3>
                  <p className="mt-1 text-gray-500">We use industry-standard encryption. Supporting UPI, Cards, and Net Banking securely.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10 p-5 bg-blue-50 rounded-xl border border-blue-100 flex items-start">
              <Info className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-blue-800 font-medium">Impact Preview</p>
                <p className="text-sm text-blue-700 mt-1">
                  A monthly donation of <strong>${amount || customAmount || 'X'}</strong> can provide {Math.floor((amount || parseInt(customAmount) || 0) / 10)} families with clean drinking water for a year.
                </p>
              </div>
            </div>
          </div>

          {/* Donation Form Widget */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="flex border-b border-gray-200">
              <button 
                onClick={() => setDonationType('one-time')}
                className={`flex-1 py-4 text-center font-semibold text-lg transition-colors ${donationType === 'one-time' ? 'bg-white text-emerald-600 border-b-2 border-emerald-600' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
              >
                One-Time
              </button>
              <button 
                onClick={() => setDonationType('monthly')}
                className={`flex-1 py-4 text-center font-semibold text-lg transition-colors ${donationType === 'monthly' ? 'bg-white text-emerald-600 border-b-2 border-emerald-600' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
              >
                Monthly <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">Most Impact</span>
              </button>
            </div>
            
            <div className="p-8">
              <div className="grid grid-cols-3 gap-3 mb-6">
                {presetAmounts.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => { setAmount(preset); setCustomAmount(''); }}
                    className={`py-3 rounded-xl border-2 font-bold text-lg transition-all ${
                      amount === preset 
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-700' 
                        : 'border-gray-200 text-gray-600 hover:border-emerald-300 hover:bg-emerald-50/50'
                    }`}
                  >
                    ${preset}
                  </button>
                ))}
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-500 font-bold">$</span>
                  <input
                    type="number"
                    placeholder="Custom"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setAmount(0);
                    }}
                    className={`w-full h-full py-3 pl-8 pr-4 rounded-xl border-2 outline-none font-bold text-lg transition-all ${
                      customAmount 
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-700' 
                        : 'border-gray-200 text-gray-600 focus:border-emerald-400'
                    }`}
                  />
                </div>
              </div>
              
              <div className="space-y-4 mb-8">
                <p className="text-sm text-gray-500 text-center">Select payment method</p>
                <div className="flex justify-center space-x-3">
                  <div className="h-10 px-4 border border-gray-200 rounded-lg flex items-center justify-center bg-gray-50">
                    <CreditCard className="w-5 h-5 text-gray-600 mr-2" /> <span className="font-medium text-gray-700 text-sm">Card</span>
                  </div>
                  <div className="h-10 px-4 border border-gray-200 rounded-lg flex items-center justify-center bg-gray-50">
                    <span className="font-medium text-gray-700 text-sm">UPI / Net Banking</span>
                  </div>
                </div>
              </div>

              <Button variant="primary" className="w-full py-4 text-xl shadow-lg">
                Donate ${amount || customAmount || '0'} {donationType === 'monthly' ? 'Monthly' : ''}
              </Button>
              
              <p className="mt-4 text-xs text-center text-gray-400 flex items-center justify-center">
                <Shield className="w-3 h-3 mr-1" /> Secure payment processing. No hidden fees.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
