'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';

const stats = [
  { value: 500, suffix: '+', label: 'Clients Served' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 250, suffix: '%', label: 'Avg ROI Increase' },
  { value: 50, suffix: 'M+', label: 'Revenue Generated' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 2,
      ease: 'easeOut',
    });

    return controls.stop;
  }, [count, value]);

  useEffect(() => {
    const unsubscribe = rounded.on('change', (latest) => {
      if (nodeRef.current) {
        nodeRef.current.textContent = latest.toString();
      }
    });

    return () => unsubscribe();
  }, [rounded]);

  return (
    <>
      <span ref={nodeRef}>0</span>
      {suffix}
    </>
  );
}

export default function Stats() {
  return (
    <section className="py-24 px-4 relative bg-dark-card/50">
      <div className="absolute inset-0 scanline opacity-20" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary-turquoise glow-text font-mono">{'>'}</span> Proven Results
          </h2>
          <p className="text-gray-400 text-lg">
            Numbers that speak for themselves
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="glass-card p-8 rounded-xl glow-border">
                <motion.div
                  className="text-4xl md:text-5xl font-bold text-primary-turquoise glow-text mb-2 font-mono"
                  whileInView={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                >
                  <Counter value={stat.value} suffix={stat.suffix} />
                </motion.div>
                <p className="text-gray-400 text-sm uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

