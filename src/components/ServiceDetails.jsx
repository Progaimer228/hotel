export default function ServiceDetails({ service, onBack, onBook }) {
  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      {/* Кнопка назад и картинка */}
      <div className="relative h-64 md:h-96">
        <img 
          src={service.image} 
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <button 
          onClick={onBack}
          className="absolute top-5 left-5 bg-white rounded-full p-3 shadow-lg text-xl"
        >
          ←
        </button>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
          <div className="text-white">
            <div className="text-5xl mb-2">{service.icon}</div>
            <h1 className="text-2xl md:text-3xl font-bold">{service.title}</h1>
            <p className="text-orange-400 font-semibold mt-1">{service.price}</p>
          </div>
        </div>
      </div>
      
      {/* Контент */}
      <div className="max-w-3xl mx-auto px-4 -mt-6 relative">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          
          {/* Описание */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">About</h2>
            <p className="text-gray-600 leading-relaxed">{service.fullDescription}</p>
          </div>
          
          {/* Детали */}
          <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
            <div>
              <div className="text-xs text-gray-500">🕐 Time</div>
              <div className="font-medium">{service.time}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">📍 Location</div>
              <div className="font-medium">{service.location}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">🏷️ Category</div>
              <div className="font-medium">{service.category}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">⭐ Service Code</div>
              <div className="font-medium font-mono">{service.code}</div>
            </div>
          </div>
          
          {/* Опции */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Options</h2>
            <div className="flex flex-wrap gap-2">
              {service.options.map(opt => (
                <span
                  key={opt}
                  className="px-4 py-2 bg-gray-100 rounded-full text-sm"
                >
                  {opt}
                </span>
              ))}
            </div>
          </div>
          
          {/* Кнопка бронирования */}
          <button 
            onClick={() => onBook(service)}
            className="w-full bg-orange-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-orange-700 transition-all"
          >
            Book Now →
          </button>
        </div>
      </div>
    </div>
  );
}