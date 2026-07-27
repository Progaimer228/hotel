import { supabase } from '../lib/supabase';
import { sendTelegramNotification } from './telegram';

export const generateRequestCode = (serviceCode, roomNumber) => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `${serviceCode}-${roomNumber}-${timestamp}${random}`;
};

export const saveRequest = async (request) => {
  console.log('📤 Сохраняю запрос:', request);
  
  const { data, error } = await supabase
    .from('requests')
    .insert([{
      code: request.code,
      service_code: request.serviceCode,
      service_name: request.serviceName,
      room_number: request.roomNumber,
      date: request.date,
      time: request.time,
      guests: String(request.guests),
      option: request.option,
      price: request.price,
      status: 'pending'
    }])
    .select();
  
  if (error) {
    console.error('❌ Ошибка Supabase:', error.message);
    return null;
  }
  
  // Отправляем уведомление в Telegram
  await sendTelegramNotification(request);
  
  console.log('✅ Сохранено успешно:', data);
  return data;
};

export const getRequests = async () => {
  const { data, error } = await supabase
    .from('requests')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('❌ Ошибка загрузки:', error.message);
    return [];
  }
  
  return data || [];
};

export const updateRequestStatus = async (code, status, serviceName) => {
  const { error } = await supabase
    .from('requests')
    .update({ status })
    .eq('code', code);
  
  if (error) {
    console.error('❌ Ошибка обновления:', error.message);
    return false;
  }
  
  // Отправляем уведомление о смене статуса
  const { sendStatusChangeNotification } = await import('./telegram');
  await sendStatusChangeNotification(code, serviceName, status);
  
  return true;
};

export const deleteRequest = async (code) => {
  const { error } = await supabase
    .from('requests')
    .delete()
    .eq('code', code);
  
  if (error) {
    console.error('❌ Ошибка удаления:', error.message);
    return false;
  }
  
  return true;
};