import { useLanguage } from '../i18n/LanguageContext';

export default function ServiceDetails({ service, onBack, onBook }) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F5F2ED] pb-20">
      <div className="fixed top-40 right-20 w-64 h-64 bg-[#8C7343]/5 rounded-full blur-2xl pointer-events-none"></div>
      <div className="fixed bottom-20 left-10 w-80 h-80 bg-[#8C7343]/5 rounded-full blur-2xl pointer-events-none"></div>
      
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={service.image} 
            alt={service.title}
            className="w-full h-full object-cover transform scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F5F2ED] via-[#F5F2ED]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5F2ED]/30 to-transparent"></div>
        </div>
        
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#8C7343]/40 to-transparent"></div>
        
        <button 
          onClick={onBack}
          className="absolute top-6 left-6 group bg-white/80 backdrop-blur-md rounded-full p-3.5 shadow-xl border border-[#8C7343]/20 hover:border-[#8C7343]/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(140,115,67,0.2)]"
        >
          <span className="text-gray-700 text-xl group-hover:text-[#8C7343] transition-colors duration-300">←</span>
        </button>
        
        <div className="absolute top-6 right-6">
          <span className="bg-white/80 backdrop-blur-sm text-[#8C7343] text-xs uppercase tracking-[0.3em] px-4 py-2 rounded-full border border-[#8C7343]/30">
            {t.serviceDetails.exclusive}
          </span>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-3xl mx-auto">
            <div className="inline-block mb-3 p-3 bg-white/80 backdrop-blur-sm rounded-2xl border border-[#8C7343]/20">
              <span className="text-5xl md:text-6xl">{service.icon}</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-2">
              {service.title}
            </h1>
            
            <div className="flex items-center gap-4">
              <span className="text-2xl md:text-3xl font-bold text-[#8C7343]">
                {service.price}
              </span>
              <div className="w-px h-8 bg-[#8C7343]/30"></div>
              <span className="text-[#8C7343]/70 text-sm tracking-wider">{t.serviceDetails.premium}</span>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8C7343]/30 to-transparent"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-200">
          
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-6 bg-gradient-to-b from-[#8C7343] to-[#6B5A35] rounded-full"></div>
              <h2 className="text-lg font-semibold text-gray-800">{t.serviceDetails.about}</h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              {service.fullDescription}
            </p>
          </div>
          
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#8C7343]/20"></div>
            <span className="text-[#8C7343]/40 text-xs tracking-[0.3em]">{t.serviceDetails.details}</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#8C7343]/20"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-[#F5F2ED] rounded-xl p-4 border border-[#8C7343]/10 hover:border-[#8C7343]/30 transition-all duration-300">
              <div className="text-[#8C7343] text-sm mb-1">{t.serviceDetails.time}</div>
              <div className="text-gray-800 font-medium">{service.time}</div>
            </div>
            <div className="bg-[#F5F2ED] rounded-xl p-4 border border-[#8C7343]/10 hover:border-[#8C7343]/30 transition-all duration-300">
              <div className="text-[#8C7343] text-sm mb-1">{t.serviceDetails.location}</div>
              <div className="text-gray-800 font-medium">{service.location}</div>
            </div>
            <div className="bg-[#F5F2ED] rounded-xl p-4 border border-[#8C7343]/10 hover:border-[#8C7343]/30 transition-all duration-300">
              <div className="text-[#8C7343] text-sm mb-1">{t.serviceDetails.category}</div>
              <div className="text-gray-800 font-medium">{service.category}</div>
            </div>
            <div className="bg-[#F5F2ED] rounded-xl p-4 border border-[#8C7343]/10 hover:border-[#8C7343]/30 transition-all duration-300">
              <div className="text-[#8C7343] text-sm mb-1">{t.serviceDetails.code}</div>
              <div className="text-gray-800 font-mono text-sm">{service.code}</div>
            </div>
          </div>
          
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-6 bg-gradient-to-b from-[#8C7343] to-[#6B5A35] rounded-full"></div>
              <h2 className="text-lg font-semibold text-gray-800">{t.serviceDetails.options}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {service.options.map((opt, index) => (
                <span
                  key={opt}
                  className="px-5 py-2.5 bg-[#F5F2ED] rounded-full text-sm text-gray-600 border border-[#8C7343]/10 hover:border-[#8C7343]/30 hover:text-[#8C7343] transition-all duration-300 cursor-default"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {opt}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#8C7343]/20"></div>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8C7343]/30"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#8C7343]/60"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#8C7343]/30"></span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#8C7343]/20"></div>
          </div>
          
          <button 
            onClick={() => onBook(service)}
            className="group relative w-full py-5 bg-[#8C7343] text-white font-bold text-lg rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_50px_rgba(140,115,67,0.3)] hover:scale-[1.02]"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              {t.serviceDetails.bookNow}
            </span>
            <span className="absolute inset-0 bg-[#6B5A35] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </button>
          
          <p className="text-center text-gray-500 text-xs mt-4 tracking-wider">
            {t.serviceDetails.secure}
          </p>
        </div>
      </div>
    </div>
  );
}