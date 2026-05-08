import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp, BarChart3, Globe } from 'lucide-react';

const CaseCard = ({ title, company, metrics, color, image }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="glass-card group overflow-hidden flex flex-col h-full"
  >
    <div className="h-64 bg-slate-900 relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br from-${color}-500/20 to-transparent z-10`}></div>
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>
      
      {/* Abstract Visualization */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className={`w-40 h-40 border border-${color}-400/30 rounded-full border-dashed`}
        ></motion.div>
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className={`absolute w-60 h-60 border border-${color}-400/10 rounded-full`}
        ></motion.div>
      </div>

      <div className="absolute bottom-6 left-6 z-20">
        <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">{company}</h4>
        <h3 className="text-2xl font-display text-white">{title}</h3>
      </div>
    </div>

    <div className="p-8 flex-grow flex flex-col">
      <div className="grid grid-cols-2 gap-6 mb-8">
        {metrics.map((m, i) => (
          <div key={i}>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">{m.label}</p>
            <p className={`text-2xl font-bold text-${color}-400`}>{m.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-6 border-t border-white/5 flex justify-between items-center group-hover:border-primary/30 transition-colors">
        <span className="text-sm font-medium text-slate-400">View Full Case Study</span>
        <div className={`w-10 h-10 rounded-full bg-${color}-500/10 flex items-center justify-center group-hover:bg-${color}-400 group-hover:text-slate-900 transition-all`}>
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </div>
    </div>
  </motion.div>
);

const CaseStudies = () => {
  const cases = [
    {
      company: "DataFlow AI",
      title: "Dominating the Enterprise AI Market",
      metrics: [
        { label: "Organic Traffic", value: "+240%" },
        { label: "Lead Gen", value: "3.2X" }
      ],
      color: "blue"
    },
    {
      company: "SecureLink",
      title: "Zero to $10M ARR in 18 Months",
      metrics: [
        { label: "Conversion Rate", value: "+180%" },
        { label: "CAC", value: "-45%" }
      ],
      color: "purple"
    },
    {
      company: "CloudCore",
      title: "Global Scaling Strategy Execution",
      metrics: [
        { label: "Revenue", value: "3X Scaling" },
        { label: "Retention", value: "+15%" }
      ],
      color: "blue"
    }
  ];

  return (
    <section id="case-studies" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
            >
              Success Stories
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl"
            >
              Proven Results for <br/> <span className="text-gradient">Modern SaaS</span>
            </motion.h2>
          </div>
          <p className="text-slate-400 text-lg max-w-sm">
            We let our numbers do the talking. Explore how we've helped startups achieve legendary growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((c, index) => (
            <CaseCard key={index} {...c} />
          ))}
        </div>

        <div className="mt-20 glass-panel p-12 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <h3 className="text-3xl mb-6 relative z-10">Want to be our next success story?</h3>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto relative z-10">
            Join the elite group of SaaS startups that have mastered their growth through our data-driven frameworks.
          </p>
          <button className="btn-primary relative z-10">Get Your Growth Audit</button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
