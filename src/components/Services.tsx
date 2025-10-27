'use client';

import { motion } from 'framer-motion';
import { Search, Share2, Target, FileText, Mail, Globe, Palette } from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'SEO',
    description: 'Dominate search rankings with data-driven optimization strategies',
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    description: 'Build engaging communities and amplify your brand presence',
  },
  {
    icon: Target,
    title: 'PPC/Ads Management',
    description: 'Maximize ROI with precision-targeted advertising campaigns',
  },
  {
    icon: FileText,
    title: 'Content Marketing',
    description: 'Captivate audiences with compelling, high-quality content',
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description: 'Drive conversions with personalized email campaigns',
  },
  {
    icon: Globe,
    title: 'Web Design/Development',
    description: 'Create stunning, high-performance digital experiences',
  },
  {
    icon: Palette,
    title: 'Branding',
    description: 'Craft memorable identities that resonate with your audience',
  },
];

export default function Services() {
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
            <span className="text-primary-turquoise glow-text font-mono">{'>'}</span> Our Services
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive digital solutions powered by cutting-edge technology
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass-card p-6 rounded-xl group hover:glow-border transition-all duration-300 cursor-pointer"
            >
              <div className="mb-4">
                <div className="w-14 h-14 bg-primary-turquoise/10 rounded-lg flex items-center justify-center group-hover:bg-primary-turquoise/20 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-primary-turquoise" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary-turquoise transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

