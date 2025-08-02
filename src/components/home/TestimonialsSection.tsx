import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { testimonials } from '../../data';
import { Quote } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const [current, setCurrent] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);
  
  const handleDotClick = (index: number) => {
    setCurrent(index);
  };
  
  return (
    <section className="py-20 bg-dark-200 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-dark to-transparent opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-dark to-transparent opacity-50"></div>
      
      <div className="container-custom relative z-10">
        <motion.div 
          ref={ref}
          className="text-center max-w-3xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gold uppercase tracking-wider text-sm font-medium mb-2 inline-block">Testimonials</span>
          <h2 className="mb-4">What Our Clients Say</h2>
        </motion.div>
        
        <div className="max-w-4xl mx-auto relative">
          <Quote size={80} className="absolute top-0 left-0 text-gold/10 -translate-x-1/4 -translate-y-1/4" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center px-4"
            >
              <p className="text-xl md:text-2xl font-serif text-white leading-relaxed mb-8">
                "{testimonials[current].quote}"
              </p>
              <h4 className="font-semibold text-lg">{testimonials[current].author}</h4>
              <p className="text-gold">{testimonials[current].company}</p>
            </motion.div>
          </AnimatePresence>
          
          {/* Dot indicators */}
          <div className="flex justify-center space-x-2 mt-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all ${
                  current === index ? 'bg-gold scale-125' : 'bg-gray-500'
                }`}
                onClick={() => handleDotClick(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;