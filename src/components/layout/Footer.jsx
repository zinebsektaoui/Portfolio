import React from 'react';
import { FiGithub as Github, FiLinkedin as Linkedin, FiMail as Mail } from 'react-icons/fi';
import { personalInfo } from '../../data/content';

const Footer = () => {
  return (
    <footer className="w-full py-8 mt-20 border-t border-white/10 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-400 mb-4 md:mb-0">
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
        <div className="flex space-x-6 text-gray-400">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors">
            <Github size={24} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors">
            <Linkedin size={24} />
          </a>
          <a href={`mailto:${personalInfo.email}`} className="hover:text-purple-400 transition-colors">
            <Mail size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
