import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { projects } from '../../data/content';
import { FiExternalLink as ExternalLink, FiGithub as Github } from 'react-icons/fi';

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 relative z-10 bg-black/20">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Projects" subtitle="Some of my recent work" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card group overflow-hidden flex flex-col h-full"
            >
              {/* Project Image Placeholder - using gradient */}
              <div className="h-48 w-full bg-gradient-to-br from-purple-900/40 to-black relative overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                 <h3 className="text-3xl font-bold text-white/50 tracking-widest">{project.title.substring(0, 2).toUpperCase()}</h3>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-3">
                    <a href={project.githubUrl} className="text-gray-400 hover:text-white transition-colors">
                      <Github size={20} />
                    </a>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-6 flex-1 text-sm md:text-base">
                  {project.description}
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Features:</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {project.features.slice(0,4).map((feature, i) => (
                      <li key={i} className="text-xs text-gray-500 flex items-center">
                        <div className="w-1 h-1 rounded-full bg-purple-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="text-xs font-medium text-purple-300">
                      #{tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
