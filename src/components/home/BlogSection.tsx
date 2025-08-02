import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { blogPosts } from '../../data';
import { ArrowRight } from 'lucide-react';

const BlogSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  return (
    <section id="blog" className="section">
      <div className="container-custom">
        <motion.div 
          ref={ref}
          className="flex flex-col md:flex-row md:justify-between md:items-end mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="md:max-w-2xl mb-6 md:mb-0">
            <span className="text-gold uppercase tracking-wider text-sm font-medium mb-2 inline-block">Our Blog</span>
            <h2 className="mb-4">Insights & Perspectives</h2>
            <p className="text-gray-400">
              Stay informed with the latest trends, strategies, and insights from our team of digital marketing experts.
            </p>
          </div>
          <a 
            href="#" 
            className="inline-flex items-center text-gold hover:text-gold-200 transition-colors group"
          >
            View All Articles
            <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => {
            const [postRef, postInView] = useInView({
              triggerOnce: true,
              threshold: 0.1,
            });
            
            return (
              <motion.article
                key={post.id}
                ref={postRef}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                animate={postInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <a href="#" className="block">
                  <div className="overflow-hidden rounded-md mb-4">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div>
                    <span className="text-gold text-sm">{post.date}</span>
                    <h3 className="text-xl font-medium my-2 group-hover:text-gold transition-colors">{post.title}</h3>
                    <p className="text-gray-400 text-sm mb-3">{post.excerpt}</p>
                    <span className="text-sm text-white">By {post.author}</span>
                  </div>
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;