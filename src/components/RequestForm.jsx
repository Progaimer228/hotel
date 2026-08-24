import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export default function RequestForm({ service, onBack, onSubmit }) {
  const { t, language } = useLanguage();
  
  const title = typeof service.title === 'object' 
    ? (service.title?.[language] || service.title?.en || 'Service')
    : service.title;
    
  const options = typeof service.options === 'object' && !Array.isArray(service.options)
    ? (service.options?.[language] || service.options?.en || [])
    : service.options || [];
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: 2,
    roomNumber: '',
    option: options[0] || ''
  });
  
  const [errors, setErrors] = useState({});
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };
  
  const validate = () => {
    const newErrors = {};
    if (!formData.roomNumber || formData.roomNumber.length < 3) newErrors.roomNumber = t.requestForm.errors.roomNumber;
    if (!formData.date) newErrors.date = t.requestForm.errors.date;
    if (!formData.time) newErrors.time = t.requestForm.errors.time;
    if (formData.guests < 1) newErrors.guests = t.requestForm.errors.guests;
    return newErrors;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Форма отправлена!');
    console.log('Данные:', formData);
    
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    console.log('Вызываю onSubmit');
    onSubmit(formData);
  };
  
  return (
    <div className="min-h-screen bg-[#F5F2ED] pb-20">
      <div className="bg-white sticky top-0 z-50 p-4 border-b border-[#8C7343]/20 shadow-sm">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-[#8C7343]/10 rounded-full">
            <span className="text-gray-700 text-2xl">←</span>
          </button>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{service.icon || '🛎️'}</span>
            <div>
              <span className="text-gray-800 font-semibold text-lg">{title}</span>
              <p className="text-[#8C7343] text-xs">{t.requestForm.completeReservation}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200">
          <h2 className="text-2xl font-bold text-[#8C7343] text-center mb-6">{t.requestForm.title}</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-medium text-[#8C7343] uppercase mb-2">{t.requestForm.service}</label>
              <input type="text" value={title} disabled className="w-full px-5 py-4 bg-[#F5F2ED] rounded-2xl text-gray-500 border border-[#8C7343]/10" />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[#8C7343] uppercase mb-2">{t.requestForm.selectOption}</label>
              <select name="option" value={formData.option} onChange={handleChange} className="w-full px-5 py-4 bg-[#F5F2ED] border border-[#8C7343]/10 rounded-2xl text-gray-800">
                {options.map(opt => <option key={opt} value={opt} className="bg-white">{opt}</option>)}
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[#8C7343] uppercase mb-2">{t.requestForm.date}</label>
              <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full px-5 py-4 bg-[#F5F2ED] border border-[#8C7343]/10 rounded-2xl text-gray-800" />
              {errors.date && <p className="text-red-500 text-xs mt-2">⚠️ {errors.date}</p>}
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[#8C7343] uppercase mb-2">{t.requestForm.time}</label>
              <input type="time" name="time" value={formData.time} onChange={handleChange} className="w-full px-5 py-4 bg-[#F5F2ED] border border-[#8C7343]/10 rounded-2xl text-gray-800" />
              {errors.time && <p className="text-red-500 text-xs mt-2">⚠️ {errors.time}</p>}
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[#8C7343] uppercase mb-2">{t.requestForm.guests}</label>
              <input type="number" name="guests" value={formData.guests} onChange={handleChange} min="1" max="10" className="w-full px-5 py-4 bg-[#F5F2ED] border border-[#8C7343]/10 rounded-2xl text-gray-800" />
              {errors.guests && <p className="text-red-500 text-xs mt-2">⚠️ {errors.guests}</p>}
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[#8C7343] uppercase mb-2">{t.requestForm.roomNumber} *</label>
              <input type="text" name="roomNumber" value={formData.roomNumber} onChange={handleChange} placeholder={t.requestForm.placeholder.room} className="w-full px-5 py-4 bg-[#F5F2ED] border border-[#8C7343]/10 rounded-2xl text-gray-800 font-mono text-lg" />
              {errors.roomNumber && <p className="text-red-500 text-xs mt-2">⚠️ {errors.roomNumber}</p>}
            </div>
            
            <button type="submit" className="w-full py-5 bg-[#8C7343] text-white font-bold text-lg rounded-2xl hover:bg-[#6B5A35] transition-all">
              {t.requestForm.submit}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}