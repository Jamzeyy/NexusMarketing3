'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 px-4 relative bg-dark-card/50">
      <div className="absolute inset-0 scanline opacity-20" />
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="text-primary-turquoise glow-text">Elevate</span> Your Brand?
          </h2>
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
            Let&apos;s discuss how we can help you achieve your digital marketing goals and drive real results for your business.
          </p>

          <motion.button
            onClick={() => document.getElementById('survey')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-primary-turquoise text-dark-bg font-bold text-lg rounded-lg hover:bg-primary-cyan transition-all duration-300 inline-flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>GET STARTED NOW</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-primary-turquoise/10 rounded-lg flex items-center justify-center">
              <Mail className="w-6 h-6 text-primary-turquoise" />
            </div>
            <h3 className="font-bold text-white">Email</h3>
            <a href="mailto:contact@nexusmarketing.com" className="text-gray-400 hover:text-primary-turquoise transition-colors duration-300 font-mono text-sm">
              contact@nexusmarketing.com
            </a>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-primary-turquoise/10 rounded-lg flex items-center justify-center">
              <Phone className="w-6 h-6 text-primary-turquoise" />
            </div>
            <h3 className="font-bold text-white">Phone</h3>
            <a href="tel:+15551234567" className="text-gray-400 hover:text-primary-turquoise transition-colors duration-300 font-mono text-sm">
              +1 (555) 123-4567
            </a>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-primary-turquoise/10 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary-turquoise" />
            </div>
            <h3 className="font-bold text-white">Location</h3>
            <p className="text-gray-400 font-mono text-sm">
              San Francisco, CA
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-primary-turquoise/20"
        >
          <p className="text-gray-500 text-sm font-mono">
            © 2025 Nexus Marketing. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

