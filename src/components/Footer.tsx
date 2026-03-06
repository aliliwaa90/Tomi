import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Twitter, Send } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
            T
          </div>
          <span className="text-white font-bold text-xl tracking-tight">TOMi</span>
        </div>
        
        <p className="text-gray-500 text-sm">
          {t.footer.rights}
        </p>

        <div className="flex gap-6">
          <a 
            href="https://x.com/alifakarr" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 group"
            aria-label="X (Twitter)"
          >
            <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
              <Twitter size={20} />
            </div>
            <span className="font-medium">X</span>
          </a>
          <a 
            href="https://t.me/Tleker" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 group"
            aria-label="Telegram"
          >
            <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
              <Send size={20} />
            </div>
            <span className="font-medium">Telegram</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
