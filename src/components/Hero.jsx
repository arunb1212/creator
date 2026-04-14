import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 px-8 overflow-hidden">
      {/* Background Models (Placeholder using CSS gradients/shapes or Unsplash) */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-0 right-10 w-96 h-screen bg-[url('https://images.unsplash.com/photo-1512353087810-2584f4920984?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center mix-blend-luminosity filter contrast-125 brightness-75"></div>
        <div className="absolute top-20 left-20 w-80 h-[80vh] bg-[url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center mix-blend-luminosity filter grayscale"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/50"></div>
      </div>

      <div className="relative z-10 max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="inline-block px-3 py-1 mb-6 rounded-full border border-primary/50 bg-primary/10 text-primary text-xs font-semibold tracking-wider">
            THE NEXT ERA OF INFLUENCE
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-6">
            CONNECTING <br />
            <span className="text-gradient italic pr-2">CULTURE</span> AND <br />
            <span className="text-accent">BRANDS.</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
            We architect elite influencer ecosystems where raw creative energy meets strategic brand prestige. ROI isn't an afterthought—it's the foundation.
          </p>
          
          <div className="flex flex-wrap items-center gap-6">
            <button className="flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition-colors">
              Launch Campaign <ArrowUpRight className="w-5 h-5" />
            </button>
            <button className="text-white font-medium hover:text-primary transition-colors flex items-center gap-2">
              View Editorial Feed
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
