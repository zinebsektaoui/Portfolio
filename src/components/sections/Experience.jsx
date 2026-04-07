import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { experiences } from '../../data/content';

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Experience" subtitle="My professional journey & internships" />
        
        <div className="relative border-l-2 border-purple-500/30 ml-3 md:ml-6 mt-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="mb-12 relative pl-8 md:pl-12"
            >
              <div className="absolute w-6 h-6 bg-dark border-2 border-purple-500 rounded-full -left-[13px] top-1 z-10 shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
              
              <div className="glass-card p-6 md:p-8 hover:border-purple-500/50 group">
                <span className="text-sm font-medium text-purple-400 mb-2 block tracking-wider">
                  {exp.date}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                  {exp.title}
                </h3>
                <h4 className="text-lg text-gray-400 mb-4">{exp.company}</h4>
                
                <p className="text-gray-300 mb-4">
                  {exp.description}
                </p>
                
                <ul className="space-y-2">
                  {exp.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-400">
                      <span className="text-purple-500 mr-2 mt-1">▹</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
