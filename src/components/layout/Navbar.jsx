import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 glass-card mx-auto max-w-7xl inset-x-0 mt-4 px-6 py-4 flex justify-between items-center"
      style={{ width: 'calc(100% - 2rem)' }}
    >
      <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-800">
        Zineb Sektaoui
      </div>
      <div className="hidden md:flex space-x-6">
        {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-gray-300 hover:text-purple-400 transition-colors"
          >
            {item}
          </a>
        ))}
      </div>
      {/* Mobile menu could be added here */}
    </motion.nav>
  );
};

export default Navbar;
