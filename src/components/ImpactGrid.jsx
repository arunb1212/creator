import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, ShieldCheck, Target, Globe2 } from 'lucide-react';

const ImpactGrid = () => {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-display font-bold mb-16 tracking-tight"
      >
        ENGINEERED FOR <span className="text-primary">IMPACT.</span>
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Large Card 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="col-span-1 md:col-span-7 glass-card p-10 relative overflow-hidden group"
        >
          <div className="bg-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-accent/20">
            <BarChart3 className="w-6 h-6 text-accent" />
          </div>
          <h3 className="text-2xl font-display font-bold mb-4">UNCOMPROMISING ROI</h3>
          <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
            We skip the vanity metrics. Our "Stat-Hero" framework tracks real conversions, sentiment shifts, and long-tail brand equity through proprietary attribution modeling.
          </p>
          
          <div className="flex gap-12">
            <div>
              <div className="text-4xl text-accent font-bold font-display mb-1">14.2%</div>
              <div className="text-xs text-gray-500 font-semibold tracking-wider uppercase">Avg. Conversion Lift</div>
            </div>
            <div>
              <div className="text-4xl text-primary font-bold font-display mb-1">3.5M+</div>
              <div className="text-xs text-gray-500 font-semibold tracking-wider uppercase">Verified Reach</div>
            </div>
          </div>
          
          {/* Abstract background element */}
          <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4 group-hover:scale-110 transition-transform duration-700">
            <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
          </div>
        </motion.div>

        {/* Small Card 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="col-span-1 md:col-span-5 glass-card p-10 flex flex-col justify-between"
        >
          <div>
            <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-primary/20">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-4">RADICAL CLARITY</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Full transparency on talent fees, platform margins, and audience authenticity. No hidden markups.
            </p>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm font-medium">
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              Real-time Dashboard Access
            </div>
            <div className="flex items-center gap-3 text-sm font-medium">
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              Audit-ready Campaign Data
            </div>
          </div>
        </motion.div>

        {/* Small Card 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="col-span-1 md:col-span-5 glass-card p-10"
        >
          <div className="bg-[#ff4d6d]/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-[#ff4d6d]/20">
            <Target className="w-6 h-6 text-[#ff4d6d]" />
          </div>
          <h3 className="text-2xl font-display font-bold mb-4">CULTURAL PRECISION</h3>
          <p className="text-gray-400 leading-relaxed">
            We don't just find followers; we find the voices that define subcultures. Our selection process is part data, part editorial instinct.
          </p>
        </motion.div>

        {/* Large Card 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="col-span-1 md:col-span-7 glass-card p-10 relative overflow-hidden group"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-display font-bold mb-4 uppercase mt-10">A GLOBAL VANTAGE</h3>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Managing campaigns across 12 territories with hyper-localized strategies that respect regional nuances.
            </p>
          </div>
          
          {/* Abstract Globe Icon */}
          <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-20 group-hover:rotate-12 transition-transform duration-700">
            <Globe2 className="w-40 h-40" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactGrid;
