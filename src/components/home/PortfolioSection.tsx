import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { portfolioItems } from '../../data';
import { ExternalLink } from 'lucide-react';

const categories = ['All', ...Array.from(new Set(portfolioItems.map(item => item.category)))];

const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);
  
  return (
    <section id="portfolio" className="section relative">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/6985003/pexels-photo-6985003.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')] bg-cover bg-center opacity-5"></div>
      
      <div className="container-custom relative z-10">
        <motion.div 
          ref={ref}
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gold uppercase tracking-wider text-sm font-medium mb-2 inline-block">Our Portfolio</span>
          <h2 className="mb-4">Award-Winning Work</h2>
          <p className="text-gray-400">
            Explore our collection of successful projects that have helped brands achieve their business objectives and stand out in the digital landscape.
          </p>
        </motion.div>
        
        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-5 py-2 rounded-sm text-sm font-medium transition-all ${
                activeCategory === category 
                  ? 'bg-gold text-dark-200' 
                  : 'bg-dark-200 text-gray hover:bg-dark-300'
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => {
            const [itemRef, itemInView] = useInView({
              triggerOnce: true,
              threshold: 0.1,
            });
            
            return (
              <motion.div
                key={item.id}
                ref={itemRef}
                className="group overflow-hidden relative"
                initial={{ opacity: 0, y: 30 }}
                animate={itemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="overflow-hidden rounded-md">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-64 object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark-100/90 via-dark-100/50 to-transparent p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-gold text-sm uppercase tracking-wider mb-2">{item.category}</span>
                  <h3 className="text-xl font-medium text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{item.description}</p>
                  <a 
                    href="#" 
                    className="inline-flex items-center text-gold hover:text-gold-200 transition-colors text-sm font-medium"
                  >
                    View Case Study <ExternalLink size={14} className="ml-1" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {/* CTA */}
        <div className="text-center mt-14">
          <a href="#contact" className="btn-primary">
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;