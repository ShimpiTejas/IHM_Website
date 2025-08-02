import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, CheckCircle2 } from 'lucide-react';

const ContactSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would send the form data to a server
    setTimeout(() => {
      setIsSubmitted(true);
      setFormState({
        name: '',
        email: '',
        company: '',
        service: '',
        message: '',
      });
      
      // Reset form state after a few seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1000);
  };
  
  return (
    <section id="contact" className="section bg-dark-100 relative">
      {/* Background elements */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
      
      <div className="container-custom relative z-10">
        <motion.div 
          ref={ref}
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gold uppercase tracking-wider text-sm font-medium mb-2 inline-block">Contact Us</span>
          <h2 className="mb-4">Let's Start a Conversation</h2>
          <p className="text-gray-400">
            Ready to elevate your digital presence? Get in touch today to discuss how we can help you achieve your marketing goals.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div 
            className="lg:col-span-2 bg-dark-200 p-8 rounded-md"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-xl font-medium mb-6">Get in Touch</h3>
            <p className="text-gray-400 mb-8">
              Have a question or want to discuss a project? Fill out the form or contact us directly using the information below.
            </p>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-gold font-medium mb-1">Email</h4>
                <a href="mailto:info@infinatemediahub.com" className="text-gray-300 hover:text-gold transition-colors">
                  info@infinatemediahub.com
                </a>
              </div>
              
              <div>
                <h4 className="text-gold font-medium mb-1">Phone</h4>
                <a href="tel:+15551234567" className="text-gray-300 hover:text-gold transition-colors">
                  +1 (555) 123-4567
                </a>
              </div>
              
              <div>
                <h4 className="text-gold font-medium mb-1">Address</h4>
                <address className="text-gray-300 not-italic">
                  123 Creativity Ave,<br />
                  Innovation District,<br />
                  New York, NY 10001
                </address>
              </div>
              
              <div>
                <h4 className="text-gold font-medium mb-1">Working Hours</h4>
                <p className="text-gray-300">
                  Monday - Friday: 9AM - 6PM
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-white mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="w-full py-3 px-4 bg-dark-200 border border-dark-300 focus:border-gold text-white rounded-md outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-white mb-2">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="w-full py-3 px-4 bg-dark-200 border border-dark-300 focus:border-gold text-white rounded-md outline-none transition-colors"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company" className="block text-white mb-2">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formState.company}
                    onChange={handleChange}
                    className="w-full py-3 px-4 bg-dark-200 border border-dark-300 focus:border-gold text-white rounded-md outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-white mb-2">Service Required</label>
                  <select
                    id="service"
                    name="service"
                    value={formState.service}
                    onChange={handleChange}
                    className="w-full py-3 px-4 bg-dark-200 border border-dark-300 focus:border-gold text-white rounded-md outline-none transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="Digital Strategy">Digital Strategy</option>
                    <option value="Branding & Identity">Branding & Identity</option>
                    <option value="Social Media Marketing">Social Media Marketing</option>
                    <option value="SEO Optimization">SEO Optimization</option>
                    <option value="Content Creation">Content Creation</option>
                    <option value="Web Development">Web Development</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-white mb-2">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formState.message}
                  onChange={handleChange}
                  required
                  className="w-full py-3 px-4 bg-dark-200 border border-dark-300 focus:border-gold text-white rounded-md outline-none transition-colors resize-none"
                ></textarea>
              </div>
              
              <div>
                <motion.button
                  type="submit"
                  className="btn-primary w-full justify-center py-4"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: isSubmitted ? 0 : 1 }}
                  disabled={isSubmitted}
                >
                  Send Message <Send size={16} className="ml-2" />
                </motion.button>
                
                {isSubmitted && (
                  <motion.div 
                    className="flex items-center justify-center text-center space-x-2 text-white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CheckCircle2 size={20} className="text-gold" />
                    <span>Thank you! Your message has been sent successfully.</span>
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;