import { useLanguage } from '../i18n/LanguageContext';

export default function ServiceCard({ service, onClick }) {
  const { language } = useLanguage();
  
  const title = service.title?.[language] || service.title?.en || service.title;
  const shortDesc = service.shortDescription?.[language] || service.shortDescription?.en || service.shortDescription;
  const location = service.location?.[language] || service.location?.en || service.location;
  const options = service.options?.[language] || service.options?.en || service.options;

  return (
    <div 
      onClick={() => onClick({...service, title, shortDescription: shortDesc, location, options})}
      className="group bg-white rounded-xl h-full flex flex-col cursor-pointer border border-gray-200 hover:border-[#8C7343]/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden"
    >
      {/* Шиммер-эффект при наведении */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none z-10"></div>
      
      {/* Изображение */}
      <div className="relative h-48 flex-shrink-0 rounded-t-xl overflow-hidden">
        <img 
          src={service.image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#8C7343] text-xs font-mono px-3 py-1.5 rounded-full transform group-hover:scale-110 group-hover:bg-[#8C7343] group-hover:text-white transition-all duration-500 shadow-sm">
          {service.code}
        </div>
        
        <div className="absolute bottom-3 left-3 text-3xl opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
          {service.icon}
        </div>
      </div>
      
      {/* Контент */}
      <div className="p-5 flex flex-col flex-1">
        {/* Категория */}
        <span className="text-xs px-3 py-1.5 bg-[#8C7343]/10 text-[#8C7343] rounded-full w-fit mb-3 group-hover:bg-[#8C7343] group-hover:text-white transition-all duration-500">
          {service.category}
        </span>
        
        {/* Название */}
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-[#8C7343] transition-colors duration-300">
          {title}
        </h3>
        
        {/* Описание */}
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 min-h-[40px]">
          {shortDesc}
        </p>
        
        {/* Опции */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {options.slice(0, 3).map((option, index) => (
            <span 
              key={index}
              className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full text-center min-w-[60px] hover:bg-[#8C7343]/10 hover:text-[#8C7343] hover:scale-105 transition-all duration-300 cursor-default"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {option}
            </span>
          ))}
        </div>
        
        {/* Спейсер */}
        <div className="flex-1"></div>
        
        {/* Нижняя строка */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 group-hover:border-[#8C7343]/20 transition-colors duration-500">
          <span className="text-[#8C7343] font-semibold text-sm group-hover:scale-110 transition-transform duration-300 origin-left">
            {service.price}
          </span>
          <span className="text-gray-400 text-xs flex items-center gap-1 group-hover:text-gray-600 transition-colors duration-300">
            <span className="group-hover:rotate-12 transition-transform duration-500 inline-block">🕐</span>
            {service.time}
          </span>
        </div>
      </div>
      
      {/* Индикатор наведения */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#8C7343] to-[#6B5A35] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </div>
  );
}