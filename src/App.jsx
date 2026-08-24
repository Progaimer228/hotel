import { useState, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import ServiceDetails from './components/ServiceDetails';
import RequestForm from './components/RequestForm';
import SuccessScreen from './components/SuccessScreen';
import StaffPanel from './components/StaffPanel';
import ChatSupport from './components/ChatSupport';
import { services } from './data/services';
import { generateRequestCode, saveRequest } from './utils/requestUtils';
import { useLanguage } from './i18n/LanguageContext';
import './index.css';

function App() {
  const { t } = useLanguage();
  const [currentScreen, setCurrentScreen] = useState('main');
  const [selectedService, setSelectedService] = useState(null);
  const [generatedCode, setGeneratedCode] = useState('');
  const servicesRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(services.map(s => s.category))];

  const filteredServices = services.filter(service => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesSearch = (service.code || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (service.title?.en || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSelectService = (service) => { setSelectedService(service); setCurrentScreen('details'); };
  const handleBack = () => { setCurrentScreen('main'); setSelectedService(null); };
  const handleBook = () => { setCurrentScreen('form'); };

  const handleFormSubmit = (formData) => {
    const requestCode = generateRequestCode(selectedService.code, formData.roomNumber);
    
    // Мгновенно показываем SuccessScreen
    setGeneratedCode(requestCode);
    setCurrentScreen('success');
    
    // Сохраняем в фоне без ожидания
    saveRequest({
      code: requestCode,
      serviceCode: selectedService.code,
      serviceName: typeof selectedService.title === 'object' ? selectedService.title.en : selectedService.title,
      roomNumber: formData.roomNumber,
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      option: formData.option,
      price: selectedService.price
    }).catch(err => console.error('Save error:', err));
  };

  const handleNewRequest = () => { setCurrentScreen('main'); setSelectedService(null); setGeneratedCode(''); };
  const scrollToServices = () => { servicesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const handleNavigate = (page) => {
    if (page === 'staff') setCurrentScreen('staff');
    else if (page === 'services') { setCurrentScreen('main'); setTimeout(scrollToServices, 100); }
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED]">
      <div className="fixed top-20 right-10 w-64 h-64 bg-[#8C7343]/5 rounded-full blur-2xl pointer-events-none animate-pulse-gold"></div>
      <div className="fixed bottom-10 left-10 w-80 h-80 bg-[#8C7343]/5 rounded-full blur-2xl pointer-events-none animate-pulse-gold" style={{ animationDelay: '1s' }}></div>
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#8C7343]/5 rounded-full blur-3xl pointer-events-none animate-pulse-gold" style={{ animationDelay: '2s' }}></div>

      <Header onNavigate={handleNavigate} />

      {currentScreen === 'main' && (
        <>
          <Hero onExploreClick={scrollToServices} />
          <main ref={servicesRef} className="max-w-6xl mx-auto px-4 py-16">
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-5xl font-bold text-[#8C7343]">{t.services.title}</h2>
            </div>

            <div className="max-w-2xl mx-auto mb-10">
              <div className="relative mb-6">
                <input type="text" placeholder={t.services.search} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full px-5 py-4 pl-12 bg-white border border-gray-200 rounded-2xl text-gray-800" />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C7343]">🔍</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((category) => (
                  <button key={category} onClick={() => setActiveCategory(category)} className={`px-4 py-2 rounded-full text-sm ${activeCategory === category ? 'bg-[#8C7343] text-white' : 'bg-white text-gray-600 border'}`}>{category}</button>
                ))}
              </div>
            </div>

            {filteredServices.length === 0 ? (
              <div className="text-center py-16"><p className="text-gray-500">{t.services.noResults}</p></div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredServices.map((service, index) => (
                  <div key={service.id} className="animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
                    <ServiceCard service={service} onClick={handleSelectService} />
                  </div>
                ))}
              </div>
            )}
          </main>
        </>
      )}

      {currentScreen === 'details' && selectedService && (
        <ServiceDetails service={selectedService} onBack={handleBack} onBook={handleBook} />
      )}
      
      {currentScreen === 'form' && selectedService && (
        <RequestForm service={selectedService} onBack={handleBack} onSubmit={handleFormSubmit} />
      )}
      
      {currentScreen === 'success' && selectedService && (
        <SuccessScreen 
          requestCode={generatedCode} 
          service={selectedService} 
          onNewRequest={handleNewRequest} 
        />
      )}

      {currentScreen === 'staff' && (
        <StaffPanel onBack={() => setCurrentScreen('main')} />
      )}

      {currentScreen !== 'staff' && <ChatSupport />}
    </div>
  );
}

export default App;