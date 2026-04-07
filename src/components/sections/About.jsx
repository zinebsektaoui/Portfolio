import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { personalInfo } from '../../data/content';

const About = () => {
  return (
    <section id="about" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="About Me" subtitle="Get to know me better" />
        
        <div className="flex flex-col md:flex-row items-center gap-12 mt-12">
          {/* Avatar or Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-64 h-64 md:w-80 md:h-80 rounded-full glass flex items-center justify-center p-2 relative"
          >
            <div className="absolute inset-0 rounded-full border-2 border-purple-500/50 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-2 rounded-full border border-purple-300/30 animate-[spin_15s_linear_infinite_reverse]" />
            <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-600/20 to-black overflow-hidden flex items-center justify-center">
               <span className="text-6xl text-purple-300/50 font-bold tracking-tighter">ZS</span>
            </div>
          </motion.div>

          {/* About Text */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="glass-card p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl group-hover:bg-purple-600/20 transition-all" />
              
              <h3 className="text-2xl font-semibold mb-4 text-white">Who am I?</h3>
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                {personalInfo.about}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10">
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="font-medium text-white">{personalInfo.location}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <a href={`mailto:${personalInfo.email}`} className="font-medium text-purple-400 hover:text-purple-300 transition-colors">
                    {personalInfo.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
