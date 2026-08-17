import { useLanguage } from '../i18n/LanguageContext';

export default function ServiceDetails({ service, onBack, onBook }) {
  const { t, language } = useLanguage();
  
  const title = service.title?.[language] || service.title?.en || service.title;
  const fullDesc = service.fullDescription?.[language] || service.fullDescription?.en || service.fullDescription;
  const location = service.location?.[language] || service.location?.en || service.location;
  const options = service.options?.[language] || service.options?.en || service.options;

  return (
    <div className="min-h-screen bg-[#F5F2ED] pb-20">
      <div className="fixed top-40 right-20 w-64 h-64 bg-[#8C7343]/5 rounded-full blur-2xl pointer-events-none"></div>
      <div className="fixed bottom-20 left-10 w-80 h-80 bg-[#8C7343]/5 rounded-full blur-2xl pointer-events-none"></div>
      
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={service.image} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F5F2ED] via-[#F5F2ED]/60 to-transparent"></div>
        </div>
        
        <button onClick={onBack} className="absolute top-6 left-6 bg-white/80 backdrop-blur-md rounded-full p-3.5 shadow-xl border border-[#8C7343]/20">
          <span className="text-gray-700 text-xl">←</span>
        </button>
        
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-2">{title}</h1>
            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold text-[#8C7343]">{service.price}</span>
              <span className="text-[#8C7343]/70 text-sm">{t.serviceDetails.premium}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-200">
          <p className="text-gray-600 leading-relaxed text-base md:text-lg mb-8">{fullDesc}</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-[#F5F2ED] rounded-xl p-4">
              <div className="text-[#8C7343] text-sm mb-1">{t.serviceDetails.time}</div>
              <div className="text-gray-800 font-medium">{service.time}</div>
            </div>
            <div className="bg-[#F5F2ED] rounded-xl p-4">
              <div className="text-[#8C7343] text-sm mb-1">{t.serviceDetails.location}</div>
              <div className="text-gray-800 font-medium">{location}</div>
            </div>
            <div className="bg-[#F5F2ED] rounded-xl p-4">
              <div className="text-[#8C7343] text-sm mb-1">{t.serviceDetails.category}</div>
              <div className="text-gray-800 font-medium">{service.category}</div>
            </div>
            <div className="bg-[#F5F2ED] rounded-xl p-4">
              <div className="text-[#8C7343] text-sm mb-1">{t.serviceDetails.code}</div>
              <div className="text-gray-800 font-mono text-sm">{service.code}</div>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">{t.serviceDetails.options}</h2>
            <div className="flex flex-wrap gap-3">
              {options.map((opt) => (
                <span key={opt} className="px-5 py-2.5 bg-[#F5F2ED] rounded-full text-sm text-gray-600">
                  {opt}
                </span>
              ))}
            </div>
          </div>
          
          <button 
            onClick={() => onBook({...service, title, fullDescription: fullDesc, location, options})}
            className="w-full py-5 bg-[#8C7343] text-white font-bold text-lg rounded-2xl hover:bg-[#6B5A35] transition-all duration-300 hover:scale-[1.02]"
          >
            {t.serviceDetails.bookNow}
          </button>
        </div>
      </div>
    </div>
  );
}