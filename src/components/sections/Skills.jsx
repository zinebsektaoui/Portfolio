import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { skills } from '../../data/content';
import { FiCode as Code2, FiDatabase as Database, FiLayout as Layout, FiTool as Wrench } from 'react-icons/fi';

const SkillCategory = ({ title, items, icon: Icon, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-6 flex flex-col items-center text-center group"
    >
      <div className="w-14 h-14 rounded-full bg-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-purple-500/30">
        <Icon size={28} className="text-purple-400 group-hover:text-purple-300" />
      </div>
      <h3 className="text-xl font-semibold mb-4 text-white">{title}</h3>
      <div className="flex flex-wrap justify-center gap-2">
        {items.map((skill, index) => (
          <span 
            key={index} 
            className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-full text-gray-300 hover:text-white hover:bg-purple-500/20 hover:border-purple-500/50 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 relative z-10 bg-black/20">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="My Skills" subtitle="Technologies I work with" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          <SkillCategory title="Languages" items={skills.languages} icon={Code2} delay={0.1} />
          <SkillCategory title="Frameworks" items={skills.frameworks} icon={Layout} delay={0.2} />
          <SkillCategory title="Databases" items={skills.databases} icon={Database} delay={0.3} />
          <SkillCategory title="Tools" items={skills.tools} icon={Wrench} delay={0.4} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
