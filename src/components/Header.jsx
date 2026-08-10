import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'hy', label: 'HY', name: 'Հայերեն' },
  { code: 'uk', label: 'UK', name: 'Українська' },
  { code: 'de', label: 'DE', name: 'Deutsch' },
];

export default function Header({ onNavigate }) {
  const { t, language, changeLanguage } = useLanguage();
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const currentLang = languages.find(l => l.code === language) || languages[0];

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'VIP4IK' && password === '335578998') {
      setShowLogin(false);
      setUsername('');
      setPassword('');
      setError('');
      onNavigate && onNavigate('staff');
    } else {
      setError(t.login.error);
      setIsShaking(true);
      setTimeout(() => {
        setIsShaking(false);
        setError('');
      }, 2000);
    }
  };

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 hover:scale-105 transition-transform duration-300">
            {/* Логотип Mövenpick */}
            <img 
              src="https://avatars.mds.yandex.net/i?id=ae2f036818a7dc6a7b0854e21f67f919cd2e7e5e-10236784-images-thumbs&n=13" 
              alt="Mövenpick Hotels & Resorts" 
              className="h-12 w-auto object-contain"
            />
            <span className="font-bold text-xl text-[#8C7343] tracking-wide"></span>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Выбор языка */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 text-[#8C7343] hover:text-[#6B5A35] transition-all duration-300 text-xs font-bold px-2.5 py-1.5 rounded-lg hover:bg-[#8C7343]/5 border border-transparent hover:border-[#8C7343]/20"
              >
                <span>{currentLang.label}</span>
                <svg className={`w-3 h-3 transition-transform duration-300 ${showLangMenu ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>

              {/* Выпадающее меню */}
              <div 
                className={`absolute right-0 top-full mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-20 min-w-[160px] transition-all duration-300 origin-top ${
                  showLangMenu 
                    ? 'opacity-100 scale-100 translate-y-0 visible' 
                    : 'opacity-0 scale-95 -translate-y-2 invisible pointer-events-none'
                }`}
              >
                {languages.map((lang, index) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      changeLanguage(lang.code);
                      setShowLangMenu(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all duration-200 hover:bg-[#F5F2ED] ${
                      language === lang.code ? 'bg-[#8C7343]/5 text-[#8C7343] font-medium' : 'text-gray-700'
                    }`}
                    style={{ 
                      animationDelay: showLangMenu ? `${index * 50}ms` : '0ms',
                      opacity: showLangMenu ? 1 : 0,
                      transform: showLangMenu ? 'translateX(0)' : 'translateX(-10px)',
                      transition: `all 0.3s ease ${index * 50}ms`
                    }}
                  >
                    <span className="text-xs font-bold text-[#8C7343] w-6">{lang.label}</span>
                    <span>{lang.name}</span>
                    {language === lang.code && (
                      <span className="ml-auto text-[#8C7343] transition-all duration-300">✓</span>
                    )}
                  </button>
                ))}
              </div>

              {/* Клик вне меню */}
              {showLangMenu && (
                <div className="fixed inset-0 z-10" onClick={() => setShowLangMenu(false)}></div>
              )}
            </div>

            <nav className="flex gap-6 items-center">
              <button 
                onClick={() => onNavigate && onNavigate('services')} 
                className="text-[#8C7343] hover:text-[#6B5A35] transition-all duration-300 text-sm font-medium hover:scale-105 relative group"
              >
                {t.header.services}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8C7343] group-hover:w-full transition-all duration-300"></span>
              </button>
              <button 
                onClick={() => setShowLogin(true)} 
                className="text-[#8C7343] hover:text-[#6B5A35] transition-all duration-300 text-sm font-medium hover:scale-105 relative group"
              >
                {t.header.signIn}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8C7343] group-hover:w-full transition-all duration-300"></span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Модальное окно логина */}
      {showLogin && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn" onClick={() => setShowLogin(false)}>
          <div 
            className={`bg-white rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl animate-scaleIn ${isShaking ? 'shake' : ''}`} 
            onClick={e => e.stopPropagation()}
          >
            <div className="text-center mb-6">
              <span className="text-3xl inline-block">🔐</span>
              <h2 className="text-xl font-semibold text-gray-800 mt-2">{t.login.title}</h2>
              <p className="text-gray-500 text-sm mt-1">{t.login.description}</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="text"
                placeholder={t.login.username}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:border-[#8C7343] focus:outline-none transition-all duration-300"
                autoFocus
              />
              <input
                type="password"
                placeholder={t.login.password}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:border-[#8C7343] focus:outline-none transition-all duration-300"
              />
              
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              
              <button type="submit" className="w-full py-3 bg-[#8C7343] text-white rounded-xl hover:bg-[#6B5A35] transition-all duration-300 font-medium">
                {t.login.submit}
              </button>
            </form>
            
            <button onClick={() => setShowLogin(false)} className="w-full mt-3 py-2 text-gray-500 hover:text-gray-700 transition-colors text-sm">
              {t.login.cancel}
            </button>
          </div>
        </div>
      )}
    </>
  );
}