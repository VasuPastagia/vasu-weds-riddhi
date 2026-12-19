import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type InviteLanguage = 'en' | 'gu';

const LANG_STORAGE_KEY = 'vasu-weds-riddhi:lang';

interface LanguageContextValue {
  lang: InviteLanguage;
  setLang: (next: InviteLanguage) => void;
  toggleLang: () => void;
  tr: (en: string, gu: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<InviteLanguage>(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'gu' ? 'gu' : 'en';
    } catch {
      return 'en';
    }
  });

  const setLang = (next: InviteLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'gu' ? 'gu' : 'en';
  }, [lang]);

  const toggleLang = () => setLang(lang === 'en' ? 'gu' : 'en');
  const tr = (en: string, gu: string) => (lang === 'gu' ? gu : en);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, tr }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

const TEXT_MAP_GU: Record<string, string> = {
  'Blooming Together': 'સાથે ખીલતો પ્રેમ',
  Vasu: 'વાસુ',
  Riddhi: 'રિદ્ધિ',
  'Vasu Pastagia': 'વાસુ પાસ્તાગીયા',
  'Riddhi Rana': 'રિદ્ધિ રાણા',
  'Smt. Anita & Shri. Sanjay Pastagia': 'શ્રીમતી અનિતા અને શ્રી સંજય પાસ્તાગીયા',
  'Smt. Asha & Shri. Satish Rana': 'શ્રીમતી આશા અને શ્રી સતીશ રાણા',
  '15 & 16 February 2027': '૧૫ અને ૧૬ ફેબ્રુઆરી ૨૦૨૭',
  '15 February 2027': '૧૫ ફેબ્રુઆરી ૨૦૨૭',
  '16 February 2027': '૧૬ ફેબ્રુઆરી ૨૦૨૭',
  Monday: 'સોમવાર',
  Tuesday: 'મંગળવાર',
  Surat: 'સુરત',
  Gujarat: 'ગુજરાત',
  'Surat, Gujarat, India': 'સુરત, ગુજરાત, ભારત',
  'Grah Shanti': 'ગ્રહ શાંતિ',
  'Phoolon Ki Haldi': 'ફૂલોની હલ્દી',
  'Followed by Grah Shanti.': 'ગ્રહ શાંતિ બાદ તરત જ.',
  'Reception & Sangeet': 'રિસેપ્શન અને સંગીત',
  'Varghodo & Hast Melap (Marriage Ceremony)': 'વરઘોડો અને હસ્ત મેળાપ (લગ્ન સમારંભ)',
  'Hast Melap (Marriage Ceremony)': 'હસ્ત મેળાપ (લગ્ન સમારંભ)',
  'Shree Party Plot, Surat': 'શ્રી પાર્ટી પ્લોટ, સુરત',
  'Khambhati Wadi, Surat': 'ખંભાતી વાડી, સુરત',
  '9:00 AM': 'સવારે ૯:૦૦ વાગ્યે',
  '12:00 PM': 'બપોરે ૧૨:૦૦ વાગ્યે',
  '7:30 PM Onwards': 'સાંજે ૭:૩૦ વાગ્યાથી',
  '6:00 PM Onwards': 'સાંજે ૬:૦૦ વાગ્યાથી',
  '8:00 PM Onwards': 'રાત્રે ૮:૦૦ વાગ્યાથી',
  'Marigold Yellow or Blush Pink Traditional Wear': 'ગલગોટા પીળો અથવા બ્લશ પિંક પરંપરાગત વસ્ત્રો',
  'Western Outfits — Suits/ Tuxedos & Gowns/ Sarees': 'વેસ્ટર્ન પોશાક — સૂટ/ટક્સીડો અને ગાઉન/સાડી',
  'Indian Traditional Attire': 'ભારતીય પરંપરાગત પોશાક',
  'Royal Traditional Attire — Crimson, Ivory & Antique Gold':
    'શાહી પરંપરાગત પોશાક — ક્રિમસન, આઇવરી અને એન્ટિક ગોલ્ડ',
  'Day 1 · Monday, 15 February 2027': 'દિવસ ૧ · સોમવાર, ૧૫ ફેબ્રુઆરી ૨૦૨૭',
  'Monday, 15 February 2027': 'સોમવાર, ૧૫ ફેબ્રુઆરી ૨૦૨૭',
  'Day 2 · Tuesday, 16 February 2027': 'દિવસ ૨ · મંગળવાર, ૧૬ ફેબ્રુઆરી ૨૦૨૭',
  'Tuesday, 16 February 2027': 'મંગળવાર, ૧૬ ફેબ્રુઆરી ૨૦૨૭',
  'Grah Shanti · Phoolon Ki Haldi · Reception & Sangeet':
    'ગ્રહ શાંતિ · ફૂલોની હલ્દી · રિસેપ્શન અને સંગીત',
  'Reception & Sangeet · 7:30 PM Onwards': 'રિસેપ્શન અને સંગીત · સાંજે ૭:૩૦ વાગ્યાથી',
  'Hast Melap (Marriage Ceremony) · 8:00 PM Onwards': 'હસ્ત મેળાપ (લગ્ન સમારંભ) · રાત્રે ૮:૦૦ વાગ્યાથી',
};

export function translateDataText(text: string, lang: InviteLanguage): string {
  if (lang === 'en') return text;
  return TEXT_MAP_GU[text] ?? text;
}
