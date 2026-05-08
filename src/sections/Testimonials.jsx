import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: "Marcus Thorne",
    role: "CEO & Founder",
    company: "CloudScale AI",
    text: "Working with GrowthX was a game-changer. They didn't just provide marketing; they engineered a growth engine that scaled our ARR by 3.5x in a single year.",
    rating: 5,
    avatar: "MT"
  },
  {
    name: "Elena Rodriguez",
    role: "Head of Growth",
    company: "SecureNet",
    text: "The level of data transparency and strategic depth they bring to the table is unmatched. Our CAC dropped by 40% while our lead quality skyrocketed.",
    rating: 5,
    avatar: "ER"
  },
  {
    name: "David Chen",
    role: "Founder",
    company: "DevOps Prime",
    text: "Their AI-driven approach to SEO and performance marketing is futuristic. They found opportunities our previous agency completely missed.",
    rating: 5,
    avatar: "DC"
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Founder Stories
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-6xl"
          >
            Trusted by Ambitious <br/> <span className="text-gradient">SaaS Visionaries</span>
          </motion.h2>
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="absolute -top-12 -left-12 text-primary/10">
            <Quote className="w-32 h-32 fill-current" />
          </div>

          <div className="relative z-10 glass-panel p-8 md:p-16 border-white/10 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex gap-1 mb-8">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                
                <p className="text-2xl md:text-3xl font-display text-white italic mb-12 leading-relaxed">
                  "{testimonials[current].text}"
                </p>

                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xl font-bold text-white mb-4">
                    {testimonials[current].avatar}
                  </div>
                  <h4 className="text-xl font-bold text-white">{testimonials[current].name}</h4>
                  <p className="text-slate-500">{testimonials[current].role}, {testimonials[current].company}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-4 mt-12">
              <button 
                onClick={prev}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button 
                onClick={next}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
          
          <div className="absolute -bottom-12 -right-12 text-secondary/10 rotate-180">
            <Quote className="w-32 h-32 fill-current" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
