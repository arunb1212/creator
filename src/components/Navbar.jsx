import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-background/80 backdrop-blur-md border-b border-white/5"
    >
      <div className="text-xl font-display font-bold tracking-tight">
        The Kinetic Editorial
      </div>
      
      <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
        <a href="#brands" className="hover:text-white transition-colors">Brands</a>
        <a href="#influencers" className="hover:text-white transition-colors">Influencers</a>
        <a href="#casestudies" className="hover:text-white transition-colors">Case Studies</a>
        <a href="#about" className="hover:text-white transition-colors">About</a>
      </div>

      <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
        Get Started
      </button>
    </motion.nav>
  );
};

export default Navbar;
