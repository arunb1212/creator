import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Flame,
  DollarSign,
  FileWarning,
  ArrowUpRight,
  CheckCircle,
  Monitor,
  FileText,
} from 'lucide-react';

const painPoints = [
  {
    icon: <Flame className="w-5 h-5 text-[#ff4d6d]" />,
    title: 'Creator Burnout',
    desc: 'Inconsistent strategy means constant posting to get nowhere. Our structured planning frees up 5+ hours per week.',
    color: 'border-l-[#ff4d6d] bg-[#ff4d6d]/5',
  },
  {
    icon: <DollarSign className="w-5 h-5 text-accent" />,
    title: 'Inconsistent Income',
    desc: 'It takes the guile of a seasoned and time-proven creator to make deals that sustain. Let us handle that for you.',
    color: 'border-l-accent bg-accent/5',
  },
  {
    icon: <FileWarning className="w-5 h-5 text-primary" />,
    title: 'Contract Chaos',
    desc: 'Bad contract terms. Poor disclosure requirements. Vague deliverables. We protect your creative assets.',
    color: 'border-l-primary bg-primary/5',
  },
];

const CareerAmplified = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    platform: '',
    followers: '',
    focus: '',
    message: '',
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <section id="influencers" className="py-24 px-8 max-w-7xl mx-auto border-t border-white/5">
      {/* ─── HERO BLOCK ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-block px-3 py-1 mb-6 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase">
            Creator Partnership
          </div>
          <h2 className="text-5xl md:text-7xl font-display font-bold leading-[0.95] tracking-tighter mb-6">
            YOUR <br />
            CAREER, <br />
            <span className="text-gradient italic">AMPLIFIED.</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-md mb-10">
            Stop chasing deals and start building a legacy. We handle the paperwork, the chasing, and the chaos — you focus on the craft.
          </p>
          <div className="flex flex-wrap gap-5">
            <button
              id="apply-to-roster"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(168,85,247,0.5)]"
            >
              Apply to the Roster
            </button>
            <button className="text-white font-semibold hover:text-accent transition-colors flex items-center gap-2">
              View Influencer Stories <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[3/4] rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=800&auto=format&fit=crop"
              alt="Creator"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent rounded-2xl"></div>
          </div>
          {/* Floating stat badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="absolute -bottom-6 -left-6 glass-card px-6 py-4 rounded-2xl shadow-xl border border-white/10"
          >
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Average Creator</p>
            <p className="text-2xl font-display font-bold text-accent">+$42K</p>
            <p className="text-xs text-gray-400">Annual income lift</p>
          </motion.div>
        </motion.div>
      </div>

      {/* ─── BEING A CREATOR IS HARD ─── */}
      <div className="mb-24">
        <h3 className="text-3xl md:text-4xl font-display font-bold text-center mb-2">
          BEING A CREATOR IS HARD.
        </h3>
        <p className="text-center text-gray-500 italic text-sm mb-14">
          "The Creator path often feels like an endless cycle of administrative nightmares and creative action time."
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {painPoints.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-8 border-l-4 ${p.color} rounded-2xl`}
            >
              <div className="mb-4">{p.icon}</div>
              <h4 className="text-lg font-display font-bold mb-3">{p.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ─── THE EDITORIAL EDGE ─── */}
      <div className="mb-24">
        <h3 className="text-3xl md:text-4xl font-display font-bold mb-12">
          THE EDITORIAL EDGE
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Career Architecture */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-1 md:col-span-5 glass-card p-8 rounded-2xl relative overflow-hidden"
          >
            <div className="text-xs text-accent font-bold tracking-widest uppercase mb-4">Services</div>
            <h4 className="text-xl font-display font-bold mb-3">Career Architecture &amp; Growth</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              No more guessing. We build focused, data-driven roadmaps from "Aspiring" to "Industry Icon."
            </p>
            <div className="aspect-video rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=600&auto=format&fit=crop"
                alt="Workspace"
                className="w-full h-full object-cover filter brightness-75"
              />
            </div>
            <div className="flex gap-6 mt-6">
              <div>
                <div className="text-xl font-display font-bold text-white">Guaranteed</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Deals</div>
              </div>
              <div>
                <div className="text-xl font-display font-bold text-white">Exclusively</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Managed</div>
              </div>
            </div>
          </motion.div>

          {/* Premium Brand Partnerships */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="col-span-1 md:col-span-7 glass-card p-8 rounded-2xl relative overflow-hidden group"
          >
            <div className="text-xs text-primary font-bold tracking-widest uppercase mb-4">Services</div>
            <h4 className="text-xl font-display font-bold mb-3">PREMIUM BRAND PARTNERSHIPS</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Access to our established network of over 600 brands. We represent the talent the brands you care about want to work with.
            </p>
            <div className="aspect-video rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=700&auto=format&fit=crop"
                alt="Brand Partnership"
                className="w-full h-full object-cover filter brightness-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent rounded-xl"></div>
            </div>
          </motion.div>

          {/* No More Paperwork */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="col-span-1 md:col-span-6 glass-card p-8 rounded-2xl flex gap-6 items-start"
          >
            <div className="bg-white/5 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
              <FileText className="w-5 h-5 text-gray-300" />
            </div>
            <div>
              <div className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-2">Services</div>
              <h4 className="text-lg font-display font-bold mb-2">No More Paperwork</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Our dedicated contracts team handles contract negotiations, legal compliance, claiming tax, and invoice management — everything, end to end.
              </p>
            </div>
          </motion.div>

          {/* Custom Media Kits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="col-span-1 md:col-span-6 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/20 p-8 flex flex-col justify-between"
          >
            <div>
              <div className="text-xs text-primary font-bold tracking-widest uppercase mb-2">Services</div>
              <h4 className="text-xl font-display font-bold mb-1 text-white">CUSTOM MEDIA KITS</h4>
              <p className="text-sm text-gray-300 leading-relaxed mt-3 mb-6">
                Bespoke, editorial-grade media kits that position you as a premium brand partner from the first impression.
              </p>
            </div>
            <button className="bg-white text-black px-6 py-3 rounded-full text-sm font-bold hover:bg-gray-200 transition-colors w-fit flex items-center gap-2">
              See Example <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* ─── CREATOR STATS ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-y border-white/5 mb-24"
      >
        {[
          { val: '$4M+', label: 'Brand deals secured for creators' },
          { val: '85%', label: 'Revenue increase avg.' },
          { val: '12', label: 'Optimal brand partners' },
          { val: '24/7', label: 'Access to dedicated manager' },
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-4xl md:text-5xl font-display font-bold text-accent mb-2">{stat.val}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider leading-relaxed">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* ─── READY TO LEVEL UP FORM ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
            READY TO <br />
            LEVEL UP?
          </h3>
          <p className="text-gray-400 leading-relaxed mb-10 max-w-md">
            We are highly selective. Your joining will require meeting and exceeding our professional and production ambition. Apply now to discuss what a collaboration looks like.
          </p>
          <ul className="space-y-5">
            {[
              'Invite-Only Webinar Invitations',
              'Priority Strategy 1:1 Call',
              'Official Onboarding',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm font-semibold">
                <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <motion.form
          id="creator-apply-form"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 rounded-2xl space-y-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider block mb-2">Full Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                placeholder="Your name"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-primary/60 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider block mb-2">Email</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                placeholder="your@email.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-primary/60 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider block mb-2">Primary Platform</label>
            <select
              name="platform"
              value={formData.platform}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-primary/60 transition-colors"
            >
              <option value="" disabled className="bg-[#0b0c10]">Select your platform</option>
              <option value="instagram" className="bg-[#0b0c10]">Instagram</option>
              <option value="tiktok" className="bg-[#0b0c10]">TikTok</option>
              <option value="youtube" className="bg-[#0b0c10]">YouTube</option>
              <option value="twitter" className="bg-[#0b0c10]">X / Twitter</option>
              <option value="linkedin" className="bg-[#0b0c10]">LinkedIn</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider block mb-2">Follower Count</label>
            <select
              name="followers"
              value={formData.followers}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-primary/60 transition-colors"
            >
              <option value="" disabled className="bg-[#0b0c10]">Select your following range</option>
              <option value="10k-50k" className="bg-[#0b0c10]">10K – 50K</option>
              <option value="50k-250k" className="bg-[#0b0c10]">50K – 250K</option>
              <option value="250k-1m" className="bg-[#0b0c10]">250K – 1M</option>
              <option value="1m+" className="bg-[#0b0c10]">1M+</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider block mb-2">Tell us about your craft</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Share your niche, style, and what makes you stand out..."
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-primary/60 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-accent py-4 rounded-xl font-bold text-white text-base hover:opacity-90 active:scale-95 transition-all shadow-[0_0_25px_rgba(168,85,247,0.4)]"
          >
            Submit Application
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default CareerAmplified;
