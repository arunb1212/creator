import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const portraits = [
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop"
];

const CuratedTalent = () => {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto border-t border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <div className="text-accent text-xs font-bold tracking-widest uppercase mb-4">The Elite Collective</div>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
            CURATED <span className="italic font-light">TALENT.</span>
          </h2>
        </div>
        
        <div className="flex gap-4">
          <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-32">
        {portraits.map((src, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="aspect-[3/4] rounded-2xl overflow-hidden group relative"
          >
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay"></div>
            <img 
              src={src} 
              alt={`Talent ${idx + 1}`} 
              className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
            />
          </motion.div>
        ))}
      </div>

      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
          LATEST <span className="text-accent">CAMPAIGNS.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="group cursor-pointer"
        >
          <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-card">
            <div className="absolute top-4 left-4 z-10 bg-primary px-3 py-1 text-xs font-bold rounded-full">FEATURED</div>
            <img 
              src="https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=800&auto=format&fit=crop" 
              alt="Car Campaign"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          </div>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-2xl font-display font-bold mb-2 uppercase">Project: Neon Drift</h3>
              <p className="text-gray-400 text-sm max-w-sm mb-4 leading-relaxed">
                A global launch for Nexus Automotive, pairing 12 high-fashion creators with the debut of the EV-7 concept. Resulted in 45M impressions.
              </p>
              <div className="flex items-center gap-2 text-accent text-sm font-bold uppercase transition-transform group-hover:translate-x-2">
                View Case Study <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
            <div className="text-accent font-display font-bold text-xl">2024</div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="group cursor-pointer md:mt-24"
        >
          <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-card border border-white/5">
            <img 
              src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop" 
              alt="Sneaker Campaign"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
          </div>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-2xl font-display font-bold mb-2 uppercase">Aura Sneaker Drop</h3>
              <p className="text-gray-400 text-sm max-w-sm mb-4 leading-relaxed">
                Coordinating a 48-hour "Blackout" campaign across Instagram and TikTok for Solstice Footwear. Sold out entire limited-run inventory in 4 hours.
              </p>
              <div className="flex items-center gap-2 text-accent text-sm font-bold uppercase transition-transform group-hover:translate-x-2">
                View Case Study <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
            <div className="text-accent font-display font-bold text-xl">2023</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CuratedTalent;
