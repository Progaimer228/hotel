const TELEGRAM_BOT_TOKEN = '8696561117:AAH8epyqnuH0OhpNHjYXk119IrpIkZKEwrg';
const TELEGRAM_CHAT_IDS = ['6987497836']; // Можно добавить несколько ID сотрудников

export async function sendTelegramNotification(request) {
  const message = `
🏨 *Новый заказ в Mövenpick Hotel*

📋 *Код:* \`${request.code}\`
🛎️ *Услуга:* ${request.serviceName}
🏠 *Номер комнаты:* ${request.roomNumber}
📅 *Дата:* ${request.date}
🕐 *Время:* ${request.time}
👥 *Гости:* ${request.guests}
📦 *Опция:* ${request.option}
💰 *Цена:* ${request.price}

_Статус: Ожидает обработки_
  `;

  for (const chatId of TELEGRAM_CHAT_IDS) {
    try {
      const response = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: 'Markdown'
          })
        }
      );
      
      const data = await response.json();
      if (!data.ok) {
        console.error('Telegram error:', data.description);
      }
    } catch (err) {
      console.error('Failed to send Telegram notification:', err);
    }
  }
}

export async function sendStatusChangeNotification(code, serviceName, newStatus) {
  const statusEmoji = newStatus === 'completed' ? '✅' : '🔄';
  const statusText = newStatus === 'completed' ? 'Выполнен' : 'Возобновлён';
  
  const message = `
${statusEmoji} *Статус заказа изменён*

📋 *Код:* \`${code}\`
🛎️ *Услуга:* ${serviceName}
📊 *Новый статус:* ${statusText}
  `;

  for (const chatId of TELEGRAM_CHAT_IDS) {
    try {
      await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: 'Markdown'
          })
        }
      );
    } catch (err) {
      console.error('Failed to send status notification:', err);
    }
  }
}