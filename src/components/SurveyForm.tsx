'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Send, CheckCircle2 } from 'lucide-react';

const surveySchema = z.object({
  businessName: z.string().min(2, 'Business name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  budget: z.string().min(1, 'Please enter your budget amount'),
  services: z.array(z.string()).min(1, 'Please select at least one service'),
});

type SurveyFormData = z.infer<typeof surveySchema>;

const serviceOptions = [
  { id: 'seo', label: 'SEO' },
  { id: 'social', label: 'Social Media Marketing' },
  { id: 'ppc', label: 'PPC/Ads Management' },
  { id: 'content', label: 'Content Marketing' },
  { id: 'email', label: 'Email Marketing' },
  { id: 'web', label: 'Web Design/Development' },
  { id: 'branding', label: 'Branding' },
];

export default function SurveyForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<SurveyFormData>({
    resolver: zodResolver(surveySchema),
    defaultValues: {
      services: [],
    },
  });

  const toggleService = (serviceId: string) => {
    const newServices = selectedServices.includes(serviceId)
      ? selectedServices.filter(id => id !== serviceId)
      : [...selectedServices, serviceId];
    
    setSelectedServices(newServices);
    setValue('services', newServices, { shouldValidate: true });
  };

  const onSubmit = async (data: SurveyFormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Survey submitted:', data);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-12 rounded-2xl text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          <CheckCircle2 className="w-20 h-20 text-primary-turquoise mx-auto mb-6" />
        </motion.div>
        <h3 className="text-3xl font-bold mb-4 text-primary-turquoise glow-text">
          Thank You!
        </h3>
        <p className="text-gray-300 text-lg">
          We&apos;ve received your information and will contact you shortly to discuss how we can help elevate your digital presence.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8 md:p-12 rounded-2xl glow-border"
    >
      <div className="mb-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          <span className="text-primary-turquoise glow-text font-mono">{'>'}</span> Let&apos;s Get Started
        </h2>
        <p className="text-gray-400">Tell us about your business and goals</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Business Name */}
        <div>
          <label htmlFor="businessName" className="block text-sm font-medium text-gray-300 mb-2 font-mono">
            {'>'} Business Name
          </label>
          <input
            {...register('businessName')}
            type="text"
            id="businessName"
            className="w-full px-4 py-3 bg-dark-bg border-2 border-primary-turquoise/30 rounded-lg focus:border-primary-turquoise focus:outline-none focus:ring-2 focus:ring-primary-turquoise/20 transition-all duration-300 text-white placeholder-gray-500"
            placeholder="Enter your business name"
          />
          {errors.businessName && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-sm mt-1"
            >
              {errors.businessName.message}
            </motion.p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2 font-mono">
            {'>'} Email Address
          </label>
          <input
            {...register('email')}
            type="email"
            id="email"
            className="w-full px-4 py-3 bg-dark-bg border-2 border-primary-turquoise/30 rounded-lg focus:border-primary-turquoise focus:outline-none focus:ring-2 focus:ring-primary-turquoise/20 transition-all duration-300 text-white placeholder-gray-500"
            placeholder="your@email.com"
          />
          {errors.email && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-sm mt-1"
            >
              {errors.email.message}
            </motion.p>
          )}
        </div>

        {/* Budget */}
        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-gray-300 mb-2 font-mono">
            {'>'} Monthly Budget
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-turquoise font-bold text-lg">
              $
            </span>
            <input
              {...register('budget')}
              type="text"
              id="budget"
              className="w-full pl-8 pr-4 py-3 bg-dark-bg border-2 border-primary-turquoise/30 rounded-lg focus:border-primary-turquoise focus:outline-none focus:ring-2 focus:ring-primary-turquoise/20 transition-all duration-300 text-white placeholder-gray-500"
              placeholder="5,000"
            />
          </div>
          {errors.budget && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-sm mt-1"
            >
              {errors.budget.message}
            </motion.p>
          )}
        </div>

        {/* Services Needed */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3 font-mono">
            {'>'} Services Needed
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {serviceOptions.map((service) => (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => toggleService(service.id)}
                className={`px-4 py-3 rounded-lg border-2 transition-all duration-300 text-left ${
                  selectedServices.includes(service.id)
                    ? 'bg-primary-turquoise/20 border-primary-turquoise text-primary-turquoise glow-border'
                    : 'bg-dark-bg border-primary-turquoise/30 text-gray-300 hover:border-primary-turquoise/60'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="font-mono text-sm">
                  {selectedServices.includes(service.id) ? '[✓] ' : '[ ] '}
                </span>
                {service.label}
              </motion.button>
            ))}
          </div>
          {errors.services && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-sm mt-2"
            >
              {errors.services.message}
            </motion.p>
          )}
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-primary-turquoise text-dark-bg font-bold text-lg rounded-lg hover:bg-primary-cyan transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
          whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
          whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
        >
          <span className="relative z-10 flex items-center gap-2">
            {isSubmitting ? (
              <>
                <motion.div
                  className="w-5 h-5 border-2 border-dark-bg border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                PROCESSING...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                SUBMIT
              </>
            )}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-primary-cyan to-accent-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.button>
      </form>
    </motion.div>
  );
}

