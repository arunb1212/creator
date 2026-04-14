import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, LayoutGrid, CheckCircle2 } from 'lucide-react';

const DataDriven = () => {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        <div>
          <div className="inline-block px-3 py-1 mb-6 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs font-semibold tracking-wider">
            ENGINEERED FOR IMPACT
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight leading-[1.1] mb-6">
            Data-Driven <br />
            <span className="text-gradient">Influence.</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-md">
            Stop guessing. Start scaling. We merge high-fashion editorial aesthetics with rigorous performance analytics to turn influence into measurable revenue.
          </p>
          <div className="flex items-center gap-6">
            <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-semibold transition-all">
              Book a Strategy Call
            </button>
            <button className="text-white hover:text-gray-300 font-semibold transition-colors">
              View Results
            </button>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6"
        >
          <div className="aspect-[4/5] rounded-xl overflow-hidden relative mb-6">
            <img 
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop" 
              alt="Talent Avery Sterling" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <div className="text-xs text-primary font-bold tracking-widest uppercase mb-1">Curated Talent</div>
              <h3 className="text-2xl font-display font-bold">Avery Sterling</h3>
            </div>
            <div className="text-right">
              <div className="text-xl font-display font-bold">1.2M+</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest">Reach</div>
            </div>
          </div>
          <div className="flex justify-between mt-6 pt-6 border-t border-white/5">
            <div className="text-center">
              <div className="text-lg font-bold">4.8%</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wider">Eng.</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">Luxury</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wider">Niche</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">Paris</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wider">Base</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* The Industry is Broken */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="lg:pr-12">
          <h3 className="text-4xl font-display font-bold mb-2">The Industry</h3>
          <h3 className="text-4xl font-display font-bold text-[#ff4d6d] mb-6 italic">is Broken.</h3>
          <p className="text-gray-400 leading-relaxed mb-10">
            Most agencies focus on vanity metrics. We focus on the bottom line. It's time to move past the chaos of traditional influencer marketing.
          </p>

          <div className="space-y-4">
            <div className="glass-card p-6 border-l-4 border-l-[#ff4d6d]">
              <div className="flex items-center gap-3 mb-2">
                <LineChart className="w-5 h-5 text-[#ff4d6d]" />
                <h4 className="font-bold">Vague Metrics</h4>
              </div>
              <p className="text-sm text-gray-400">Likes don't pay bills. Stop investing in engagement that doesn't convert to intent.</p>
            </div>
            <div className="glass-card p-6 border-l-4 border-l-[#ff4d6d]">
              <div className="flex items-center gap-3 mb-2">
                <LayoutGrid className="w-5 h-5 text-[#ff4d6d]" />
                <h4 className="font-bold">Misaligned Talent</h4>
              </div>
              <p className="text-sm text-gray-400">Follower counts are deceptive. We find the creators whose audience actually matches your persona.</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 group relative overflow-hidden"
          >
            <div className="bg-primary/10 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle2 className="w-5 h-5 text-primary" />
            </div>
            <h4 className="text-xl font-display font-bold mb-3">Predictive Curation</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Our proprietary algorithm analyzes over 40 data points to ensure exact creator-to-product fit before we outreach.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 group relative overflow-hidden ml-0 lg:ml-12"
          >
            <div className="bg-accent/10 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
              <LineChart className="w-5 h-5 text-accent" />
            </div>
            <h4 className="text-xl font-display font-bold mb-3">Closed-Loop ROI</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Direct integration with your sales data to track every conversion from the first impression to the final checkout.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 group relative overflow-hidden ml-0 lg:ml-24"
          >
            <div className="bg-white/10 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
              <LayoutGrid className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-xl font-display font-bold mb-3">Editorial Quality</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              We don't just manage; we produce. Content that matches the prestige of a global fashion editorial.
            </p>
          </motion.div>
        </div>
      </div>
      {/* Proof in Performance */}
      <div id="casestudies" className="mt-28">
        <div className="flex justify-between items-end mb-12 gap-6">
          <h3 className="text-3xl md:text-4xl font-display font-bold leading-tight">
            The Proof in <span className="text-gradient italic">Performance.</span>
          </h3>
          <a href="#" className="text-accent text-sm font-bold flex items-center gap-1 hover:gap-3 transition-all">
            Browse All Case Studies →
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured Case Study */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop"
                alt="Case Study"
                className="w-full h-full object-cover filter brightness-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-black/30 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-accent/20 border border-accent/40 text-accent text-xs font-bold px-3 py-1 rounded-full uppercase">
                    Case Study
                  </span>
                  <span className="text-gray-400 text-xs">Digital Lifestyle</span>
                </div>
                <p className="text-2xl font-display font-bold">412% Increase in Direct Attribution</p>
              </div>
            </div>
            <div className="p-8 grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-display font-bold text-white">14M+</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Impressions</div>
              </div>
              <div>
                <div className="text-2xl font-display font-bold text-accent">8.2%</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Click Through</div>
              </div>
            </div>
          </motion.div>

          {/* Secondary Case Studies */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl flex-1"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-accent/10 p-3 rounded-xl">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg mb-2">Scaling Modern Skincare</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    We took a local skincare brand revenue from $120K/yr to $1.6M/yr through a influencer-led campaign over 5 months using hyper-local targeting.
                  </p>
                </div>
              </div>
              <div className="h-px bg-white/5 mb-6"></div>
              <div className="flex gap-8">
                <div>
                  <div className="text-xl font-bold text-primary">98%</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Brand Affinity Rate</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-accent">24h</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Campaign Setup</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 rounded-2xl flex items-center gap-6"
            >
              <div className="text-5xl font-display font-bold text-accent leading-none">+4x</div>
              <div>
                <h4 className="font-display font-bold mb-1">Average Brand ROI</h4>
                <p className="text-sm text-gray-400">Across all active brand partnerships in the last 12 months.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataDriven;
