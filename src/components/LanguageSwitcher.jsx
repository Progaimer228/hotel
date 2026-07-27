import { useLanguage } from '../i18n/LanguageContext';

const languages = [
  { code: 'en', flag: '🇬🇧', name: 'English' },
  { code: 'ru', flag: '🇷🇺', name: 'Русский' },
  { code: 'hy', flag: '🇦🇲', name: 'Հայերեն' },
  { code: 'uk', flag: '🇺🇦', name: 'Українська' },
  { code: 'de', flag: '🇩🇪', name: 'Deutsch' },
];

export default function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          className={`text-lg px-1 py-0.5 rounded transition-all duration-300 hover:scale-110 ${
            language === lang.code ? 'scale-110 brightness-110' : 'opacity-60 hover:opacity-100'
          }`}
          title={lang.name}
        >
          {lang.flag}
        </button>
      ))}
    </div>
  );
}