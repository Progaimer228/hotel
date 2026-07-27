import { useState, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import ServiceDetails from './components/ServiceDetails';
import RequestForm from './components/RequestForm';
import SuccessScreen from './components/SuccessScreen';
import StaffPanel from './components/StaffPanel';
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
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
  const handleSelectService = (service) => {
    setSelectedService(service);
    setCurrentScreen('details');
  };
  
  const handleBack = () => {
    setCurrentScreen('main');
    setSelectedService(null);
  };
  
  const handleBook = (service) => {
    setCurrentScreen('form');
  };
  
  const handleFormSubmit = async (formData) => {
    const requestCode = generateRequestCode(
      selectedService.code,
      formData.roomNumber
    );
    
    const newRequest = {
      code: requestCode,
      serviceCode: selectedService.code,
      serviceName: selectedService.title,
      roomNumber: formData.roomNumber,
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      option: formData.option,
      price: selectedService.price
    };
    
    await saveRequest(newRequest);
    setGeneratedCode(requestCode);
    setCurrentScreen('success');
  };
  
  const handleNewRequest = () => {
    setCurrentScreen('main');
    setSelectedService(null);
    setGeneratedCode('');
  };

  const scrollToServices = () => {
    if (servicesRef.current) {
      servicesRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleNavigate = (page) => {
    if (page === 'staff') {
      setCurrentScreen('staff');
    } else if (page === 'services') {
      setCurrentScreen('main');
      setTimeout(() => {
        if (servicesRef.current) {
          servicesRef.current.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 100);
    }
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
            <div className="text-center mb-8 animate-fadeInUp">
              <div className="flex justify-center gap-2 mb-4">
                {[...Array(3)].map((_, i) => (
                  <span key={i} className="text-[#8C7343]/40 text-sm animate-pulse-gold" style={{ animationDelay: `${i * 0.3}s` }}>◆</span>
                ))}
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-[#8C7343]">
                {t.services.title}
              </h2>
              
              <div className="flex items-center justify-center gap-4 mt-4">
                <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#8C7343]/40"></div>
                <span className="text-[#8C7343]/60 text-xs tracking-[0.3em]">{t.services.collection}</span>
                <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#8C7343]/40"></div>
              </div>
            </div>

            <div className="max-w-2xl mx-auto mb-10 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <div className="relative mb-6">
                <input
                  type="text"
                  placeholder={t.services.search}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-5 py-4 pl-12 bg-white border border-gray-200 rounded-2xl text-gray-800 placeholder-gray-400 focus:border-[#8C7343] focus:outline-none transition-all duration-300 focus:shadow-[0_0_0_3px_rgba(140,115,67,0.1)] shadow-sm"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C7343]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="16.5" y1="16.5" x2="22" y2="22"/>
                  </svg>
                </span>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-all duration-300 hover:scale-110"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm transition-all duration-300 hover:scale-105 active:scale-95 ${
                      activeCategory === category
                        ? 'bg-[#8C7343] text-white shadow-md'
                        : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {filteredServices.length === 0 ? (
              <div className="text-center py-16 animate-fadeIn">
                <span className="text-5xl mb-4 block animate-float">🔍</span>
                <p className="text-gray-500 text-lg">{t.services.noResults}</p>
                <p className="text-gray-400 text-sm mt-2">{t.services.noResultsDesc}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredServices.map((service, index) => (
                  <div 
                    key={service.id}
                    className="animate-fadeInUp"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <ServiceCard 
                      service={service} 
                      onClick={handleSelectService}
                    />
                  </div>
                ))}
              </div>
            )}
            
            <div className="mt-20 flex justify-center items-center gap-6">
              <div className="w-20 h-px bg-gradient-to-r from-transparent to-[#8C7343]/20"></div>
              <div className="flex gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8C7343]/30 animate-pulse-gold"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#8C7343]/60 animate-pulse-gold" style={{ animationDelay: '0.3s' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#8C7343]/30 animate-pulse-gold" style={{ animationDelay: '0.6s' }}></span>
              </div>
              <div className="w-20 h-px bg-gradient-to-l from-transparent to-[#8C7343]/20"></div>
            </div>
          </main>
        </>
      )}
      
      {currentScreen === 'details' && selectedService && (
        <div className="animate-fadeIn">
          <ServiceDetails 
            service={selectedService}
            onBack={handleBack}
            onBook={handleBook}
          />
        </div>
      )}
      
      {currentScreen === 'form' && selectedService && (
        <div className="animate-fadeIn">
          <RequestForm
            service={selectedService}
            onBack={handleBack}
            onSubmit={handleFormSubmit}
          />
        </div>
      )}
      
      {currentScreen === 'success' && selectedService && (
        <SuccessScreen
          requestCode={generatedCode}
          service={selectedService}
          onNewRequest={handleNewRequest}
        />
      )}

      {currentScreen === 'staff' && (
        <div className="animate-fadeIn">
          <StaffPanel onBack={() => setCurrentScreen('main')} />
        </div>
      )}
    </div>
  );
}

export default App;