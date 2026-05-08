import React from 'react';
import { motion } from 'framer-motion';

const Integrations = () => {
  const tools = [
    "HubSpot", "Slack", "Stripe", "Notion", "Google Analytics", "Salesforce", "Zapier", "Intercom", "Segment", "Mixpanel"
  ];

  return (
    <section className="py-24 bg-slate-950/50 border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-slate-500 mb-2">Seamlessly Integrated With</p>
        <h3 className="text-2xl text-white">Your Entire Tech Stack</h3>
      </div>

      <div className="flex relative">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center whitespace-nowrap"
        >
          {[...tools, ...tools].map((tool, i) => (
            <div 
              key={i} 
              className="px-8 py-4 glass-card border-white/5 flex items-center justify-center min-w-[200px]"
            >
              <span className="text-xl font-display font-bold text-slate-400 hover:text-primary transition-colors cursor-default">
                {tool}
              </span>
            </div>
          ))}
        </motion.div>
        
        {/* Gradient Overlays for Fade Effect */}
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-slate-950 to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-slate-950 to-transparent z-10"></div>
      </div>

      <div className="container mx-auto px-6 mt-16 text-center">
        <p className="text-slate-400 max-w-2xl mx-auto">
          We don't just add tools; we optimize your existing infrastructure to ensure clean data flow and actionable insights across your entire organization.
        </p>
      </div>
    </section>
  );
};

export default Integrations;
