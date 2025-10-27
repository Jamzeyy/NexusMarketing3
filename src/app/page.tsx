'use client';

import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import SurveyForm from '@/components/SurveyForm';
import Services from '@/components/Services';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import ParticleBackground from '@/components/ParticleBackground';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10">
        <Hero />
        
        <section id="survey" className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SurveyForm />
            </motion.div>
          </div>
        </section>

        <Services />
        <Stats />
        <Testimonials />
        <CTA />
      </div>
    </main>
  );
}

