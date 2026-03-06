import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface Translations {
  nav: {
    home: string;
    about: string;
    roadmap: string;
    community: string;
    whitepaper: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta_bot: string;
    cta_channel: string;
  };
  about: {
    title: string;
    description: string;
    features: {
      title: string;
      desc: string;
    }[];
  };
  roadmap: {
    title: string;
    phases: {
      phase: string;
      title: string;
      description: string;
      status: 'completed' | 'active' | 'upcoming';
    }[];
  };
  community: {
    title: string;
    description: string;
    join_bot: string;
    join_channel: string;
  };
  footer: {
    rights: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      roadmap: 'Roadmap',
      community: 'Community',
      whitepaper: 'Whitepaper',
    },
    hero: {
      title: 'The Future of Decentralized Finance',
      subtitle: 'Join the TOMi revolution. A community-driven cryptocurrency building the next generation of digital assets.',
      cta_bot: 'Start Mining',
      cta_channel: 'Join Community',
    },
    about: {
      title: 'Why TOMi?',
      description: 'TOMi is designed to empower the community through a fair distribution model and robust ecosystem.',
      features: [
        { title: 'Community First', desc: 'Driven by the people, for the people.' },
        { title: 'Secure & Fast', desc: 'Built on cutting-edge blockchain technology.' },
        { title: 'Sustainable Growth', desc: 'Long-term vision for value creation.' },
      ],
    },
    roadmap: {
      title: 'Roadmap',
      phases: [
        {
          phase: 'Phase 1',
          title: 'Community Gathering',
          description: 'Building the initial user base via Telegram bot and community channels.',
          status: 'active',
        },
        {
          phase: 'Phase 2',
          title: 'Token Launch',
          description: 'Official token generation event and initial distribution.',
          status: 'upcoming',
        },
        {
          phase: 'Phase 3',
          title: 'Exchange Listing',
          description: 'Listing on major decentralized and centralized exchanges.',
          status: 'upcoming',
        },
        {
          phase: 'Phase 4',
          title: 'Ecosystem Expansion',
          description: 'Launching partnerships and utility applications.',
          status: 'upcoming',
        },
      ],
    },
    community: {
      title: 'Join the Movement',
      description: 'Be part of our growing community. Earn points and stay updated.',
      join_bot: 'Launch Bot',
      join_channel: 'Open Channel',
    },
    footer: {
      rights: '© 2024 TOMi Coin. All rights reserved.',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'عن العملة',
      roadmap: 'خارطة الطريق',
      community: 'المجتمع',
      whitepaper: 'الورقة البيضاء',
    },
    hero: {
      title: 'مستقبل التمويل اللامركزي',
      subtitle: 'انضم إلى ثورة TOMi. عملة رقمية يقودها المجتمع لبناء الجيل القادم من الأصول الرقمية.',
      cta_bot: 'ابدأ التعدين',
      cta_channel: 'انضم للمجتمع',
    },
    about: {
      title: 'لماذا TOMi؟',
      description: 'تم تصميم TOMi لتمكين المجتمع من خلال نموذج توزيع عادل ونظام بيئي قوي.',
      features: [
        { title: 'المجتمع أولاً', desc: 'يقودها الناس، من أجل الناس.' },
        { title: 'آمن وسريع', desc: 'مبني على أحدث تقنيات البلوكشين.' },
        { title: 'نمو مستدام', desc: 'رؤية طويلة المدى لخلق القيمة.' },
      ],
    },
    roadmap: {
      title: 'خارطة الطريق',
      phases: [
        {
          phase: 'المرحلة 1',
          title: 'تجميع المجتمع',
          description: 'بناء قاعدة المستخدمين الأولية عبر بوت تيليجرام وقنوات المجتمع.',
          status: 'active',
        },
        {
          phase: 'المرحلة 2',
          title: 'إطلاق العملة',
          description: 'حدث إنشاء العملة الرسمي والتوزيع الأولي.',
          status: 'upcoming',
        },
        {
          phase: 'المرحلة 3',
          title: 'الإدراج في المنصات',
          description: 'الإدراج في المنصات المركزية واللامركزية الكبرى.',
          status: 'upcoming',
        },
        {
          phase: 'المرحلة 4',
          title: 'توسع النظام البيئي',
          description: 'إطلاق الشراكات وتطبيقات المنفعة.',
          status: 'upcoming',
        },
      ],
    },
    community: {
      title: 'انضم إلى الحركة',
      description: 'كن جزءًا من مجتمعنا المتنامي. اربح النقاط وابق على اطلاع.',
      join_bot: 'تشغيل البوت',
      join_channel: 'فتح القناة',
    },
    footer: {
      rights: '© 2024 عملة TOMi. جميع الحقوق محفوظة.',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('ar'); // Default to Arabic as requested implies Arabic focus

  const t = translations[language];
  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      <div dir={dir} className={language === 'ar' ? 'font-arabic' : 'font-sans'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
