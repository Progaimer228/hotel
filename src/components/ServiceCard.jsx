export default function ServiceCard({ service, onClick }) {
  return (
    <div 
      className="bg-white rounded-2xl overflow-hidden shadow-lg cursor-pointer hover:shadow-xl transition-all"
      onClick={() => onClick(service)}
    >
      <img 
        src={service.image} 
        alt={service.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg">{service.title}</h3>
          <span className="text-2xl">{service.icon}</span>
        </div>
        <p className="text-gray-500 text-sm mb-3">{service.shortDescription}</p>
        <div className="flex justify-between items-center">
          <span className="text-orange-600 font-bold">{service.price}</span>
          <button className="bg-orange-600 text-white px-4 py-2 rounded-full text-sm">
            Choose →
          </button>
        </div>
      </div>
    </div>
  );
}