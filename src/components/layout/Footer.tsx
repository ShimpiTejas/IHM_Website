import React from 'react';
import { Instagram, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Logo from '../common/Logo';
import { navigationItems } from '../../data';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-dark-200 pt-16 pb-8 border-t border-dark-300">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo and About */}
          <div className="space-y-6">
            <Logo />
            <p className="text-gray-400 text-sm leading-relaxed">
              Elevating brands through innovative digital strategies and creative excellence. We transform visions into impactful digital experiences.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray hover:text-gold transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray hover:text-gold transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray hover:text-gold transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-medium text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {navigationItems.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href}
                    className="text-gray-400 hover:text-gold transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h3 className="text-lg font-medium text-white mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  Digital Strategy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  Branding & Identity
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  Social Media Marketing
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  Content Creation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  SEO Optimization
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-lg font-medium text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-gold flex-shrink-0 mt-1" />
                <span className="text-gray-400 text-sm">123 Creativity Ave, Innovation District, New York, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-gold flex-shrink-0" />
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-gold flex-shrink-0" />
                <a href="mailto:info@infinatemediahub.com" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  info@infinatemediahub.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-dark-300 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Infinate Media Hub. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-gold transition-colors text-xs">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-gold transition-colors text-xs">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 hover:text-gold transition-colors text-xs">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;