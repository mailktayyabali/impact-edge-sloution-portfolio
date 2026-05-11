import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [growth, setGrowth] = useState(0);
  const [clients, setClients] = useState(0);
  const [projects, setProjects] = useState(0);

  // Counter animation effect on mount
  useEffect(() => {
    const duration = 2000;
    const interval = 16;
    const totalSteps = duration / interval;
    
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setGrowth(Math.floor(Math.min(150, (step / totalSteps) * 150)));
      setClients(Math.floor(Math.min(30, (step / totalSteps) * 30)));
      setProjects(Math.floor(Math.min(500, (step / totalSteps) * 500)));
      
      if(step >= totalSteps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="min-h-screen pt-20 flex items-center relative bg-gradient-to-br from-bg-base to-bg-secondary">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <div className="inline-flex items-center px-4 py-2 bg-accent-indigo/10 text-accent-indigo rounded-full text-sm font-semibold border border-accent-indigo/20 mb-6">
            🚀 Digital Innovation Experts
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1] mb-4">
            Transform Your Business with <span className="text-accent-indigo">Cutting-Edge Digital Marketing</span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-lg text-text-secondary mb-8 leading-relaxed"
          >
            We're a passionate team of digital innovators ready to take your brand from ordinary to extraordinary. We understand the Pakistani market deeply and deliver results that drive real business growth.
          </motion.p>
          
          <div className="flex gap-8 mb-10">
            <div className="text-center">
              <span className="block text-3xl font-extrabold text-accent-indigo leading-none">{growth}%</span>
              <span className="text-sm font-medium text-text-secondary">Avg. Growth</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl font-extrabold text-accent-indigo leading-none">{clients}+</span>
              <span className="text-sm font-medium text-text-secondary">Happy Clients</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl font-extrabold text-accent-indigo leading-none">{projects}+</span>
              <span className="text-sm font-medium text-text-secondary">Projects Done</span>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-6">
            <a 
              href="#services" 
              className="inline-flex items-center justify-center px-8 py-3.5 font-semibold rounded-xl bg-accent-indigo text-white shadow-md shadow-accent-indigo/30 hover:bg-accent-blue hover:-translate-y-0.5 transition-all duration-300"
            >
              See Our Services
            </a>
            <a 
              href="#contact" 
              className="group inline-flex items-center font-semibold text-text-secondary hover:text-text-primary transition-colors"
            >
              Get Free Consultation 
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex justify-center items-center h-[400px]"
        >
          {/* Growth Chart Visualization Recreated */}
          <div className="relative w-[320px] h-[220px] bg-white rounded-2xl border border-gray-200 p-8 shadow-xl z-10">
            <div className="absolute top-4 left-6 font-semibold text-text-primary">Your Growth</div>
            <div className="absolute bottom-10 left-10 right-10 h-[3px] bg-gradient-to-r from-accent-indigo to-accent-blue rounded-sm animate-line-grow"></div>
            
            {/* Points */}
            <div className="absolute w-3 h-3 bg-accent-indigo rounded-full bottom-[37px] left-10 opacity-0 animate-[pointAppear_0.5s_ease-out_0.5s_forwards]"></div>
            <div className="absolute w-3 h-3 bg-accent-indigo rounded-full bottom-[37px] left-[calc(50%-6px)] opacity-0 animate-[pointAppear_0.5s_ease-out_1s_forwards]"></div>
            <div className="absolute w-3 h-3 bg-accent-blue rounded-full bottom-[37px] right-10 opacity-0 animate-[pointAppear_0.5s_ease-out_1.5s_forwards]">
              <span className="absolute top-0 left-0 w-full h-full bg-accent-blue rounded-full animate-ping"></span>
            </div>
          </div>

          {/* Floating Cards */}
          <motion.div 
            animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-10 right-4 md:right-12 bg-white border border-gray-100 rounded-xl p-3 shadow-lg flex items-center gap-2 font-semibold z-20"
          >
            <TrendingUp className="text-accent-indigo w-5 h-5" />
            <span>+150%</span>
          </motion.div>

          <motion.div 
            animate={{ y: [0, -10, 0], rotate: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 5, delay: 1, ease: "easeInOut" }}
            className="absolute top-1/2 -left-4 md:left-12 bg-white border border-gray-100 rounded-xl p-3 shadow-lg flex items-center gap-2 font-semibold z-20"
          >
            <Users className="text-accent-indigo w-5 h-5" />
            <span>30+ Clients</span>
          </motion.div>

          <motion.div 
            animate={{ y: [0, -10, 0], rotate: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, delay: 2, ease: "easeInOut" }}
            className="absolute bottom-12 right-0 bg-white border border-gray-100 rounded-xl p-3 shadow-lg flex items-center gap-2 font-semibold z-20"
          >
            <Zap className="text-accent-indigo w-5 h-5" />
            <span>Fast Results</span>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
}
