import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Rocket, Search, Layout, Cpu, Mail, PieChart, ArrowUpRight } from 'lucide-react';

const ServiceCard = ({ title, desc, icon: Icon, color, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group h-full"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl -z-10"></div>
      
      <div className="glass-card p-8 h-full flex flex-col border border-white/5 group-hover:border-primary/50 transition-colors duration-500 overflow-hidden relative">
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
          <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:20px_20px]"></div>
        </div>

        <div className="relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
            <Icon className="w-7 h-7 text-primary" />
          </div>
          
          <h3 className="text-2xl font-display mb-4 text-white group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
            {desc}
          </p>

          <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary group-hover:gap-4 transition-all">
            Learn More <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Inner Gradient Glow */}
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all"></div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      title: "Performance Marketing",
      desc: "Data-backed ad campaigns that dominate Google, Meta, and LinkedIn to drive high-intent users.",
      icon: Rocket,
      color: "blue"
    },
    {
      title: "SaaS SEO Mastery",
      desc: "Rank for the keywords that matter. Our technical SEO and content strategy builds compounding organic growth.",
      icon: Search,
      color: "purple"
    },
    {
      title: "UI/UX Optimization",
      desc: "Transform your SaaS interface into a conversion machine. We optimize every pixel for maximum user retention.",
      icon: Layout,
      color: "blue"
    },
    {
      title: "AI Automation",
      desc: "Leverage cutting-edge AI agents to automate your sales funnel, customer support, and marketing workflows.",
      icon: Cpu,
      color: "purple"
    },
    {
      title: "Email Growth Funnels",
      desc: "Lifecycle marketing that converts trials to paid users and keeps churn at an all-time low.",
      icon: Mail,
      color: "blue"
    },
    {
      title: "Full-Stack Analytics",
      desc: "Crystal clear attribution. We set up advanced tracking so you know exactly where every dollar goes.",
      icon: PieChart,
      color: "purple"
    }
  ];

  return (
    <section id="services" className="py-24 relative bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl mb-6"
          >
            Strategic Solutions for <br/> <span className="text-gradient">Hyper-Scale Growth</span>
          </motion.h2>
          <p className="text-slate-400 text-lg">
            We don't just run ads; we engineer growth ecosystems that build enterprise value for your SaaS startup.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
