import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const stats = [
  { value: '200+', label: 'Happy Clients' },
  { value: '500+', label: 'Projects Completed' },
  { value: '25+', label: 'Industry Awards' },
  { value: '10+', label: 'Years of Experience' },
];

const StatisticsSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  
  return (
    <section className="bg-dark-300 py-16">
      <div className="container-custom">
        <div 
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : { scale: 0 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 100, 
                  delay: index * 0.1 + 0.2 
                }}
                className="text-4xl md:text-5xl font-serif font-bold text-gold mb-2"
              >
                {stat.value}
              </motion.div>
              <p className="text-white">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;