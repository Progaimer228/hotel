import { useLanguage } from '../i18n/LanguageContext';

export default function Hero({ onExploreClick }) {
  const { t } = useLanguage();
  
  const handleClick = () => {
    if (onExploreClick) {
      onExploreClick();
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-[#8C7343]/10 via-[#F5F2ED] to-[#F5F2ED] text-gray-800 py-28 md:py-36 overflow-hidden">
      
      {/* Геометрический узор — без вращения */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, #8C7343 0.5px, transparent 0.5px),
            radial-gradient(circle at 75% 75%, #8C7343 0.5px, transparent 0.5px),
            radial-gradient(circle at 50% 50%, #8C7343 1px, transparent 1px),
            linear-gradient(45deg, transparent 48%, #8C7343 48%, #8C7343 52%, transparent 52%),
            linear-gradient(-45deg, transparent 48%, #8C7343 48%, #8C7343 52%, transparent 52%)
          `,
          backgroundSize: '80px 80px, 80px 80px, 160px 160px, 40px 40px, 40px 40px',
          backgroundPosition: '0 0, 40px 40px, 0 0, 0 0, 0 0'
        }}></div>
      </div>
      
      {/* Колонны */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, transparent 0%, #8C7343 0.5px, transparent 0.5px),
            linear-gradient(to right, transparent 0%, #8C7343 0.5px, transparent 0.5px)
          `,
          backgroundSize: '120px 100%, 240px 100%',
          backgroundPosition: '0 0, 120px 0'
        }}></div>
      </div>
      
      {/* Светящиеся пятна с мягкой пульсацией */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse at 20% 50%, #8C7343 0%, transparent 50%),
            radial-gradient(ellipse at 80% 50%, #8C7343 0%, transparent 50%),
            radial-gradient(ellipse at 50% 0%, #8C7343 0%, transparent 50%),
            radial-gradient(ellipse at 50% 100%, #8C7343 0%, transparent 50%)
          `
        }}></div>
      </div>
      
      {/* Центральное сияние с мягкой пульсацией */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,_rgba(140,115,67,0.08)_0%,_rgba(140,115,67,0.03)_40%,_transparent_70%)] pointer-events-none animate-pulse"></div>
      
      {/* Угловые свечения */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_top_left,_rgba(140,115,67,0.1)_0%,_transparent_70%)] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_bottom_right,_rgba(140,115,67,0.1)_0%,_transparent_70%)] pointer-events-none"></div>
      
      {/* Парящие частицы */}
      <div className="absolute inset-0 opacity-[0.06]">
        <div className="absolute top-[15%] left-[10%] w-0.5 h-0.5 bg-[#8C7343] rounded-full shadow-[0_0_8px_#8C7343] animate-pulse"></div>
        <div className="absolute top-[25%] right-[15%] w-0.5 h-0.5 bg-[#8C7343] rounded-full shadow-[0_0_8px_#8C7343] animate-pulse" style={{ animationDelay: '0.7s' }}></div>
        <div className="absolute top-[40%] left-[20%] w-0.5 h-0.5 bg-[#8C7343] rounded-full shadow-[0_0_8px_#8C7343] animate-pulse" style={{ animationDelay: '1.4s' }}></div>
        <div className="absolute bottom-[30%] right-[10%] w-0.5 h-0.5 bg-[#8C7343] rounded-full shadow-[0_0_8px_#8C7343] animate-pulse" style={{ animationDelay: '2.1s' }}></div>
        <div className="absolute bottom-[20%] left-[30%] w-0.5 h-0.5 bg-[#8C7343] rounded-full shadow-[0_0_8px_#8C7343] animate-pulse" style={{ animationDelay: '0.3s' }}></div>
        <div className="absolute top-[60%] right-[25%] w-0.5 h-0.5 bg-[#8C7343] rounded-full shadow-[0_0_8px_#8C7343] animate-pulse" style={{ animationDelay: '1.8s' }}></div>
        {/* Парящие частицы */}
        <div className="absolute top-[10%] right-[40%] w-1 h-1 bg-[#8C7343] rounded-full shadow-[0_0_12px_#8C7343] animate-float"></div>
        <div className="absolute bottom-[40%] left-[25%] w-1 h-1 bg-[#8C7343] rounded-full shadow-[0_0_12px_#8C7343] animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-[50%] right-[30%] w-0.5 h-0.5 bg-[#8C7343] rounded-full shadow-[0_0_10px_#8C7343] animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Двойная золотая линия сверху */}
      <div className="absolute top-0 left-0 right-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#8C7343]/50 to-transparent"></div>
        <div className="absolute top-[2px] left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#8C7343]/20 to-transparent"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
        {/* Звёзды с появлением */}
        <div className="flex justify-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <span 
              key={i} 
              className="text-[#8C7343] text-2xl drop-shadow-[0_0_8px_rgba(140,115,67,0.3)] animate-fadeInUp hover:scale-125 transition-transform duration-300 cursor-default"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              ★
            </span>
          ))}
        </div>
        
        {/* Бейдж */}
        <div className="inline-block mb-8 animate-scaleIn" style={{ animationDelay: '0.3s' }}>
          <span className="relative inline-block border border-[#8C7343]/40 text-[#8C7343] text-xs uppercase tracking-[0.4em] px-8 py-3 bg-[#8C7343]/5 backdrop-blur-sm hover:bg-[#8C7343]/10 transition-all duration-500">
            <span className="absolute -left-[1px] top-1/2 -translate-y-1/2 w-1 h-1 bg-[#8C7343]/60 rounded-full animate-pulse"></span>
            <span className="absolute -right-[1px] top-1/2 -translate-y-1/2 w-1 h-1 bg-[#8C7343]/60 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></span>
            {t.hero.badge}
          </span>
        </div>
        
        {/* Заголовок */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
          <span className="relative inline-block text-[#8C7343] drop-shadow-[0_0_30px_rgba(140,115,67,0.15)] hover:scale-105 transition-transform duration-500">
            {t.hero.title}
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#8C7343]/40 to-transparent"></span>
          </span>
        </h1>
        
        {/* Подзаголовок */}
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-2 animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
          {t.hero.subtitle1} <span className="text-[#8C7343] font-medium hover:text-[#6B5A35] transition-colors duration-300">{t.hero.subtitle2}</span> {t.hero.subtitle3} 
          <span className="text-[#8C7343] font-medium hover:text-[#6B5A35] transition-colors duration-300"> {t.hero.subtitle4}</span>
        </p>
        
        <p className="text-gray-500 max-w-xl mx-auto text-sm md:text-base animate-fadeInUp" style={{ animationDelay: '0.9s' }}>
          {t.hero.description}
        </p>
        
        {/* Кнопка */}
        <div className="mt-10 animate-fadeInUp" style={{ animationDelay: '1.1s' }}>
          <button 
            onClick={handleClick}
            type="button"
            className="group relative inline-block px-10 py-4 bg-[#8C7343] text-white font-semibold rounded-full overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(140,115,67,0.3)] active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2">
              {t.hero.button}
              <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
            </span>
            <span className="absolute inset-0 bg-[#6B5A35] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
          </button>
        </div>
      </div>
      
      {/* Двойная золотая линия снизу */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#8C7343]/40 to-transparent"></div>
        <div className="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-1/4 h-px bg-gradient-to-r from-transparent via-[#8C7343]/15 to-transparent"></div>
      </div>
    </section>
  );
}