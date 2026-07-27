import * as XLSX from 'xlsx';

export function exportToExcel(requests, language = 'en') {
  const translations = {
    en: {
      sheetName: 'Requests',
      headers: ['Code', 'Service', 'Room', 'Date', 'Time', 'Guests', 'Option', 'Price', 'Status', 'Created At'],
      statusPending: 'Pending',
      statusCompleted: 'Completed'
    },
    ru: {
      sheetName: 'Заявки',
      headers: ['Код', 'Услуга', 'Комната', 'Дата', 'Время', 'Гости', 'Опция', 'Цена', 'Статус', 'Создано'],
      statusPending: 'Ожидает',
      statusCompleted: 'Выполнен'
    }
  };

  const t = translations[language] || translations.en;

  const data = requests.map(req => ({
    [t.headers[0]]: req.code,
    [t.headers[1]]: req.service_name,
    [t.headers[2]]: req.room_number,
    [t.headers[3]]: req.date,
    [t.headers[4]]: req.time,
    [t.headers[5]]: req.guests,
    [t.headers[6]]: req.option,
    [t.headers[7]]: req.price,
    [t.headers[8]]: req.status === 'completed' ? t.statusCompleted : t.statusPending,
    [t.headers[9]]: new Date(req.created_at).toLocaleString()
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  
  // Ширина колонок
  worksheet['!cols'] = [
    { wch: 20 }, { wch: 25 }, { wch: 12 }, { wch: 12 },
    { wch: 12 }, { wch: 10 }, { wch: 20 }, { wch: 12 },
    { wch: 14 }, { wch: 20 }
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, t.sheetName);

  const fileName = `requests_${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(workbook, fileName);
}

export function exportAnalytics(requests, language = 'en') {
  const totalRequests = requests.length;
  const pendingRequests = requests.filter(r => r.status !== 'completed').length;
  const completedRequests = requests.filter(r => r.status === 'completed').length;
  
  // По услугам
  const serviceStats = {};
  requests.forEach(req => {
    if (!serviceStats[req.service_name]) {
      serviceStats[req.service_name] = { total: 0, pending: 0, completed: 0 };
    }
    serviceStats[req.service_name].total++;
    if (req.status === 'completed') {
      serviceStats[req.service_name].completed++;
    } else {
      serviceStats[req.service_name].pending++;
    }
  });

  // По дням
  const dailyStats = {};
  requests.forEach(req => {
    const day = req.date;
    if (!dailyStats[day]) dailyStats[day] = 0;
    dailyStats[day]++;
  });

  // По комнатам
  const roomStats = {};
  requests.forEach(req => {
    if (!roomStats[req.room_number]) roomStats[req.room_number] = 0;
    roomStats[req.room_number]++;
  });

  const translations = {
    en: {
      sheetName: 'Analytics',
      summary: 'Summary',
      totalRequests: 'Total Requests',
      pending: 'Pending',
      completed: 'Completed',
      completionRate: 'Completion Rate',
      byService: 'By Service',
      service: 'Service',
      total: 'Total',
      byDay: 'By Day',
      date: 'Date',
      count: 'Count',
      byRoom: 'By Room',
      room: 'Room'
    },
    ru: {
      sheetName: 'Аналитика',
      summary: 'Сводка',
      totalRequests: 'Всего заявок',
      pending: 'Ожидают',
      completed: 'Выполнено',
      completionRate: 'Процент выполнения',
      byService: 'По услугам',
      service: 'Услуга',
      total: 'Всего',
      byDay: 'По дням',
      date: 'Дата',
      count: 'Количество',
      byRoom: 'По комнатам',
      room: 'Комната'
    }
  };

  const t = translations[language] || translations.en;

  const workbook = XLSX.utils.book_new();

  // Лист 1: Сводка
  const summaryData = [
    { [t.totalRequests]: totalRequests },
    { [t.pending]: pendingRequests },
    { [t.completed]: completedRequests },
    { [t.completionRate]: totalRequests > 0 ? `${Math.round((completedRequests / totalRequests) * 100)}%` : '0%' }
  ];
  const summarySheet = XLSX.utils.json_to_sheet(summaryData);
  XLSX.utils.book_append_sheet(workbook, summarySheet, t.summary);

  // Лист 2: По услугам
  const serviceData = Object.entries(serviceStats).map(([name, stats]) => ({
    [t.service]: name,
    [t.total]: stats.total,
    [t.pending]: stats.pending,
    [t.completed]: stats.completed
  }));
  const serviceSheet = XLSX.utils.json_to_sheet(serviceData);
  XLSX.utils.book_append_sheet(workbook, serviceSheet, t.byService);

  // Лист 3: По дням
  const dailyData = Object.entries(dailyStats).map(([date, count]) => ({
    [t.date]: date,
    [t.count]: count
  }));
  const dailySheet = XLSX.utils.json_to_sheet(dailyData);
  XLSX.utils.book_append_sheet(workbook, dailySheet, t.byDay);

  // Лист 4: По комнатам
  const roomData = Object.entries(roomStats)
    .sort((a, b) => b[1] - a[1])
    .map(([room, count]) => ({
      [t.room]: room,
      [t.count]: count
    }));
  const roomSheet = XLSX.utils.json_to_sheet(roomData);
  XLSX.utils.book_append_sheet(workbook, roomSheet, t.byRoom);

  const fileName = `analytics_${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(workbook, fileName);
}