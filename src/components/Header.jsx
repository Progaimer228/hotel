import { useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '../i18n/LanguageContext';

export default function Header({ onNavigate }) {
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const { t } = useLanguage();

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
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100 animate-slideDown">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 hover:scale-105 transition-transform duration-300">
            <span className="text-2xl animate-float"></span>
            <span className="font-bold text-xl text-[#8C7343]">{t.header.hotelName}</span>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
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
            className={`bg-white rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl animate-scaleIn ${isShaking ? 'animate-[shake_0.5s_ease-in-out]' : ''}`} 
            onClick={e => e.stopPropagation()}
          >
            <div className="text-center mb-6">
              <span className="text-3xl animate-float inline-block">🔐</span>
              <h2 className="text-xl font-semibold text-gray-800 mt-2">{t.login.title}</h2>
              <p className="text-gray-500 text-sm mt-1">{t.login.description}</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder={t.login.username}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:border-[#8C7343] focus:outline-none transition-all duration-300 focus:shadow-[0_0_0_3px_rgba(140,115,67,0.1)]"
                  autoFocus
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder={t.login.password}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:border-[#8C7343] focus:outline-none transition-all duration-300 focus:shadow-[0_0_0_3px_rgba(140,115,67,0.1)]"
                />
              </div>
              
              {error && (
                <p className="text-red-500 text-sm text-center animate-fadeIn">{error}</p>
              )}
              
              <button
                type="submit"
                className="w-full py-3 bg-[#8C7343] text-white rounded-xl hover:bg-[#6B5A35] transition-all duration-300 font-medium hover:shadow-lg active:scale-95"
              >
                {t.login.submit}
              </button>
            </form>
            
            <button 
              onClick={() => setShowLogin(false)}
              className="w-full mt-3 py-2 text-gray-500 hover:text-gray-700 transition-colors text-sm"
            >
              {t.login.cancel}
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
      `}</style>
    </>
  );
}