import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const MotionNarrative = () => {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto border-t border-white/5">
      <div className="mb-12">
        <div className="text-accent text-xs font-bold tracking-widest uppercase mb-4">Proven Performance</div>
        <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight leading-[1]">
          Impact through <br />
          <span className="text-gradient italic">Motion & Narrative.</span>
        </h2>
        <p className="text-gray-400 max-w-xl mt-6 leading-relaxed">
          We bridge the gap between high-fashion editorial prestige and the raw energy of social media. Explore our most successful collaborations across the digital landscape.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Large Feature Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="col-span-1 md:col-span-8 relative aspect-[16/10] rounded-2xl overflow-hidden group cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop" 
            alt="Neon Ethereal x Chroma" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter group-hover:brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-transparent"></div>
          
          <div className="absolute bottom-10 left-10 right-10">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-accent text-black text-xs font-bold px-2 py-1 rounded-sm uppercase">Trending</span>
              <span className="text-white/80 text-sm font-medium">Luxury Apparel</span>
            </div>
            <h3 className="text-3xl font-display font-bold mb-6">Neon Ethereal x Chroma</h3>
            
            <div className="flex gap-8">
              <div>
                <div className="text-3xl text-accent font-display font-bold">2.5M</div>
                <div className="text-xs text-gray-300 uppercase tracking-wider font-semibold">Impressions</div>
              </div>
              <div>
                <div className="text-3xl text-white font-display font-bold">15%</div>
                <div className="text-xs text-gray-300 uppercase tracking-wider font-semibold">Engagement Rate</div>
              </div>
              <div>
                <div className="text-3xl text-accent font-display font-bold">+420%</div>
                <div className="text-xs text-gray-300 uppercase tracking-wider font-semibold">ROI Increase</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Vertical Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="col-span-1 md:col-span-4 relative aspect-[6/10] md:aspect-auto rounded-2xl overflow-hidden group cursor-pointer border border-white/5"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#ffd1df] to-[#ffb6c1] opacity-20 group-hover:opacity-30 transition-opacity"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent opacity-50"></div>
          
          <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-background/90 to-transparent z-10">
            <div className="text-white/60 text-xs font-bold tracking-widest uppercase mb-2">Beauty & Glow</div>
            <h3 className="text-xl font-display font-bold mb-6">The Glass Skin Initiative</h3>
            
            <div className="glass-card p-4 rounded-xl mb-3">
              <div className="text-2xl text-accent font-display font-bold">890K</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Organic Reach</div>
            </div>
            <div className="glass-card p-4 rounded-xl">
              <div className="text-2xl text-primary font-display font-bold">12.4%</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Share Velocity</div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Cards */}
        {[
          {
            title: "Nexus Ecosystem Launch",
            desc: "Reimagining lifestyle tech for the digital native generation through strategic influencer seeding.",
            stat: "1.2M",
            statLabel: "Views",
            img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop"
          },
          {
            title: "Peak Performance Series",
            desc: "A 30-day challenge that moved the needle for global sportswear engagement.",
            stat: "4.8%",
            statLabel: "Conv. Rate",
            img: "https://images.unsplash.com/photo-1517344933923-d34e3fa31be7?q=80&w=600&auto=format&fit=crop"
          },
          {
            title: "Minimalist Living",
            desc: "High-end spatial design meets daily influencer storytelling.",
            stat: "250K",
            statLabel: "Saves",
            img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop"
          }
        ].map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + (idx * 0.1) }}
            className="col-span-1 md:col-span-4 relative aspect-square rounded-2xl overflow-hidden group cursor-pointer"
          >
            <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover filter brightness-50 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-black/50 to-transparent"></div>
            
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="text-lg font-display font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-xs mb-4 line-clamp-2 leading-relaxed">{item.desc}</p>
              
              <div className="flex justify-between items-end">
                <div>
                  <div className="text-xl text-primary font-display font-bold">{item.stat}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">{item.statLabel}</div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Hero Stats Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-16 rounded-3xl bg-gradient-to-r from-card to-[#1a1423] border border-white/5 p-12 lg:p-20 flex flex-col md:flex-row justify-around items-center text-center gap-10"
      >
        <div>
          <div className="text-5xl md:text-7xl font-display font-bold text-accent mb-2">50M+</div>
          <div className="text-sm text-gray-400 tracking-[0.2em] uppercase font-semibold">Combined Reach</div>
        </div>
        <div>
          <div className="text-5xl md:text-7xl font-display font-bold text-primary mb-2">120</div>
          <div className="text-sm text-gray-400 tracking-[0.2em] uppercase font-semibold">Brand Partners</div>
        </div>
        <div>
          <div className="text-5xl md:text-7xl font-display font-bold text-accent mb-2">94%</div>
          <div className="text-sm text-gray-400 tracking-[0.2em] uppercase font-semibold">Retention Rate</div>
        </div>
      </motion.div>
    </section>
  );
};

export default MotionNarrative;
