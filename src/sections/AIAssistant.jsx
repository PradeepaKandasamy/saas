import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, Sparkles, Zap, Target, BarChart3, MessageSquare } from 'lucide-react';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! I'm your GrowthAI strategist. Based on your current metrics, I've identified 3 high-impact opportunities for your SaaS." }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const simulateResponse = () => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Opportunity 1: Optimize your LinkedIn ad creative for $200+ ACV leads. This could reduce CAC by 18%." 
      }]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <section className="py-24 relative overflow-hidden bg-slate-950">
      {/* Holographic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:40px_40px] opacity-10"></div>
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] mask-image:linear-gradient(to_bottom,transparent,black)"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-8 neon-glow">
              <Bot className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-4xl lg:text-6xl mb-8">
              AI-Powered <br/> <span className="text-gradient">Growth Intel</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Our proprietary AI analysis engine scans your marketing funnel in real-time, identifying hidden bottlenecks and untapped scaling opportunities.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Funnel Analysis", icon: Target },
                { label: "Predictive ROI", icon: BarChart3 },
                { label: "Smart Attribution", icon: Zap },
                { label: "Insight Reports", icon: Sparkles },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 glass-card p-4">
                  <item.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-slate-300">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-1 border-white/20 shadow-2xl relative"
          >
            {/* Chat Interface */}
            <div className="bg-slate-900/50 rounded-2xl overflow-hidden backdrop-blur-xl">
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm font-bold tracking-widest uppercase">GrowthAI Assistant</span>
                </div>
                <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              </div>

              <div className="h-[400px] overflow-y-auto p-6 space-y-6 flex flex-col">
                {messages.map((msg, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'assistant' ? 'bg-white/5 text-slate-300 self-start rounded-tl-none border border-white/5' : 'bg-primary text-white self-end rounded-tr-none'}`}
                  >
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </motion.div>
                ))}
                
                {isTyping && (
                  <div className="bg-white/5 text-slate-300 self-start p-4 rounded-2xl rounded-tl-none border border-white/5 flex gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-200"></span>
                  </div>
                )}
              </div>

              <div className="p-6 bg-white/5 border-t border-white/10">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ask about your growth strategy..."
                    className="w-full bg-slate-800 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors"
                  />
                  <button 
                    onClick={simulateResponse}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-primary rounded-lg flex items-center justify-center hover:bg-primary/80 transition-colors"
                  >
                    <Send className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>

            {/* Glowing Orbs */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;
