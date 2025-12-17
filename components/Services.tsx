'use client';

import { motion } from 'framer-motion';
import { Zap, Brain, Shield, Rocket } from 'lucide-react';

const services = [
  {
    icon: Brain,
    title: 'AI Intelligence',
    description: 'Harness advanced machine learning to automate complex workflows and unlock actionable insights from your data in real-time.',
  },
  {
    icon: Zap,
    title: 'Lightning Performance',
    description: 'Experience blazing-fast processing speeds optimized for enterprise-scale operations with 99.99% uptime guarantee.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance frameworks protect your sensitive data with military-level security protocols.',
  },
  {
    icon: Rocket,
    title: 'Rapid Deployment',
    description: 'Get up and running in minutes with our zero-configuration setup and seamless integration across your entire tech stack.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-6">
            Powerful capabilities built for scale
          </h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Everything you need to transform your business with cutting-edge AI technology and enterprise-grade infrastructure.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="bg-violet-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7 text-violet-600" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-4">
                {service.title}
              </h3>
              <p className="text-slate-500 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
