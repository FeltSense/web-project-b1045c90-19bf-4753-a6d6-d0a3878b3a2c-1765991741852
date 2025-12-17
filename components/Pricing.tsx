'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const features = [
  'Full API access with unlimited requests',
  'Real-time data processing & analytics',
  'Advanced security & encryption protocols',
  'Priority 24/7 technical support',
  'Custom integrations & webhooks',
  'Dedicated account manager',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900">
            Launch Your Future Today
          </h2>
          <p className="mt-6 text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Get early access to Nexus. Limited pre-order slots available for founders and innovators.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-8"
        >
          <div className="flex items-baseline justify-center mb-8">
            <span className="text-5xl md:text-6xl font-bold text-slate-900">$29</span>
            <span className="ml-3 text-lg text-emerald-400 font-semibold bg-emerald-400 bg-opacity-10 px-4 py-2 rounded-lg">
              Pre-order
            </span>
          </div>
          
          <ul className="space-y-4 mb-8">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-violet-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
            className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Pre-Order Now - $29
          </button>

          <p className="mt-6 text-center text-sm text-slate-500">
            Join 500+ early adopters reshaping the future of technology
          </p>
        </motion.div>
      </div>
    </section>
  );
}