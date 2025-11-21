'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    company: 'TechStart Inc.',
    role: 'CEO',
    content: 'Nexus Marketing transformed our digital presence completely. Their data-driven approach increased our leads by 300% in just 6 months.',
    rating: 5,
  },
  {
    name: 'Michael Rodriguez',
    company: 'GrowthLab',
    role: 'Marketing Director',
    content: 'The team\'s expertise in SEO and PPC is unmatched. We saw immediate ROI improvements and continue to see growth every quarter.',
    rating: 5,
  },
  {
    name: 'Emily Johnson',
    company: 'Innovate Digital',
    role: 'Founder',
    content: 'Professional, creative, and results-oriented. They truly understand the modern digital landscape and know how to navigate it successfully.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 grid-bg opacity-20" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary-turquoise glow-text font-mono">{'>'}</span> Client Success Stories
          </h2>
          <p className="text-gray-400 text-lg">
            Don&apos;t just take our word for it
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass-card p-8 rounded-xl relative group hover:glow-border transition-all duration-300"
            >
              <Quote className="absolute top-4 right-4 w-12 h-12 text-primary-turquoise/10 group-hover:text-primary-turquoise/20 transition-colors duration-300" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-primary-turquoise fill-primary-turquoise"
                  />
                ))}
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed italic">
                &quot;{testimonial.content}&quot;
              </p>

              <div className="border-t border-primary-turquoise/20 pt-4">
                <p className="font-bold text-white">{testimonial.name}</p>
                <p className="text-sm text-gray-400">{testimonial.role}</p>
                <p className="text-sm text-primary-turquoise font-mono">
                  {testimonial.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

