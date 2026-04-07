import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { FiMail as Mail, FiMapPin as MapPin, FiSend as Send } from 'react-icons/fi';
import { personalInfo } from '../../data/content';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Get In Touch" subtitle="Have a project in mind or just want to say hi?" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
          
          {/* Contact Info */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">Let's build something together!</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              I'm always open to new opportunities, freelance work, or just a friendly chat about tech. Feel free to reach out.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-purple-400">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email Me</p>
                  <a href={`mailto:${personalInfo.email}`} className="text-white hover:text-purple-400 transition-colors font-medium">
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-purple-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-white font-medium">{personalInfo.location}</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm text-gray-400 font-medium pl-1">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm text-gray-400 font-medium pl-1">Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-sm text-gray-400 font-medium pl-1">Message</label>
              <textarea 
                rows="5"
                placeholder="How can I help you?" 
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
              />
            </div>
            
            <button 
              type="submit"
              className="group w-full glass hover:bg-purple-600 hover:border-purple-500 text-white font-medium py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(139,92,246,0.1)] hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] mt-2 flex items-center justify-center gap-2"
            >
              Send Message
              <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
