import React, { Suspense, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import { ArrowRight, Play, CheckCircle, Zap } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';

const chartData = [
  { value: 10 }, { value: 25 }, { value: 15 }, { value: 45 }, { value: 35 }, { value: 65 }, { value: 55 }, { value: 85 }
];

const Particles = () => {
  const sphere = useMemo(() => {
    const arr = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      const r = 1.5 * Math.pow(Math.random(), 1/3);
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);
  
  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const HeroScene = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 1], fov: 75 }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Particles />
          <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <Sphere args={[1, 100, 200]} scale={0.6}>
              <MeshDistortMaterial
                color="#3b82f6"
                attach="material"
                distort={0.4}
                speed={2}
                roughness={0}
                metalness={0.8}
              />
            </Sphere>
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 lg:pt-32 overflow-hidden bg-background">
      <HeroScene />
      
      {/* Cinematic Glow Effects - Properly Contained */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left z-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-ping"></span>
              <span className="text-xs sm:text-sm font-medium text-blue-400 uppercase tracking-wider">Trusted by 50+ Global SaaS Brands</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display leading-[1.1] mb-6 text-white">
              We Scale SaaS Brands With <br className="hidden sm:block" />
              <span className="text-gradient">Data-Driven</span> Marketing
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              We help SaaS startups increase conversions, acquire customers, and build scalable digital growth systems through precision analytics.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
                Book Strategy Call <ArrowRight className="w-5 h-5" />
              </button>
              <button className="btn-outline w-full sm:w-auto flex items-center justify-center gap-2">
                <Play className="w-5 h-5 fill-white" /> View Case Studies
              </button>
            </div>

            {/* Metrics Row */}
            <div className="mt-12 flex flex-wrap justify-center lg:justify-start items-center gap-8 border-t border-white/5 pt-8">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight">250%</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-semibold">Avg Growth</span>
              </div>
              <div className="hidden sm:block w-px h-10 bg-white/10"></div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight">45M+</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-semibold">Revenue Generated</span>
              </div>
            </div>
          </motion.div>

          {/* Right Dashboard Visualization - Reduced Size & Rebalanced */}
          <div className="relative mt-12 lg:mt-0 px-4 lg:px-0 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative perspective-1000 z-10 w-full max-w-[480px]"
            >
              {/* Main Dashboard Card */}
              <div className="glass-panel p-4 sm:p-6 shadow-2xl relative z-20 transform lg:-rotate-3 hover:rotate-0 transition-all duration-700 max-w-full">
                <div className="flex justify-between items-center mb-6 sm:mb-8">
                  <div>
                    <h3 className="text-base sm:text-lg text-white">Live Analytics</h3>
                    <p className="text-[10px] sm:text-xs text-slate-500">Real-time performance metrics</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                </div>

                <div className="h-40 sm:h-56 w-full mb-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <defs>
                        <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={false} animationDuration={2000} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${30 + i * 20}%` }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="h-full bg-primary/50"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Decorative Elements - Responsive Positioning */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-4 sm:-right-8 glass-card p-3 sm:p-4 z-30 shadow-xl hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Conversations</p>
                    <p className="text-base font-bold text-white">+18.5%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-4 sm:-left-8 glass-card p-3 sm:p-4 z-30 shadow-xl hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Efficiency</p>
                    <p className="text-base font-bold text-white">4.2x ROAS</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            
            {/* Background Mesh Overlay for Dashboard */}
            <div className="absolute inset-0 bg-primary/5 blur-[100px] -z-10 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-slate-500 font-bold">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-primary to-transparent opacity-50"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
