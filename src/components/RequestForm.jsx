import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export default function RequestForm({ service, onBack, onSubmit }) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: 2,
    roomNumber: '',
    option: service.options[0]
  });
  
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const validate = () => {
    const newErrors = {};
    if (!formData.roomNumber || formData.roomNumber.length < 3) {
      newErrors.roomNumber = t.requestForm.errors.roomNumber;
    }
    if (!formData.date) newErrors.date = t.requestForm.errors.date;
    if (!formData.time) newErrors.time = t.requestForm.errors.time;
    if (formData.guests < 1) newErrors.guests = t.requestForm.errors.guests;
    return newErrors;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit(formData);
  };
  
  return (
    <div className="min-h-screen bg-[#F5F2ED] pb-20">
      <div className="fixed top-40 right-20 w-64 h-64 bg-[#8C7343]/5 rounded-full blur-2xl pointer-events-none animate-pulse"></div>
      <div className="fixed bottom-20 left-10 w-80 h-80 bg-[#8C7343]/5 rounded-full blur-2xl pointer-events-none animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      {/* Sticky Header с анимацией */}
      <div className="bg-white sticky top-0 z-50 p-4 border-b border-[#8C7343]/20 shadow-sm animate-slideDown">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button 
            onClick={onBack} 
            className="group p-2 hover:bg-[#8C7343]/10 rounded-full transition-all duration-300 hover:scale-110 active:scale-90"
          >
            <span className="text-gray-700 text-2xl group-hover:text-[#8C7343] transition-colors duration-300 group-hover:-translate-x-1 inline-block">←</span>
          </button>
          <div className="flex items-center gap-3">
            <span className="text-3xl animate-float">{service.icon}</span>
            <div>
              <span className="text-gray-800 font-semibold text-lg">{service.title}</span>
              <p className="text-[#8C7343] text-xs tracking-wider">{t.requestForm.completeReservation}</p>
            </div>
          </div>
          <div className="ml-auto">
            <span className="text-[#8C7343]/60 text-xs tracking-[0.2em] border border-[#8C7343]/20 px-3 py-1 rounded-full animate-pulse">
              {t.requestForm.step}
            </span>
          </div>
        </div>
      </div>
      
      {/* Форма */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200 animate-scaleIn">
          
          {/* Заголовок */}
          <div className="text-center mb-8">
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(3)].map((_, i) => (
                <span key={i} className="text-[#8C7343]/30 text-xs animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>◆</span>
              ))}
            </div>
            <h2 className="text-2xl font-bold text-[#8C7343] animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              {t.requestForm.title}
            </h2>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#8C7343]/40 to-transparent mx-auto mt-3 animate-scaleIn" style={{ animationDelay: '0.2s' }}></div>
            <p className="text-gray-500 text-sm mt-2 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>{t.requestForm.description}</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Service - disabled */}
            <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <label className="block text-xs font-medium text-[#8C7343] uppercase tracking-wider mb-2 transition-colors duration-300">
                {t.requestForm.service}
              </label>
              <div className="relative group">
                <input
                  type="text"
                  value={service.title}
                  disabled
                  className="w-full px-5 py-4 bg-[#F5F2ED] rounded-2xl text-gray-500 border border-[#8C7343]/10 cursor-not-allowed transition-all duration-300"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C7343]/30 text-sm group-hover:scale-125 transition-transform duration-300">★</span>
              </div>
            </div>
            
            {/* Option - select */}
            <div className="animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
              <label className="block text-xs font-medium text-[#8C7343] uppercase tracking-wider mb-2">
                {t.requestForm.selectOption}
              </label>
              <div className="relative group">
                <select
                  name="option"
                  value={formData.option}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-[#F5F2ED] border border-[#8C7343]/10 rounded-2xl text-gray-800 appearance-none focus:border-[#8C7343]/40 focus:outline-none focus:shadow-[0_0_0_3px_rgba(140,115,67,0.1)] transition-all duration-300 cursor-pointer hover:border-[#8C7343]/30"
                >
                  {service.options.map(opt => (
                    <option key={opt} value={opt} className="bg-white">{opt}</option>
                  ))}
                </select>
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C7343]/40 group-hover:text-[#8C7343] transition-all duration-300 group-hover:translate-y-[-40%]">▼</span>
              </div>
            </div>
            
            {/* Разделитель */}
            <div className="flex items-center gap-4 py-2 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#8C7343]/20"></div>
              <span className="text-[#8C7343]/30 text-[10px] tracking-[0.3em]">✦ DETAILS ✦</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#8C7343]/20"></div>
            </div>
            
            {/* Date */}
            <div className="animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
              <label className={`block text-xs font-medium uppercase tracking-wider mb-2 transition-colors duration-300 ${focusedField === 'date' ? 'text-[#8C7343]' : 'text-[#8C7343]'}`}>
                {t.requestForm.date}
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                onFocus={() => setFocusedField('date')}
                onBlur={() => setFocusedField(null)}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-5 py-4 bg-[#F5F2ED] border rounded-2xl text-gray-800 focus:outline-none transition-all duration-300 hover:border-[#8C7343]/30 focus:shadow-[0_0_0_3px_rgba(140,115,67,0.1)] ${
                  errors.date ? 'border-red-400 focus:border-red-500 shake' : 'border-[#8C7343]/10 focus:border-[#8C7343]/40'
                }`}
              />
              {errors.date && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1 animate-fadeIn">
                  <span className="animate-pulse">⚠️</span> {errors.date}
                </p>
              )}
            </div>
            
            {/* Time */}
            <div className="animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
              <label className="block text-xs font-medium text-[#8C7343] uppercase tracking-wider mb-2">
                {t.requestForm.time}
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className={`w-full px-5 py-4 bg-[#F5F2ED] border rounded-2xl text-gray-800 focus:outline-none transition-all duration-300 hover:border-[#8C7343]/30 focus:shadow-[0_0_0_3px_rgba(140,115,67,0.1)] ${
                  errors.time ? 'border-red-400 focus:border-red-500 shake' : 'border-[#8C7343]/10 focus:border-[#8C7343]/40'
                }`}
              />
              {errors.time && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1 animate-fadeIn">
                  <span className="animate-pulse">⚠️</span> {errors.time}
                </p>
              )}
            </div>
            
            {/* Guests */}
            <div className="animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
              <label className="block text-xs font-medium text-[#8C7343] uppercase tracking-wider mb-2">
                {t.requestForm.guests}
              </label>
              <div className="relative group">
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  min="1"
                  max="10"
                  className={`w-full px-5 py-4 bg-[#F5F2ED] border rounded-2xl text-gray-800 focus:outline-none transition-all duration-300 hover:border-[#8C7343]/30 focus:shadow-[0_0_0_3px_rgba(140,115,67,0.1)] ${
                    errors.guests ? 'border-red-400 focus:border-red-500 shake' : 'border-[#8C7343]/10 focus:border-[#8C7343]/40'
                  }`}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm group-hover:text-[#8C7343] transition-colors duration-300">{t.requestForm.persons}</span>
              </div>
              {errors.guests && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1 animate-fadeIn">
                  <span className="animate-pulse">⚠️</span> {errors.guests}
                </p>
              )}
            </div>
            
            {/* Room Number */}
            <div className="animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
              <label className="block text-xs font-medium text-[#8C7343] uppercase tracking-wider mb-2">
                {t.requestForm.roomNumber} <span className="text-[#8C7343] animate-pulse">*</span>
              </label>
              <div className="relative group">
                <input
                  type="text"
                  name="roomNumber"
                  value={formData.roomNumber}
                  onChange={handleChange}
                  placeholder={t.requestForm.placeholder.room}
                  className={`w-full px-5 py-4 bg-[#F5F2ED] border rounded-2xl text-gray-800 font-mono text-lg focus:outline-none transition-all duration-300 hover:border-[#8C7343]/30 focus:shadow-[0_0_0_3px_rgba(140,115,67,0.1)] ${
                    errors.roomNumber ? 'border-red-400 focus:border-red-500 shake' : 'border-[#8C7343]/10 focus:border-[#8C7343]/40'
                  }`}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C7343]/30 text-sm group-hover:text-[#8C7343] group-hover:scale-110 transition-all duration-300">#</span>
              </div>
              {errors.roomNumber && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1 animate-fadeIn">
                  <span className="animate-pulse">⚠️</span> {errors.roomNumber}
                </p>
              )}
            </div>
            
            {/* Разделитель */}
            <div className="flex items-center gap-4 pt-4 animate-fadeIn" style={{ animationDelay: '0.9s' }}>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#8C7343]/20"></div>
              <div className="flex gap-1">
                <span className="w-1 h-1 rounded-full bg-[#8C7343]/30 animate-pulse"></span>
                <span className="w-1 h-1 rounded-full bg-[#8C7343]/60 animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-1 h-1 rounded-full bg-[#8C7343]/30 animate-pulse" style={{ animationDelay: '0.4s' }}></span>
              </div>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#8C7343]/20"></div>
            </div>
            
            {/* Кнопка отправки */}
            <div className="animate-fadeInUp" style={{ animationDelay: '1s' }}>
              <button
                type="submit"
                className="group relative w-full py-5 bg-[#8C7343] text-white font-bold text-lg rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_0_50px_rgba(140,115,67,0.3)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {t.requestForm.submit}
                </span>
                <span className="absolute inset-0 bg-[#6B5A35] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                {/* Эффект волны */}
                <span className="absolute inset-0 bg-white/20 opacity-0 group-active:opacity-100 transition-opacity duration-0"></span>
              </button>
              
              <p className="text-center text-gray-500 text-xs mt-4 tracking-wider animate-fadeIn" style={{ animationDelay: '1.1s' }}>
                {t.requestForm.confirm}
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}