import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Send, Briefcase, Code, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-background pt-24 pb-12 relative overflow-hidden">
      {/* Final CTA Section */}
      <div className="container mx-auto px-6 mb-24">
        <div className="glass-panel p-12 md:p-24 relative overflow-hidden text-center">
          {/* Animated Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display mb-8">
              Ready To Scale Your <br/> <span className="text-gradient">SaaS Startup?</span>
            </h2>
            <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto">
              Partner with a modern growth agency built for ambitious SaaS brands. Get your free strategy audit today.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6">
              <button className="btn-primary">Book Free Strategy Call</button>
              <button className="btn-outline">Get Growth Audit</button>
            </div>
            
            <p className="mt-12 text-slate-500 italic">
              "Growth is engineered through strategy, creativity, and innovation."
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 pb-16 border-b border-white/5">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded flex items-center justify-center overflow-hidden">
                <img src="/favicon.png" alt="GROWTHX Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-2xl font-display font-bold text-white">GROWTHX</span>
            </div>
            <p className="text-slate-500 mb-8">
              The premier growth agency for high-growth SaaS startups looking to dominate their market.
            </p>
            <div className="flex gap-4">
              {[Send, Briefcase, Code].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                  <Icon className="w-5 h-5 text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Performance Marketing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">SaaS SEO</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">UI/UX Optimization</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">AI Automation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Career</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-500">
              <li className="flex items-center gap-3"><Mail className="w-5 h-5 text-primary" /> hello@growthx.com</li>
              <li className="flex items-center gap-3"><MapPin className="w-5 h-5 text-primary" /> San Francisco, CA</li>
              <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-primary" /> +1 (555) 123-4567</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-600 text-sm">
            © 2026 GROWTHX Marketing Agency. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-slate-600">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
