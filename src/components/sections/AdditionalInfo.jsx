import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { education, languages, interests } from '../../data/content';
import { FiBook as GraduationCap, FiMessageCircle as Languages, FiHeart as Heart } from 'react-icons/fi';

const AdditionalInfo = () => {
  return (
    <section id="additional" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Background" subtitle="Education, languages & interests" />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8 lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="text-purple-400" size={28} />
              <h3 className="text-2xl font-bold text-white">Education</h3>
            </div>
            
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id} className="relative pl-4 border-l-2 border-purple-500/30">
                  <div className="absolute w-3 h-3 bg-dark border-2 border-purple-500 rounded-full -left-[7.5px] top-1.5" />
                  <span className="text-xs font-semibold text-purple-400 block mb-1">{edu.date}</span>
                  <h4 className="text-base text-gray-200 font-medium mb-1">{edu.degree}</h4>
                  <p className="text-sm text-gray-500">{edu.institution}</p>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Languages & Interests */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-card p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Languages className="text-purple-400" size={28} />
                <h3 className="text-2xl font-bold text-white">Languages</h3>
              </div>
              <ul className="space-y-4">
                {languages.map((lang, index) => (
                  <li key={index} className="flex justify-between items-center">
                    <span className="text-gray-300 font-medium">{lang.name}</span>
                    <span className="text-xs px-3 py-1 glass rounded-full text-purple-300">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-card p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Heart className="text-purple-400" size={28} />
                <h3 className="text-2xl font-bold text-white">Interests</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest, index) => (
                  <span 
                    key={index} 
                    className="px-4 py-2 glass-card text-sm text-gray-300 hover:text-white hover:border-purple-500/50 transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AdditionalInfo;
