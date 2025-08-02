import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { teamMembers } from '../../data';
import { Linkedin, Twitter, Instagram } from 'lucide-react';

const TeamSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  return (
    <section id="team" className="section">
      <div className="container-custom">
        <motion.div 
          ref={ref}
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gold uppercase tracking-wider text-sm font-medium mb-2 inline-block">Meet Our Team</span>
          <h2 className="mb-4">The Creative Minds Behind Our Success</h2>
          <p className="text-gray-400">
            Our talented team of experts brings together diverse skills and perspectives to deliver exceptional results for our clients.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => {
            const [memberRef, memberInView] = useInView({
              triggerOnce: true,
              threshold: 0.1,
            });
            
            return (
              <motion.div
                key={member.id}
                ref={memberRef}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                animate={memberInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative overflow-hidden rounded-md mb-4">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-80 object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Social Links */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-center space-x-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    {member.socialLinks?.linkedin && (
                      <a 
                        href={member.socialLinks.linkedin} 
                        className="w-8 h-8 rounded-full bg-dark-200 flex items-center justify-center text-gold hover:bg-gold hover:text-dark-200 transition-colors"
                      >
                        <Linkedin size={16} />
                      </a>
                    )}
                    {member.socialLinks?.twitter && (
                      <a 
                        href={member.socialLinks.twitter} 
                        className="w-8 h-8 rounded-full bg-dark-200 flex items-center justify-center text-gold hover:bg-gold hover:text-dark-200 transition-colors"
                      >
                        <Twitter size={16} />
                      </a>
                    )}
                    {member.socialLinks?.instagram && (
                      <a 
                        href={member.socialLinks.instagram} 
                        className="w-8 h-8 rounded-full bg-dark-200 flex items-center justify-center text-gold hover:bg-gold hover:text-dark-200 transition-colors"
                      >
                        <Instagram size={16} />
                      </a>
                    )}
                  </div>
                </div>
                
                <h3 className="text-lg font-medium mb-1">{member.name}</h3>
                <p className="text-gold text-sm mb-2">{member.position}</p>
                <p className="text-gray-400 text-sm">{member.bio}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;