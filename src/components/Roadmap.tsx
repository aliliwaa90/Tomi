import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

export default function Roadmap() {
  const { t, dir } = useLanguage();

  return (
    <section id="roadmap" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            {t.roadmap.title}
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-orange-500 to-red-600 mx-auto rounded-full" />
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-white/10 hidden md:block" />

          <div className="space-y-12 md:space-y-24">
            {t.roadmap.phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content Side */}
                <div className={`flex-1 w-full ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'} text-center`}>
                  <div className={`inline-block p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/50 transition-colors duration-300 w-full md:w-auto ${phase.status === 'active' ? 'ring-2 ring-orange-500/50 shadow-[0_0_30px_rgba(249,115,22,0.15)]' : ''}`}>
                    <div className={`flex items-center gap-3 mb-2 justify-center ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                      <span className={`text-sm font-bold tracking-wider uppercase ${
                        phase.status === 'active' ? 'text-orange-500' : 'text-gray-500'
                      }`}>
                        {phase.phase}
                      </span>
                      {phase.status === 'active' && (
                        <span className="px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold border border-orange-500/20">
                          LIVE
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{phase.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{phase.description}</p>
                  </div>
                </div>

                {/* Center Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full border-4 flex items-center justify-center ${
                    phase.status === 'completed' 
                      ? 'bg-green-500 border-green-900 text-black' 
                      : phase.status === 'active'
                      ? 'bg-orange-500 border-orange-900 text-white shadow-[0_0_20px_rgba(249,115,22,0.5)]'
                      : 'bg-zinc-900 border-zinc-800 text-gray-600'
                  }`}>
                    {phase.status === 'completed' ? (
                      <CheckCircle2 size={20} />
                    ) : phase.status === 'active' ? (
                      <Clock size={20} className="animate-pulse" />
                    ) : (
                      <Circle size={20} />
                    )}
                  </div>
                </div>

                {/* Empty Side for Balance */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
