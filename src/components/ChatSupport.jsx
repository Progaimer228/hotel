import { useState, useEffect, useRef } from 'react';
import { sendMessage, getMessages, subscribeToMessages, unsubscribeFromMessages } from '../utils/chatUtils';

export default function ChatSupport({ isAdmin = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [unreadCount, setUnreadCount] = useState(0);
  const [senderName, setSenderName] = useState(isAdmin ? 'Администратор' : '');
  const [showNameInput, setShowNameInput] = useState(!isAdmin);
  const messagesEndRef = useRef(null);
  const initedRef = useRef(false);

  useEffect(() => {
    loadMessages();
    
    if (isAdmin) {
      setSenderName('Администратор');
      setShowNameInput(false);
    }
    
    if (!initedRef.current) {
      initedRef.current = true;
      subscribeToMessages((newMessage) => {
        setMessages(prev => [...prev, newMessage]);
        if (!isOpen) setUnreadCount(prev => prev + 1);
      }, isAdmin);
    }

    return () => {
      unsubscribeFromMessages(isAdmin);
      initedRef.current = false;
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadMessages = async () => {
    const data = await getMessages();
    setMessages(data);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const name = isAdmin ? 'Администратор' : (senderName || 'Гость');
    await sendMessage(name, inputText, isAdmin);
    setInputText('');
  };

  const handleOpen = () => { setIsOpen(true); setUnreadCount(0); };
  const handleStartChat = (e) => { e.preventDefault(); if (senderName.trim()) setShowNameInput(false); };
  const formatTime = (t) => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <>
      {!isOpen && (
        <button onClick={handleOpen} className="fixed bottom-6 right-6 z-50 bg-[#8C7343] text-white p-4 rounded-full shadow-2xl hover:bg-[#6B5A35] hover:scale-110 transition-all">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          {unreadCount > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{unreadCount}</span>}
        </button>
      )}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-80 bg-white rounded-2xl shadow-2xl border overflow-hidden">
          <div className="bg-[#8C7343] text-white p-4 flex justify-between">
            <span className="text-sm">{isAdmin ? '👨‍💼 Администратор' : '💬 Чат с отелем'}</span>
            <button onClick={() => setIsOpen(false)}>✕</button>
          </div>
          <div className="h-80 overflow-y-auto p-4 space-y-3 bg-[#F5F2ED]">
            {!isAdmin && showNameInput && (
              <div className="flex gap-2">
                <input value={senderName} onChange={e => setSenderName(e.target.value)} placeholder="Ваше имя" className="flex-1 px-3 py-2 bg-white border rounded-lg text-sm" autoFocus />
                <button onClick={handleStartChat} className="px-4 py-2 bg-[#8C7343] text-white text-sm rounded-lg">Начать</button>
              </div>
            )}
            {messages.map(msg => (
              <div key={msg.id} className={`flex flex-col ${msg.is_admin ? 'items-start' : 'items-end'}`}>
                <span className={`text-[10px] ${msg.is_admin ? 'text-blue-600' : 'text-gray-400'}`}>
                  {msg.is_admin ? '👨‍💼 Администратор' : msg.sender}
                </span>
                <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${msg.is_admin ? 'bg-blue-100 text-gray-800' : 'bg-[#8C7343] text-white'}`}>
                  <p>{msg.message}</p><span className="text-[10px] opacity-70">{formatTime(msg.created_at)}</span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          {((!isAdmin && !showNameInput) || isAdmin) && (
            <form onSubmit={handleSend} className="p-3 bg-white border-t flex gap-2">
              <input value={inputText} onChange={e => setInputText(e.target.value)} placeholder={isAdmin ? 'Ответить гостю...' : 'Сообщение...'} className="flex-1 px-4 py-2 bg-[#F5F2ED] border rounded-full text-sm" />
              <button type="submit" className="bg-[#8C7343] text-white p-2 rounded-full">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              </button>
            </form>
          )}
        </div>
      )}
    </>
  );
}