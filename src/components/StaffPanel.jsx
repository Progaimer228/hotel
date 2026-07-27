import { useState, useEffect } from 'react';
import { getRequests, updateRequestStatus, deleteRequest } from '../utils/requestUtils';
import { useLanguage } from '../i18n/LanguageContext';
import { exportToExcel, exportAnalytics } from '../utils/exportUtils';

export default function StaffPanel({ onBack }) {
  const { t, language } = useLanguage();
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    setLoading(true);
    const data = await getRequests();
    setRequests(data);
    setLoading(false);
  };

  const filteredRequests = requests.filter(req => {
    if (filter === 'pending') return req.status !== 'completed';
    if (filter === 'completed') return req.status === 'completed';
    return true;
  });

  const handleStatusChange = async (code, newStatus, serviceName) => {
    const result = await updateRequestStatus(code, newStatus, serviceName);
    if (result) {
      setNotification(newStatus === 'completed' ? '✅ Заказ выполнен!' : '🔄 Заказ возобновлён!');
      setTimeout(() => setNotification(null), 3000);
    }
    await loadRequests();
  };

  const handleDelete = async (code) => {
    await deleteRequest(code);
    setSelectedRequest(null);
    setNotification('🗑️ Заказ удалён.');
    setTimeout(() => setNotification(null), 3000);
    await loadRequests();
  };

  const handleExportExcel = () => {
    exportToExcel(requests, language);
    setNotification('📥 Экспорт в Excel выполнен!');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleExportAnalytics = () => {
    exportAnalytics(requests, language);
    setNotification('📊 Аналитика экспортирована!');
    setTimeout(() => setNotification(null), 3000);
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="inline-block w-8 h-8 border-4 border-[#8C7343]/30 border-t-[#8C7343] rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 text-lg">{t.admin.loading}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Уведомление */}
      {notification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-slideDown">
          <div className="bg-[#8C7343] text-white px-6 py-3 rounded-2xl shadow-lg text-sm font-medium">
            {notification}
          </div>
        </div>
      )}

      <button 
        onClick={onBack}
        className="mb-8 text-[#8C7343] hover:text-[#6B5A35] transition-colors flex items-center gap-2 group"
      >
        <span className="group-hover:-translate-x-1 transition-transform duration-300 inline-block">←</span>
        {t.admin.back}
      </button>

      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-[#8C7343]">
          {t.admin.title}
        </h2>
        <p className="text-gray-600 mt-4">{t.admin.description}</p>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="text-3xl font-bold text-[#8C7343]">{requests.length}</div>
          <div className="text-gray-600 mt-2">{t.admin.total}</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="text-3xl font-bold text-orange-500">
            {requests.filter(r => r.status !== 'completed').length}
          </div>
          <div className="text-gray-600 mt-2">{t.admin.pending}</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="text-3xl font-bold text-green-600">
            {requests.filter(r => r.status === 'completed').length}
          </div>
          <div className="text-gray-600 mt-2">{t.admin.completed}</div>
        </div>
      </div>

      {/* Кнопки экспорта */}
      <div className="flex gap-4 mb-8">
        <button 
          onClick={handleExportExcel}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-300 hover:scale-105 flex items-center gap-2 text-sm font-medium shadow-md"
        >
          <span>📥</span> Export Excel
        </button>
        <button 
          onClick={handleExportAnalytics}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 hover:scale-105 flex items-center gap-2 text-sm font-medium shadow-md"
        >
          <span>📊</span> Export Analytics
        </button>
      </div>

      {/* Фильтры */}
      <div className="flex gap-4 mb-8">
        <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${filter === 'all' ? 'bg-[#8C7343] text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
          {t.admin.filters.all}
        </button>
        <button onClick={() => setFilter('pending')} className={`px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${filter === 'pending' ? 'bg-orange-500 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
          {t.admin.filters.pending}
        </button>
        <button onClick={() => setFilter('completed')} className={`px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${filter === 'completed' ? 'bg-green-600 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
          {t.admin.filters.completed}
        </button>
      </div>

      {/* Таблица */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left p-4 text-gray-600 font-medium">{t.admin.table.code}</th>
                <th className="text-left p-4 text-gray-600 font-medium">{t.admin.table.service}</th>
                <th className="text-left p-4 text-gray-600 font-medium">{t.admin.table.room}</th>
                <th className="text-left p-4 text-gray-600 font-medium">{t.admin.table.date}</th>
                <th className="text-left p-4 text-gray-600 font-medium">{t.admin.table.time}</th>
                <th className="text-left p-4 text-gray-600 font-medium">{t.admin.table.guests}</th>
                <th className="text-left p-4 text-gray-600 font-medium">{t.admin.table.option}</th>
                <th className="text-left p-4 text-gray-600 font-medium">{t.admin.table.status}</th>
                <th className="text-left p-4 text-gray-600 font-medium">{t.admin.table.actions}</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center p-8 text-gray-500">{t.admin.noRequests}</td>
                </tr>
              ) : (
                filteredRequests.map((req) => (
                  <tr key={req.code} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4"><span className="text-[#8C7343] font-mono text-sm">{req.code}</span></td>
                    <td className="p-4 text-gray-800 text-sm">{req.service_name}</td>
                    <td className="p-4 text-gray-600 text-sm">{req.room_number}</td>
                    <td className="p-4 text-gray-600 text-sm">{req.date}</td>
                    <td className="p-4 text-gray-600 text-sm">{req.time}</td>
                    <td className="p-4 text-gray-600 text-sm">{req.guests}</td>
                    <td className="p-4 text-gray-600 text-sm">{req.option}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        req.status === 'completed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-orange-100 text-orange-700'
                      }`}>
                        {req.status || 'pending'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button onClick={() => setSelectedRequest(req)} className="text-blue-600 hover:text-blue-800 text-xs font-medium transition-colors">
                          {t.admin.view}
                        </button>
                        {req.status !== 'completed' ? (
                          <button onClick={() => handleStatusChange(req.code, 'completed', req.service_name)} className="text-green-600 hover:text-green-800 text-xs font-medium transition-colors">
                            {t.admin.complete}
                          </button>
                        ) : (
                          <button onClick={() => handleStatusChange(req.code, 'pending', req.service_name)} className="text-orange-600 hover:text-orange-800 text-xs font-medium transition-colors">
                            {t.admin.reopen}
                          </button>
                        )}
                        <button onClick={() => handleDelete(req.code)} className="text-red-600 hover:text-red-800 text-xs font-medium transition-colors">
                          {t.admin.delete}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Модальное окно */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fadeIn" onClick={() => setSelectedRequest(null)}>
          <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4 border border-gray-200 shadow-xl animate-scaleIn" onClick={e => e.stopPropagation()}>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">{t.admin.modal.title}</h3>
            
            <div className="space-y-4">
              <div>
                <div className="text-gray-500 text-sm">{t.admin.modal.requestCode}</div>
                <div className="text-[#8C7343] font-mono text-lg">{selectedRequest.code}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm">{t.admin.modal.service}</div>
                <div className="text-gray-800">{selectedRequest.service_name}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm">{t.admin.modal.roomNumber}</div>
                <div className="text-gray-800">{selectedRequest.room_number}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm">{t.admin.modal.date}</div>
                <div className="text-gray-800">{selectedRequest.date}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm">{t.admin.modal.time}</div>
                <div className="text-gray-800">{selectedRequest.time}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm">{t.admin.modal.guests}</div>
                <div className="text-gray-800">{selectedRequest.guests}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm">{t.admin.modal.option}</div>
                <div className="text-gray-800">{selectedRequest.option}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm">{t.admin.modal.price}</div>
                <div className="text-gray-800">{selectedRequest.price}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm">{t.admin.modal.status}</div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  selectedRequest.status === 'completed' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-orange-100 text-orange-700'
                }`}>
                  {selectedRequest.status || 'pending'}
                </span>
              </div>
            </div>

            <button 
              onClick={() => setSelectedRequest(null)}
              className="mt-6 w-full px-4 py-2 bg-[#8C7343] text-white rounded-lg hover:bg-[#6B5A35] transition-colors"
            >
              {t.admin.modal.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}