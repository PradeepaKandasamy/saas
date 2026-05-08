import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Target, BarChart3, Activity } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

const chartData = [
  { name: 'Jan', arr: 4000, cac: 2400 },
  { name: 'Feb', arr: 3000, cac: 1398 },
  { name: 'Mar', arr: 9000, cac: 9800 },
  { name: 'Apr', arr: 2780, cac: 3908 },
  { name: 'May', arr: 1890, cac: 4800 },
  { name: 'Jun', arr: 2390, cac: 3800 },
  { name: 'Jul', arr: 3490, cac: 4300 },
];

const MetricCard = ({ title, value, sub, icon: Icon, color }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="glass-card p-6 flex flex-col gap-4 group"
  >
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${color}-500/20 group-hover:bg-${color}-500/30 transition-colors`}>
      <Icon className={`w-6 h-6 text-${color}-400`} />
    </div>
    <div>
      <p className="text-slate-400 text-sm font-medium">{title}</p>
      <div className="flex items-end gap-2 mt-1">
        <h3 className="text-3xl font-display font-bold">{value}</h3>
        <span className="text-green-400 text-sm font-bold mb-1 flex items-center">
          <TrendingUp className="w-3 h-3" /> {sub}
        </span>
      </div>
    </div>
    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-2">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: '70%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className={`h-full bg-${color}-400/50`}
      />
    </div>
  </motion.div>
);

const Metrics = () => {
  return (
    <section id="dashboard" className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-5xl mb-6"
            >
              Fueling Growth With <br/><span className="text-primary">Precision Analytics</span>
            </motion.h2>
            <p className="text-slate-400 text-lg">
              We track every data point to ensure your marketing spend translates directly into ARR growth and customer retention.
            </p>
          </div>
          <button className="btn-outline hidden md:block">Download Growth Report</button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <MetricCard title="ARR Growth" value="$1.2M" sub="142%" icon={DollarSign} color="blue" />
          <MetricCard title="CAC Reduction" value="-38%" sub="22%" icon={Target} color="purple" />
          <MetricCard title="Active Users" value="84.5K" sub="64%" icon={Users} color="blue" />
          <MetricCard title="Retention Rate" value="94.2%" sub="8%" icon={Activity} color="purple" />
        </div>

        <div className="glass-panel p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
            <div>
              <h3 className="text-xl mb-1">Revenue Analytics Breakdown</h3>
              <p className="text-sm text-slate-500 italic">Projected vs Actual Growth (Q1 - Q3)</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="text-xs text-slate-400">ARR</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-secondary"></div>
                <span className="text-xs text-slate-400">Marketing ROI</span>
              </div>
            </div>
          </div>

          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorArr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCac" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="arr" stroke="#3b82f6" fillOpacity={1} fill="url(#colorArr)" strokeWidth={3} />
                <Area type="monotone" dataKey="cac" stroke="#a855f7" fillOpacity={1} fill="url(#colorCac)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Background Decorative Particle */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute -right-20 top-1/2 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] -z-10"
      />
    </section>
  );
};

export default Metrics;
