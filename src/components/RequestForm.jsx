import { useState } from 'react';

export default function RequestForm({ service, onBack, onSubmit }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: 2,
    roomNumber: '',
    option: service.options[0]
  });
  
  const [errors, setErrors] = useState({});
  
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
      newErrors.roomNumber = 'Room number must be at least 3 digits';
    }
    if (!formData.date) newErrors.date = 'Please select a date';
    if (!formData.time) newErrors.time = 'Please select a time';
    if (formData.guests < 1) newErrors.guests = 'At least 1 guest';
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
    <div className="min-h-screen bg-gray-100 pb-20">
      <div className="bg-white sticky top-0 p-4 border-b flex items-center gap-4">
        <button onClick={onBack} className="text-2xl">←</button>
        <div>
          <span className="text-2xl mr-2">{service.icon}</span>
          <span className="font-semibold">{service.title}</span>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-bold mb-6">Complete your request</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Service */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Service
              </label>
              <input
                type="text"
                value={service.title}
                disabled
                className="w-full px-4 py-3 bg-gray-100 rounded-xl text-gray-600"
              />
            </div>
            
            {/* Option */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Option
              </label>
              <select
                name="option"
                value={formData.option}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl"
              >
                {service.options.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            
            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date 📅
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-4 py-3 border rounded-xl ${
                  errors.date ? 'border-red-500' : 'border-gray-200'
                }`}
              />
              {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
            </div>
            
            {/* Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time 🕐
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl ${
                  errors.time ? 'border-red-500' : 'border-gray-200'
                }`}
              />
              {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
            </div>
            
            {/* Guests */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Guests 👥
              </label>
              <input
                type="number"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                min="1"
                max="10"
                className={`w-full px-4 py-3 border rounded-xl ${
                  errors.guests ? 'border-red-500' : 'border-gray-200'
                }`}
              />
              {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests}</p>}
            </div>
            
            {/* Room Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Room Number 🏠 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="roomNumber"
                value={formData.roomNumber}
                onChange={handleChange}
                placeholder="e.g., 1205"
                className={`w-full px-4 py-3 border rounded-xl font-mono ${
                  errors.roomNumber ? 'border-red-500' : 'border-gray-200'
                }`}
              />
              {errors.roomNumber && <p className="text-red-500 text-xs mt-1">{errors.roomNumber}</p>}
            </div>
            
            <button
              type="submit"
              className="w-full bg-orange-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-orange-700 transition-all"
            >
              Generate Request Code →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}