import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import dashboardImg from '../assets/dashboard.png';
import mobileImg from '../assets/mobile.png';

const Showcase = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 5]);

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden bg-slate-950">
      {/* Background Grid - Properly Faded */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-6xl mb-8 leading-tight text-white">
              Immersive <span className="text-gradient">Product Mockups</span> for Premium Brands
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
              We create high-fidelity visualizations that make your SaaS product feel real, premium, and indispensable to your target audience.
            </p>
            
            <div className="space-y-4 sm:space-y-6 text-left max-w-md mx-auto lg:mx-0">
              {[
                "High-conversion landing pages",
                "Intuitive dashboard experiences",
                "Mobile-first responsive design",
                "Custom data visualization"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary"></div>
                  </div>
                  <span className="text-sm sm:text-base text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative h-[350px] sm:h-[450px] lg:h-[600px] flex items-center justify-center lg:justify-end mt-16 lg:mt-0 px-4 sm:px-10 lg:px-0">
            {/* Main Dashboard Mockup */}
            <motion.div 
              style={{ y: y1, rotate }}
              className="absolute w-full lg:w-[110%] -right-0 lg:-right-6 z-10"
            >
              <div className="glass-panel p-1.5 sm:p-2 shadow-2xl rotate-[-3deg] lg:rotate-[-5deg]">
                <img 
                  src={dashboardImg} 
                  alt="SaaS Dashboard" 
                  className="rounded-lg sm:rounded-xl w-full h-auto object-cover"
                />
              </div>
            </motion.div>

            {/* Floating Mobile App - Hidden on very small screens for layout safety */}
            <motion.div 
              style={{ y: y2 }}
              className="absolute left-0 bottom-0 w-32 sm:w-48 lg:w-64 z-20 hidden sm:block"
            >
              <div className="glass-panel p-1.5 sm:p-2 shadow-2xl rotate-[5deg] lg:rotate-[10deg]">
                <img 
                  src={mobileImg} 
                  alt="SaaS Mobile App" 
                  className="rounded-lg sm:rounded-xl w-full h-auto object-cover"
                />
              </div>
            </motion.div>

            {/* Decorative Floating Card */}
            <motion.div 
              animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute top-1/4 -right-2 sm:-right-6 lg:-right-10 glass-card p-3 sm:p-4 z-30 hidden sm:block"
            >
              <div className="flex flex-col gap-2">
                <div className="h-1.5 sm:h-2 w-16 sm:w-24 bg-primary/30 rounded"></div>
                <div className="h-1.5 sm:h-2 w-10 sm:w-16 bg-slate-700 rounded"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
