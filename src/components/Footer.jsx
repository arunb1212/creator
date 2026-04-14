import React from 'react';

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const footerLinks = {
  Services: ['Brands', 'Influencers', 'Case Studies', 'About Us'],
  Company: ['About Us', 'Careers', 'Press Kit', 'Contact'],
  Connect: ['Instagram', 'LinkedIn', 'Twitter / X'],
};

const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-background">
      {/* CTA Banner */}
      <div className="py-20 px-8 text-center border-b border-white/5">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 max-w-2xl mx-auto leading-tight">
          Ready to Command the{' '}
          <span className="text-gradient italic">Cultural Narrative?</span>
        </h2>
        <p className="text-gray-400 max-w-lg mx-auto mb-10 leading-relaxed">
          Limited slots available for Q4 brand partnerships. Secure your strategy call today to discuss your vision and our data.
        </p>
        <button
          id="footer-cta-btn"
          className="bg-white text-black px-10 py-4 rounded-full font-bold text-base hover:bg-gray-200 active:scale-95 transition-all inline-flex items-center gap-2"
        >
          Book a Strategy Call →
        </button>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-2 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="text-base font-display font-bold mb-4">The Kinetic Editorial</div>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            The premium destination for brands looking to dominate the digital conversation through high-impact,
            editorial-driven influencer marketing.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
              <InstagramIcon />
            </a>
            <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
              <LinkedinIcon />
            </a>
          </div>
        </div>

        {/* Dynamic Link Columns */}
        {Object.entries(footerLinks).map(([group, links]) => (
          <div key={group}>
            <h4 className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-5">{group}</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-8 pb-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8">
        <p className="text-xs text-gray-600">
          © {new Date().getFullYear()} The Kinetic Editorial. All rights reserved.
        </p>
        <div className="flex gap-6 text-xs text-gray-600">
          <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
