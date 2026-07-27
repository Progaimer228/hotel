import { useLanguage } from '../i18n/LanguageContext';

export default function SuccessScreen({ requestCode, service, onNewRequest }) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F5F2ED] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Анимированные фоновые пятна */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#8C7343]/5 rounded-full blur-2xl animate-pulse-gold"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#8C7343]/5 rounded-full blur-2xl animate-pulse-gold" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#8C7343]/5 rounded-full blur-3xl animate-pulse-gold" style={{ animationDelay: '2s' }}></div>
      
      {/* Парящие частицы */}
      <div className="absolute top-[15%] right-[20%] w-1.5 h-1.5 bg-[#8C7343] rounded-full shadow-[0_0_15px_#8C7343] animate-float"></div>
      <div className="absolute bottom-[25%] left-[15%] w-1 h-1 bg-[#8C7343] rounded-full shadow-[0_0_10px_#8C7343] animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-[30%] left-[10%] w-1 h-1 bg-[#8C7343] rounded-full shadow-[0_0_12px_#8C7343] animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-[60%] right-[10%] w-0.5 h-0.5 bg-[#8C7343] rounded-full shadow-[0_0_8px_#8C7343] animate-float" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-[10%] right-[30%] w-1 h-1 bg-[#8C7343] rounded-full shadow-[0_0_10px_#8C7343] animate-float" style={{ animationDelay: '1.5s' }}></div>
      
      <div className="max-w-md w-full relative z-10 animate-scaleIn">
        <div className="bg-white rounded-3xl p-10 text-center shadow-xl border border-gray-200 relative overflow-hidden group hover:shadow-2xl transition-shadow duration-500">
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#8C7343]/40 to-transparent"></div>
          
          {/* Галочка с супер-анимацией */}
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-[#8C7343]/20 rounded-full blur-xl animate-pulse-gold"></div>
            <div className="absolute inset-0 bg-[#8C7343]/10 rounded-full blur-2xl animate-ping"></div>
            <div className="relative bg-gradient-to-br from-[#8C7343]/10 to-[#8C7343]/5 rounded-full p-6 border border-[#8C7343]/20 animate-bounce-in">
              {/* SVG галочка с анимацией рисования */}
              <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="30" stroke="#8C7343" strokeWidth="2" fill="#8C7343/10" className="animate-[spin_1s_ease-out]" style={{ transformOrigin: 'center' }} />
                <path 
                  d="M20 32L28 40L44 24" 
                  stroke="#8C7343" 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  fill="none"
                  className="animate-[draw_1s_ease-out_forwards]"
                  style={{ 
                    strokeDasharray: 60, 
                    strokeDashoffset: 60
                  }}
                />
              </svg>
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-[#8C7343] mb-2 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            {t.success.title}
          </h1>
          
          <div className="flex items-center justify-center gap-3 mb-4 animate-fadeIn" style={{ animationDelay: '0.5s' }}>
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#8C7343]/30"></div>
            <span className="text-[#8C7343]/30 text-xs">✦</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#8C7343]/30"></div>
          </div>
          
          <p className="text-gray-600 mb-8 animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
            {t.success.description}
          </p>
          
          <div className="bg-[#F5F2ED] rounded-2xl p-6 mb-8 border border-[#8C7343]/20 relative overflow-hidden group/code hover:border-[#8C7343]/40 transition-all duration-500 hover:shadow-lg animate-fadeInUp" style={{ animationDelay: '0.9s' }}>
            <div className="absolute inset-0 bg-gradient-to-r from-[#8C7343]/5 to-transparent group-hover/code:from-[#8C7343]/10 transition-all duration-500"></div>
            <p className="text-xs text-[#8C7343] uppercase tracking-[0.3em] mb-3 relative z-10">
              {t.success.code}
            </p>
            <p className="text-3xl md:text-4xl font-mono font-bold text-[#8C7343] tracking-wider relative z-10 group-hover/code:scale-105 transition-transform duration-500">
              {requestCode}
            </p>
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8C7343]/20 to-transparent"></div>
          </div>
          
          <div className="text-left space-y-3 mb-8">
            <div className="flex items-start gap-3 p-3 bg-[#F5F2ED] rounded-xl border border-[#8C7343]/10 hover:border-[#8C7343]/30 hover:shadow-md transition-all duration-300 animate-fadeInLeft" style={{ animationDelay: '1.1s' }}>
              <span className="text-lg group-hover:scale-125 transition-transform duration-300">📋</span>
              <p className="text-sm text-gray-700">{t.success.tip1}</p>
            </div>
            <div className="flex items-start gap-3 p-3 bg-[#F5F2ED] rounded-xl border border-[#8C7343]/10 hover:border-[#8C7343]/30 hover:shadow-md transition-all duration-300 animate-fadeInLeft" style={{ animationDelay: '1.3s' }}>
              <span className="text-lg group-hover:scale-125 transition-transform duration-300">🏨</span>
              <p className="text-sm text-gray-700">{t.success.tip2}</p>
            </div>
            <div className="flex items-start gap-3 p-3 bg-[#F5F2ED] rounded-xl border border-[#8C7343]/10 hover:border-[#8C7343]/30 hover:shadow-md transition-all duration-300 animate-fadeInLeft" style={{ animationDelay: '1.5s' }}>
              <span className="text-lg group-hover:scale-125 transition-transform duration-300">✨</span>
              <p className="text-sm text-gray-700">{t.success.tip3}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 mb-6 animate-fadeIn" style={{ animationDelay: '1.7s' }}>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#8C7343]/20"></div>
            <div className="flex gap-1">
              <span className="w-1 h-1 rounded-full bg-[#8C7343]/30 animate-pulse-gold"></span>
              <span className="w-1 h-1 rounded-full bg-[#8C7343]/60 animate-pulse-gold" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-1 h-1 rounded-full bg-[#8C7343]/30 animate-pulse-gold" style={{ animationDelay: '0.4s' }}></span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#8C7343]/20"></div>
          </div>
          
          {/* Кнопка с улучшенной анимацией */}
          <div className="animate-fadeInUp" style={{ animationDelay: '1.9s' }}>
            <button
              onClick={onNewRequest}
              className="group relative w-full py-5 bg-[#8C7343] text-white font-bold text-lg rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_0_50px_rgba(140,115,67,0.4)] hover:scale-[1.02] active:scale-[0.98]"
            >
              {/* Блестящий градиент */}
              <span className="absolute inset-0 bg-gradient-to-r from-[#8C7343] via-[#A68A4F] to-[#8C7343] bg-[length:200%_100%] animate-[shimmer_2s_infinite]"></span>
              
              {/* Текст */}
              <span className="relative z-10 flex items-center justify-center gap-3">
                <span>{t.success.newRequest.replace('→', '')}</span>
                <span className="inline-block transition-all duration-500 group-hover:translate-x-2 group-hover:scale-125">→</span>
              </span>
              
              {/* Эффект при наведении */}
              <span className="absolute inset-0 bg-[#6B5A35] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              
              {/* Эффект волны при клике */}
              <span className="absolute inset-0 bg-white/30 opacity-0 group-active:opacity-100 transition-opacity duration-0 scale-0 group-active:scale-100 rounded-2xl"></span>
            </button>
            
            <p className="text-center text-gray-500 text-xs mt-4 tracking-wider animate-fadeIn" style={{ animationDelay: '2.1s' }}>
              {t.success.thankYou}
            </p>
          </div>
        </div>
        
        <div className="mt-6 flex justify-center items-center gap-4 animate-fadeIn" style={{ animationDelay: '2.3s' }}>
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#8C7343]/20"></div>
          <span className="text-[#8C7343]/40 text-[10px] tracking-[0.3em]">★ FIVE STAR LUXURY ★</span>
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#8C7343]/20"></div>
        </div>
      </div>

      {/* Добавляем keyframes для галочки */}
      <style>{`
        @keyframes draw {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
}