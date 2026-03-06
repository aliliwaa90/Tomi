import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { Send, Bot, ExternalLink } from 'lucide-react';

export default function Community() {
  const { t } = useLanguage();

  return (
    <section id="community" className="py-24 bg-gradient-to-b from-zinc-950 to-black relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.1),transparent_50%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-zinc-900/80 border border-white/10 rounded-3xl p-8 md:p-16 text-center backdrop-blur-xl overflow-hidden relative">
          
          {/* Glow Effect */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-500/20 rounded-full blur-[80px]" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px]" />

          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            {t.community.title}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-xl text-gray-400 mb-12"
          >
            {t.community.description}
          </motion.p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <motion.a
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              href="https://t.me/FBJNKMLBOT"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white rounded-xl font-bold text-lg transition-all hover:shadow-[0_0_30px_rgba(249,115,22,0.4)]"
            >
              <Bot size={24} />
              {t.community.join_bot}
            </motion.a>

            <motion.a
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              href="https://t.me/Tleker"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg transition-all hover:shadow-[0_0_30px_rgba(37,99,235,0.4)]"
            >
              <Send size={24} />
              {t.community.join_channel}
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
