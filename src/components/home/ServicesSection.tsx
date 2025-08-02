import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { services } from '../../data';
import * as LucideIcons from 'lucide-react';

const iconMap: Record<string, keyof typeof LucideIcons> = {
  lightbulb: 'Lightbulb',
  palette: 'Palette',
  instagram: 'Instagram',
  search: 'Search',
  pencil: 'PenLine',
  code: 'Code',
};

const ServicesSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  return (
    <section id="services" className="section bg-dark-100 relative">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
      
      <div className="container-custom relative z-10">
        <motion.div 
          ref={ref}
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gold uppercase tracking-wider text-sm font-medium mb-2 inline-block">Our Expertise</span>
          <h2 className="mb-4">Transformative Digital Solutions</h2>
          <p className="text-gray-400">
            We offer a comprehensive suite of digital marketing services designed to elevate your brand, engage your audience, and drive measurable results.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const [serviceRef, serviceInView] = useInView({
              triggerOnce: true,
              threshold: 0.1,
            });
            
            const Icon = LucideIcons[iconMap[service.icon] as keyof typeof LucideIcons];
            
            return (
              <motion.div
                key={service.id}
                ref={serviceRef}
                className="card p-8 group"
                initial={{ opacity: 0, y: 30 }}
                animate={serviceInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-sm bg-dark-300 text-gold mb-6 transform transition-transform group-hover:scale-110 group-hover:rotate-3">
                  {Icon && <Icon size={28} />}
                </div>
                <h3 className="text-xl font-medium mb-3 group-hover:text-gold transition-colors">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;