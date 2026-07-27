export const translations = {
  en: {
    header: { services: "Services", signIn: "Sign In", hotelName: "Mövenpick Hotel" },
    hero: {
      badge: "★ Five Star Luxury ★", title: "Mövenpick",
      subtitle1: "Where", subtitle2: "Elegance", subtitle3: "Meets", subtitle4: "Excellence",
      description: "Scan QR code, choose a service, and get your request code",
      button: "Explore Services"
    },
    services: {
      title: "Exclusive Services", collection: "✦ LUXURY COLLECTION ✦",
      description: "Discover our curated selection of world-class amenities",
      search: "Search services...", noResults: "No services found",
      noResultsDesc: "Try changing your search or filter", all: "All",
      categories: { Dining: "Dining", Wellness: "Wellness", Transport: "Transport", Family: "Family", Convenience: "Convenience" }
    },
    serviceDetails: {
      exclusive: "★ Exclusive", premium: "★ Premium Service", about: "About This Service",
      details: "✦ DETAILS ✦", time: "🕐 Time", location: "📍 Location", category: "🏷️ Category",
      code: "⭐ Code", options: "Available Options", bookNow: "Book Now →",
      secure: "⚡ Secure your reservation with just one click"
    },
    requestForm: {
      step: "Step 2/3", completeReservation: "✦ COMPLETE YOUR RESERVATION",
      title: "Complete Your Request", description: "Fill in the details to confirm your reservation",
      service: "Service", selectOption: "Select Option", date: "📅 Date", time: "🕐 Time",
      guests: "👥 Guests", roomNumber: "🏠 Room Number", persons: "persons",
      placeholder: { room: "Enter your room number" }, submit: "Generate Request Code →",
      confirm: "⚡ By submitting, you confirm your reservation details",
      errors: { roomNumber: "Room number must be at least 3 digits", date: "Please select a date", time: "Please select a time", guests: "At least 1 guest" }
    },
    success: {
      title: "Reservation Confirmed!", description: "Your request has been successfully created",
      code: "✦ Request Code ✦", tip1: "Please show this code to hotel staff",
      tip2: "Or contact the reception desk", tip3: "Your request will be processed within 15 minutes",
      newRequest: "Make Another Request →", thankYou: "⚡ Thank you for choosing Mövenpick Hotel"
    },
    admin: {
      back: "← Back to Services", title: "Admin Panel", description: "Manage all service requests",
      total: "Total Requests", pending: "Pending", completed: "Completed",
      filters: { all: "All", pending: "Pending", completed: "Completed" },
      table: { code: "Code", service: "Service", room: "Room", date: "Date", time: "Time", guests: "Guests", option: "Option", status: "Status", actions: "Actions" },
      noRequests: "No requests found", view: "View", complete: "Complete", reopen: "Reopen", delete: "Delete",
      modal: { title: "Request Details", requestCode: "Request Code", service: "Service", roomNumber: "Room Number", date: "Date", time: "Time", guests: "Guests", option: "Option", price: "Price", status: "Status", close: "Close" },
      loading: "Loading requests..."
    },
    login: { title: "Staff Access", description: "Enter your credentials", username: "Username", password: "Password", submit: "Sign In", cancel: "Cancel", error: "Invalid credentials" }
  },
  ru: {
    header: { services: "Услуги", signIn: "Войти", hotelName: "Mövenpick Отель" },
    hero: {
      badge: "★ Пятизвёздочная Роскошь ★", title: "Mövenpick",
      subtitle1: "Где", subtitle2: "Элегантность", subtitle3: "Встречает", subtitle4: "Совершенство",
      description: "Отсканируйте QR-код, выберите услугу и получите код запроса",
      button: "Смотреть Услуги"
    },
    services: {
      title: "Эксклюзивные Услуги", collection: "✦ ЛЮКС КОЛЛЕКЦИЯ ✦",
      description: "Откройте для себя нашу подборку удобств мирового класса",
      search: "Поиск услуг...", noResults: "Услуги не найдены",
      noResultsDesc: "Попробуйте изменить поиск или фильтр", all: "Все",
      categories: { Dining: "Ресторан", Wellness: "Спа и Фитнес", Transport: "Транспорт", Family: "Семья", Convenience: "Удобства" }
    },
    serviceDetails: {
      exclusive: "★ Эксклюзив", premium: "★ Премиум Услуга", about: "Об Услуге",
      details: "✦ ДЕТАЛИ ✦", time: "🕐 Время", location: "📍 Место", category: "🏷️ Категория",
      code: "⭐ Код", options: "Доступные Опции", bookNow: "Забронировать →",
      secure: "⚡ Забронируйте в один клик"
    },
    requestForm: {
      step: "Шаг 2/3", completeReservation: "✦ ЗАВЕРШИТЕ БРОНИРОВАНИЕ",
      title: "Заполните Запрос", description: "Заполните данные для подтверждения бронирования",
      service: "Услуга", selectOption: "Выберите Опцию", date: "📅 Дата", time: "🕐 Время",
      guests: "👥 Гости", roomNumber: "🏠 Номер Комнаты", persons: "чел.",
      placeholder: { room: "Введите номер комнаты" }, submit: "Сгенерировать Код →",
      confirm: "⚡ Отправляя, вы подтверждаете детали бронирования",
      errors: { roomNumber: "Номер комнаты должен быть не менее 3 цифр", date: "Выберите дату", time: "Выберите время", guests: "Минимум 1 гость" }
    },
    success: {
      title: "Бронирование Подтверждено!", description: "Ваш запрос успешно создан",
      code: "✦ Код Запроса ✦", tip1: "Покажите этот код персоналу отеля",
      tip2: "Или обратитесь на стойку регистрации", tip3: "Ваш запрос будет обработан в течение 15 минут",
      newRequest: "Сделать Новый Запрос →", thankYou: "⚡ Спасибо, что выбрали Mövenpick Hotel"
    },
    admin: {
      back: "← Вернуться к Услугам", title: "Админ Панель", description: "Управление всеми запросами",
      total: "Всего Запросов", pending: "Ожидают", completed: "Выполнено",
      filters: { all: "Все", pending: "Ожидают", completed: "Выполнено" },
      table: { code: "Код", service: "Услуга", room: "Комната", date: "Дата", time: "Время", guests: "Гости", option: "Опция", status: "Статус", actions: "Действия" },
      noRequests: "Запросы не найдены", view: "Смотреть", complete: "Выполнить", reopen: "Открыть", delete: "Удалить",
      modal: { title: "Детали Запроса", requestCode: "Код Запроса", service: "Услуга", roomNumber: "Номер Комнаты", date: "Дата", time: "Время", guests: "Гости", option: "Опция", price: "Цена", status: "Статус", close: "Закрыть" },
      loading: "Загрузка запросов..."
    },
    login: { title: "Доступ Персонала", description: "Введите учетные данные", username: "Имя пользователя", password: "Пароль", submit: "Войти", cancel: "Отмена", error: "Неверные данные" }
  },
  hy: {
    header: { services: "Ծառայություններ", signIn: "Մուտք", hotelName: "Mövenpick Հյուրանոց" },
    hero: {
      badge: "★ Հինգ Աստղանի Շքեղություն ★", title: "Mövenpick",
      subtitle1: "Որտեղ", subtitle2: "Նրբագեղությունը", subtitle3: "Հանդիպում է", subtitle4: "Գերազանցությանը",
      description: "Սկանավորեք QR կոդը, ընտրեք ծառայություն և ստացեք ձեր հարցման կոդը",
      button: "Դիտել Ծառայությունները"
    },
    services: {
      title: "Բացառիկ Ծառայություններ", collection: "✦ ՇՔԵՂ ՀԱՎԱՔԱԾՈՒ ✦",
      description: "Բացահայտեք համաշխարհային կարգի հարմարությունների մեր ընտրանին",
      search: "Որոնել ծառայություններ...", noResults: "Ծառայություններ չեն գտնվել",
      noResultsDesc: "Փորձեք փոխել որոնումը կամ ֆիլտրը", all: "Բոլորը",
      categories: { Dining: "Ռեստորան", Wellness: "Սպա և Ֆիթնես", Transport: "Տրանսպորտ", Family: "Ընտանիք", Convenience: "Հարմարություններ" }
    },
    serviceDetails: {
      exclusive: "★ Բացառիկ", premium: "★ Պրեմիում Ծառայություն", about: "Ծառայության Մասին",
      details: "✦ ՄԱՆՐԱՄԱՍՆԵՐ ✦", time: "🕐 Ժամ", location: "📍 Վայր", category: "🏷️ Կատեգորիա",
      code: "⭐ Կոդ", options: "Հասանելի Տարբերակներ", bookNow: "Ամրագրել →",
      secure: "⚡ Ամրագրեք մեկ սեղմումով"
    },
    requestForm: {
      step: "Քայլ 2/3", completeReservation: "✦ ԱՎԱՐՏԵՔ ԱՄՐԱԳՐՈՒՄԸ",
      title: "Լրացրեք Հայտը", description: "Լրացրեք տվյալները ամրագրումը հաստատելու համար",
      service: "Ծառայություն", selectOption: "Ընտրեք Տարբերակ", date: "📅 Ամսաթիվ", time: "🕐 Ժամ",
      guests: "👥 Հյուրեր", roomNumber: "🏠 Սենյակի Համար", persons: "անձ",
      placeholder: { room: "Մուտքագրեք սենյակի համարը" }, submit: "Ստեղծել Կոդ →",
      confirm: "⚡ Ուղարկելով՝ հաստատում եք ամրագրման մանրամասները",
      errors: { roomNumber: "Սենյակի համարը պետք է լինի առնվազն 3 նիշ", date: "Ընտրեք ամսաթիվ", time: "Ընտրեք ժամ", guests: "Առնվազն 1 հյուր" }
    },
    success: {
      title: "Ամրագրումը Հաստատված Է!", description: "Ձեր հայտը հաջողությամբ ստեղծվել է",
      code: "✦ Հայտի Կոդ ✦", tip1: "Ցույց տվեք այս կոդը հյուրանոցի աշխատակազմին",
      tip2: "Կամ դիմեք ընդունարան", tip3: "Ձեր հայտը կմշակվի 15 րոպեի ընթացքում",
      newRequest: "Նոր Հայտ →", thankYou: "⚡ Շնորհակալություն Mövenpick Հյուրանոցն ընտրելու համար"
    },
    admin: {
      back: "← Վերադառնալ Ծառայություններին", title: "Ադմին Վահանակ", description: "Կառավարեք բոլոր հայտերը",
      total: "Ընդհանուր Հայտեր", pending: "Սպասող", completed: "Կատարված",
      filters: { all: "Բոլորը", pending: "Սպասող", completed: "Կատարված" },
      table: { code: "Կոդ", service: "Ծառայություն", room: "Սենյակ", date: "Ամսաթիվ", time: "Ժամ", guests: "Հյուրեր", option: "Տարբերակ", status: "Կարգավիճակ", actions: "Գործողություններ" },
      noRequests: "Հայտեր չեն գտնվել", view: "Դիտել", complete: "Կատարել", reopen: "Վերաբացել", delete: "Ջնջել",
      modal: { title: "Հայտի Մանրամասներ", requestCode: "Հայտի Կոդ", service: "Ծառայություն", roomNumber: "Սենյակի Համար", date: "Ամսաթիվ", time: "Ժամ", guests: "Հյուրեր", option: "Տարբերակ", price: "Գին", status: "Կարգավիճակ", close: "Փակել" },
      loading: "Հայտերի բեռնում..."
    },
    login: { title: "Աշխատակազմի Մուտք", description: "Մուտքագրեք հավատարմագրերը", username: "Օգտանուն", password: "Գաղտնաբառ", submit: "Մուտք", cancel: "Չեղարկել", error: "Սխալ տվյալներ" }
  },
  uk: {
    header: { services: "Послуги", signIn: "Увійти", hotelName: "Mövenpick Готель" },
    hero: {
      badge: "★ П'ятизіркова Розкіш ★", title: "Mövenpick",
      subtitle1: "Де", subtitle2: "Елегантність", subtitle3: "Зустрічає", subtitle4: "Досконалість",
      description: "Відскануйте QR-код, оберіть послугу та отримайте код запиту",
      button: "Дивитись Послуги"
    },
    services: {
      title: "Ексклюзивні Послуги", collection: "✦ ЛЮКС КОЛЕКЦІЯ ✦",
      description: "Відкрийте нашу добірку зручностей світового класу",
      search: "Пошук послуг...", noResults: "Послуги не знайдено",
      noResultsDesc: "Спробуйте змінити пошук або фільтр", all: "Всі",
      categories: { Dining: "Ресторан", Wellness: "Спа та Фітнес", Transport: "Транспорт", Family: "Сім'я", Convenience: "Зручності" }
    },
    serviceDetails: {
      exclusive: "★ Ексклюзив", premium: "★ Преміум Послуга", about: "Про Послугу",
      details: "✦ ДЕТАЛІ ✦", time: "🕐 Час", location: "📍 Місце", category: "🏷️ Категорія",
      code: "⭐ Код", options: "Доступні Опції", bookNow: "Забронювати →",
      secure: "⚡ Забронюйте в один клік"
    },
    requestForm: {
      step: "Крок 2/3", completeReservation: "✦ ЗАВЕРШІТЬ БРОНЮВАННЯ",
      title: "Заповніть Запит", description: "Заповніть дані для підтвердження бронювання",
      service: "Послуга", selectOption: "Оберіть Опцію", date: "📅 Дата", time: "🕐 Час",
      guests: "👥 Гості", roomNumber: "🏠 Номер Кімнати", persons: "осіб",
      placeholder: { room: "Введіть номер кімнати" }, submit: "Згенерувати Код →",
      confirm: "⚡ Надсилаючи, ви підтверджуєте деталі бронювання",
      errors: { roomNumber: "Номер кімнати повинен містити не менше 3 цифр", date: "Виберіть дату", time: "Виберіть час", guests: "Мінімум 1 гість" }
    },
    success: {
      title: "Бронювання Підтверджено!", description: "Ваш запит успішно створено",
      code: "✦ Код Запиту ✦", tip1: "Покажіть цей код персоналу готелю",
      tip2: "Або зверніться на стійку реєстрації", tip3: "Ваш запит буде оброблено протягом 15 хвилин",
      newRequest: "Новий Запит →", thankYou: "⚡ Дякуємо, що обрали Mövenpick Hotel"
    },
    admin: {
      back: "← Повернутись до Послуг", title: "Адмін Панель", description: "Керування всіма запитами",
      total: "Всього Запитів", pending: "Очікують", completed: "Виконано",
      filters: { all: "Всі", pending: "Очікують", completed: "Виконано" },
      table: { code: "Код", service: "Послуга", room: "Кімната", date: "Дата", time: "Час", guests: "Гості", option: "Опція", status: "Статус", actions: "Дії" },
      noRequests: "Запити не знайдено", view: "Дивитись", complete: "Виконати", reopen: "Відкрити", delete: "Видалити",
      modal: { title: "Деталі Запиту", requestCode: "Код Запиту", service: "Послуга", roomNumber: "Номер Кімнати", date: "Дата", time: "Час", guests: "Гості", option: "Опція", price: "Ціна", status: "Статус", close: "Закрити" },
      loading: "Завантаження запитів..."
    },
    login: { title: "Доступ Персоналу", description: "Введіть облікові дані", username: "Ім'я користувача", password: "Пароль", submit: "Увійти", cancel: "Скасувати", error: "Невірні дані" }
  },
  de: {
    header: { services: "Dienstleistungen", signIn: "Anmelden", hotelName: "Mövenpick Hotel" },
    hero: {
      badge: "★ Fünf Sterne Luxus ★", title: "Mövenpick",
      subtitle1: "Wo", subtitle2: "Eleganz", subtitle3: "auf", subtitle4: "Exzellenz trifft",
      description: "QR-Code scannen, Service wählen und Anfragecode erhalten",
      button: "Services Entdecken"
    },
    services: {
      title: "Exklusive Services", collection: "✦ LUXUS KOLLEKTION ✦",
      description: "Entdecken Sie unsere Auswahl an Weltklasse-Annehmlichkeiten",
      search: "Services durchsuchen...", noResults: "Keine Services gefunden",
      noResultsDesc: "Ändern Sie Ihre Suche oder den Filter", all: "Alle",
      categories: { Dining: "Restaurant", Wellness: "Spa & Fitness", Transport: "Transport", Family: "Familie", Convenience: "Annehmlichkeiten" }
    },
    serviceDetails: {
      exclusive: "★ Exklusiv", premium: "★ Premium Service", about: "Über diesen Service",
      details: "✦ DETAILS ✦", time: "🕐 Zeit", location: "📍 Ort", category: "🏷️ Kategorie",
      code: "⭐ Code", options: "Verfügbare Optionen", bookNow: "Jetzt Buchen →",
      secure: "⚡ Buchen Sie mit einem Klick"
    },
    requestForm: {
      step: "Schritt 2/3", completeReservation: "✦ RESERVIERUNG ABSCHLIESSEN",
      title: "Anfrage Abschließen", description: "Füllen Sie die Details zur Bestätigung aus",
      service: "Service", selectOption: "Option Wählen", date: "📅 Datum", time: "🕐 Zeit",
      guests: "👥 Gäste", roomNumber: "🏠 Zimmernummer", persons: "Personen",
      placeholder: { room: "Zimmernummer eingeben" }, submit: "Code Generieren →",
      confirm: "⚡ Mit dem Absenden bestätigen Sie Ihre Reservierung",
      errors: { roomNumber: "Zimmernummer muss mindestens 3 Ziffern haben", date: "Bitte Datum wählen", time: "Bitte Zeit wählen", guests: "Mindestens 1 Gast" }
    },
    success: {
      title: "Reservierung Bestätigt!", description: "Ihre Anfrage wurde erfolgreich erstellt",
      code: "✦ Anfragecode ✦", tip1: "Zeigen Sie diesen Code dem Hotelpersonal",
      tip2: "Oder wenden Sie sich an die Rezeption", tip3: "Ihre Anfrage wird innerhalb von 15 Minuten bearbeitet",
      newRequest: "Neue Anfrage →", thankYou: "⚡ Danke, dass Sie sich für das Mövenpick Hotel entschieden haben"
    },
    admin: {
      back: "← Zurück zu Services", title: "Admin Panel", description: "Alle Anfragen verwalten",
      total: "Gesamte Anfragen", pending: "Ausstehend", completed: "Abgeschlossen",
      filters: { all: "Alle", pending: "Ausstehend", completed: "Abgeschlossen" },
      table: { code: "Code", service: "Service", room: "Zimmer", date: "Datum", time: "Zeit", guests: "Gäste", option: "Option", status: "Status", actions: "Aktionen" },
      noRequests: "Keine Anfragen gefunden", view: "Ansehen", complete: "Abschließen", reopen: "Wieder öffnen", delete: "Löschen",
      modal: { title: "Anfragedetails", requestCode: "Anfragecode", service: "Service", roomNumber: "Zimmernummer", date: "Datum", time: "Zeit", guests: "Gäste", option: "Option", price: "Preis", status: "Status", close: "Schließen" },
      loading: "Anfragen werden geladen..."
    },
    login: { title: "Personalzugang", description: "Geben Sie Ihre Anmeldedaten ein", username: "Benutzername", password: "Passwort", submit: "Anmelden", cancel: "Abbrechen", error: "Ungültige Anmeldedaten" }
  }
};