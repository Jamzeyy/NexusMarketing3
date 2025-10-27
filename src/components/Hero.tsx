'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToSurvey = () => {
    document.getElementById('survey')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 grid-bg">
      <div className="absolute inset-0 scanline opacity-30" />
      
      <div className="max-w-6xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-white">NEXUS</span>
            <br />
            <span className="text-primary-turquoise glow-text">MARKETING</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto font-mono"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {'>'} Transform your digital presence with cutting-edge marketing strategies
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Technology-driven solutions that elevate your brand in the digital realm
          </motion.p>

          <motion.button
            onClick={scrollToSurvey}
            className="group relative px-8 py-4 bg-dark-card border-2 border-primary-turquoise text-primary-turquoise font-bold text-lg rounded-lg overflow-hidden transition-all duration-300 hover:bg-primary-turquoise hover:text-dark-bg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">START YOUR JOURNEY</span>
            <motion.div
              className="absolute inset-0 bg-primary-turquoise opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={{ x: '-100%' }}
            />
          </motion.button>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, repeat: Infinity, repeatType: 'reverse' }}
        >
          <ChevronDown className="w-8 h-8 text-primary-turquoise" />
        </motion.div>
      </div>

      {/* Geometric decorations */}
      <div className="absolute top-20 left-10 w-20 h-20 border-2 border-primary-turquoise/30 rotate-45 animate-float" />
      <div className="absolute bottom-40 right-20 w-32 h-32 border-2 border-accent-blue/20 rotate-12 animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-10 w-16 h-16 border-2 border-primary-cyan/40 animate-pulse-glow" />
    </section>
  );
}

