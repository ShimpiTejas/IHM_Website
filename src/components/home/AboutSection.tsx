import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle2 } from 'lucide-react';

const AboutSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const benefits = [
    'Strategic approach to digital marketing',
    'Data-driven decision making',
    'Creative excellence and innovation',
    'Results-focused methodologies',
    'Transparent communication',
    'Continuous optimization'
  ];
  
  return (
    <section id="about" className="section bg-dark-200 relative">
      {/* Gold accent line */}
      <div className="absolute left-0 top-0 w-1 h-24 bg-gold"></div>
      
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            ref={ref}
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="rounded-md overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="About Infinate Media Hub" 
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-dark-100 p-6 rounded-md border border-gold/20 max-w-xs">
              <p className="text-4xl font-serif font-bold text-gold mb-2">10+</p>
              <p className="text-white">Years of excellence in digital marketing innovation and strategy.</p>
            </div>
          </motion.div>
          
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-gold uppercase tracking-wider text-sm font-medium mb-2 inline-block">About Us</span>
            <h2 className="mb-6">
              Transforming Digital Landscapes Since 2015
            </h2>
            <p className="text-gray-300 mb-6">
              Infinate Media Hub was founded with a singular vision: to help brands thrive in an ever-evolving digital world. We combine strategic thinking with creative excellence to deliver marketing solutions that drive meaningful results.
            </p>
            <p className="text-gray-300 mb-8">
              Our team of digital experts works collaboratively to understand your unique challenges and opportunities, crafting tailored strategies that align with your business objectives and resonate with your target audience.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle2 size={18} className="text-gold mr-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>
            
            <a href="#contact" className="btn-primary">
              Work With Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;