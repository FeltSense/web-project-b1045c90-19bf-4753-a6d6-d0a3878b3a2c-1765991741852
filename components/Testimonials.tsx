'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Maya Chen',
    role: 'VP of Engineering, TechVenture',
    quote: 'Synapse cut our workflow automation time by 60%. Our team went from manual handoffs to seamless integration in weeks.',
    avatar: 'https://i.pravatar.cc/150?img=5',
    company: 'TechVenture',
  },
  {
    name: 'James Rodriguez',
    role: 'Product Director, CloudScale',
    quote: 'The intelligence behind Synapse is incredible. It learns our processes and adapts—feels like having an extra engineer on the team.',
    avatar: 'https://i.pravatar.cc/150?img=12',
    company: 'CloudScale',
  },
  {
    name: 'Sarah Patel',
    role: 'CEO, DataFlow Systems',
    quote: 'We integrated Synapse in 2 days. The ROI was immediate. This is the future of how teams operate.',
    avatar: 'https://i.pravatar.cc/150?img=8',
    company: 'DataFlow Systems',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Trusted by leading tech teams
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            See how innovative companies are transforming their workflows with Synapse
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mb-6">
                <p className="text-slate-700 leading-relaxed text-lg">
                  "{testimonial.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold text-slate-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}