import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Search, Compass, Zap, BarChart4, TrendingUp } from 'lucide-react';

const ProcessStep = ({ step, index, isLast }) => {
  const Icon = step.icon;
  
  return (
    <div className="flex gap-8 md:gap-16 relative">
      {!isLast && (
        <div className="absolute left-[27px] top-[60px] bottom-0 w-[2px] bg-gradient-to-b from-primary to-transparent md:left-[35px]"></div>
      )}
      
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10"
      >
        <div className="w-14 h-14 md:w-18 md:h-18 rounded-2xl bg-slate-900 border border-primary/50 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)]">
          <Icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="pb-20 pt-2"
      >
        <span className="text-primary font-bold text-sm mb-2 block tracking-widest uppercase">Phase 0{index + 1}</span>
        <h3 className="text-2xl md:text-3xl font-display mb-4 text-white">{step.title}</h3>
        <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
          {step.desc}
        </p>
      </motion.div>
    </div>
  );
};

const Process = () => {
  const steps = [
    {
      title: "Deep Market Research",
      desc: "We analyze your product, competitors, and customer personas to identify the path of least resistance to hyper-growth.",
      icon: Search
    },
    {
      title: "Growth Strategy Design",
      desc: "A bespoke roadmap covering performance marketing, SEO, and product-led growth initiatives tailored to your ARR goals.",
      icon: Compass
    },
    {
      title: "Aggressive Execution",
      desc: "We deploy high-converting ad sets, optimized content, and technical SEO fixes to start driving high-intent traffic immediately.",
      icon: Zap
    },
    {
      title: "Data Optimization",
      desc: "Constant A/B testing and funnel refinement to lower CAC and maximize the lifetime value of every acquired customer.",
      icon: BarChart4
    },
    {
      title: "Scaling & Dominance",
      desc: "Once we find the winning formulas, we scale budgets and expand to new channels to solidify your market leadership.",
      icon: TrendingUp
    }
  ];

  return (
    <section id="process" className="py-24 bg-background relative overflow-hidden">
      {/* Background Decorative Line */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent -z-10"></div>

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="sticky top-32"
            >
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4 block">How We Work</span>
              <h2 className="text-4xl lg:text-6xl mb-8 leading-tight">
                Our <span className="text-gradient">Engineered</span> <br/> Process for Scaling
              </h2>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-md">
                We've spent years refining our growth engine. Every step is designed to minimize risk and maximize ROI for ambitious SaaS startups.
              </p>
              
              <div className="glass-card p-6 border-primary/20 max-w-sm">
                <p className="text-sm text-slate-300 italic">
                  "Their process turned our startup from a niche player to a market leader in under 12 months."
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800"></div>
                  <div>
                    <p className="text-sm font-bold text-white">Alex Rivera</p>
                    <p className="text-xs text-slate-500">CEO, CloudScale AI</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="pt-8">
            {steps.map((step, index) => (
              <ProcessStep key={index} step={step} index={index} isLast={index === steps.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
