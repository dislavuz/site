document.addEventListener('DOMContentLoaded', () => {
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const toggleDetailsBtn = document.getElementById('toggle-details-btn');
  const detailedPricing = document.getElementById('detailed-pricing');

  const translations = {
    uz: {
      gym_subtitle: "GYM",
      gym_title: "Trenajyor zallari uchun",
      gym_hero_subtitle: "Sizning zalingizni obunachilar uchun interaktiv o‘yinga aylantiradigan virtual assistent.",
      gym_carousel_item1_text: "📸 Zal murabbiylarining suratlari. Avvaldan murabbiylaringizning bir nechta suratlarini tayyorlab qo‘ying: mashqlar, trenajyorlar, dinamik pozalar. Ushbu suratlar xizmat bazasiga aylanadi.",
      gym_carousel_item2_text: "🤳 Obunachining surati. Foydalanuvchi o‘z suratini yuklab, botga yuboradi.",
      gym_carousel_item3_text: "🎲 Tasodifiy «moslashtirish». Assistent bazadan tasodifiy kadrni tanlaydi va obunachining yuzini tanlangan sahnaga joylaydi. Natijada har bir ishtirokchi go‘yoki sizning zalingizning bir qismiga aylanadi.",
      gym_carousel_item4_text: "📡 Ijtimoiy tarmoqlar uchun kontent. Har bir generatsiya qilingan surat — tayyor post materiali. Obunachilar kulgili natijalarni ulashadi, zal esa yangi organik qamrov va auditoriyani jalb qilish imkoniyatiga ega bo‘ladi.",
      gym_note_title: "Eslatma:",
      gym_note_text: "Xizmat Gemini Nano Banana modeli asosida ishlaydi va sizning zal saytingiz yoki Telegram-kanali orqali bevosita foydalanish mumkin.",
      gym_price_table_title: "Xarajatlar",
      gym_price_table_server: "Server",
      gym_price_table_server_price: "95 000 so‘m/oy.",
      gym_price_table_generation: "Bitta surat generatsiyasi (obunachining yuzi murabbiy suratiga qo‘yiladi)",
      gym_price_table_generation_price: "~500 so‘m (≈ 50 000 so‘m 100 ta surat uchun oyiga)",
      gym_price_table_total: "Jami",
      gym_price_table_total_price: "~200 000 so‘mdan/oy (100 ta generatsiya bo‘yicha)",
      gym_price_table_setup: "O‘rnatish (bir martalik)",
      gym_price_table_setup_price: "4 500 000 so‘m",
      shop_title: "«Sinab ko‘rish» do‘konlar uchun",
      shop_hero_subtitle: "Virtual assistent xaridorlaringizga mahsulotlarni onlayn-formatda sinab ko‘rish imkoniyatini taqdim etadi",
      shop_outro_text: "Shu tariqa, har bir foydalanuvchi sizning do‘kon foningizda tanlangan kiyim bilan shaxsiylashtirilgan suratga ega bo‘ladi. Bu esa organik foydalanuvchi kontentining qo‘shimcha kanaliga aylanadi va ijtimoiy tarmoqlarda keng tarqalish ehtimolini oshiradi.",
      shop_how_it_works_title: "Qanday ishlaydi",
      shop_how_it_works_p1: "👕 Rasm T — «Mahsulot kartochkasi». Oddiy mahsulot rasmi.",
      shop_how_it_works_p2: "📸 Rasm G — «Tayyorlama». Sizning xodimingiz (yoki xodimangiz) tovar bilan suratga tushadi va uni kerakli rakursda ko‘rsatadi.Mijoz bu suratni ko‘rmaydi.",
      shop_how_it_works_p3: "🤳 Rasm S — «Mijoz selfisi». Xaridor botga o‘z suratini yuboradi.",
      shop_how_it_works_p4: "✨ Rasm End — «Yakuniy rasm». G rasimidagi xodim qiyofasi avtomatik tarzda S rasimidagi mijoz qiyofasiga almashtiriladi.",
      shop_how_it_works_p5: "🎉 Natijada mijoz do‘konga kelmasdan turib, mahsulotni o‘zida ko‘rib chiqadi.",
      shop_note_title: "Izoh:",
      shop_note_text: "«Xizmat Gemini Nano Banana modeliga asoslangan bo‘lib, murakkab sozlamalarsiz bevosita do‘kon sayti yoki Telegram-kanali orqali foydalanish uchun taqdim etiladi».",
      title: "Virtual assistent biznes uchun",
      what_is_it_title: "Bu nima",
      assistant_hero_title: "Virtual assistent biznes uchun",
      assistant_hero_subtitle: "Mijozlarni messenjer orqali ovozli xabarlar yordamida yozib qo‘yish vositasi. Virtual assistent brauzerda ishlaydi va Google Kalendar bilan sinxronlashadi.",
      how_it_works_title: "Qanday ishlaydi",
      how_it_works_p1: "Mijoz tashrif buyurmoqchi bo‘lgan vaqtini ovozli xabar orqali yuboradi.",
      how_it_works_p2: "Virtual assistent bu so‘rovni qayta ishlaydi, kalendarga yozuv qo‘shadi va bo‘lajak uchrashuv haqida ham mijozga, ham sizning xodimlaringizga eslatma yuboradi.",
      how_it_works_p3: "Kerak bo‘lsa, bot xizmat iste’molchisi va xodimlar o‘rtasida tarjimon sifatida ham ishlashi mumkin.",
      what_business_gets_title: "Biznes nima oladi",
      feature_1: "🎤 Murakkab interfeyssiz ovozli boshqaruv",
      feature_2: "📅 Xatosiz va chalkashliksiz aniq vaqt hisobi",
      feature_3: "👩‍💼 Administratorlarni rutindan ozod qilish",
      feature_4: "🌍 Mijozlarga qulay bo‘lishi uchun turli tillarni qo‘llab-quvvatlash",
      expenses_title: "Xarajatlar",
      expenses_li1: "VPS-server: oyiga 95 000 so‘mdan",
      expenses_li2: "Google API tokenlari: oyiga $0 dan $50 gacha (hajmga qarab)",
      expenses_li3: "O‘rnatish: 4 500 000 so‘m (bir martalik)",
      assistant_page_title: "Assistent 24/7",
      hero_title: "Biznes jarayonlarini avtomatlashtirish uchun Telegram botlari va mini-ilovalar ishlab chiqish.",
      hero_subtitle: "Funksionallik va natijaga e'tibor qaratgan zamonaviy veb-saytlar yaratish.",
      hero_cta: "Sinab ko'rish",
      solution_title: "Yechim tavsifi",
      solution_li1: "Telegram-bot yoki veb-sahifa orqali ovozli yozuv",
      solution_li2: "Google Taqvim bilan avtomatik integratsiya",
      solution_li3: "Mijoz va usta uchun eslatmalar",
      solution_li4: "O'zbek, rus va ingliz tillarini qo'llab-quvvatlash",
      features_title: "Afzalliklari",
      school_subtitle: "maktab",
      shop_subtitle: "Do'kon",
      doors_subtitle: "Eshiklar",
      service_subtitle: "Assistent",
      site_subtitle: "Sayt",
      service_hero_title: "Sartaroshxonaga aqlli bot orqali yozilish — qo'ng'iroqlar va ortiqcha yozishmalarsiz.",
      service_hero_subtitle: "Mijozlar messenjerda ovozli xabar yuboradilar va bot avtomatik ravishda tashrif sanasi va vaqtini salon taqvimida qayd etadi. Tizim yozuv yo'qolmasligi uchun mijozni ham, ustani ham oldindan xabardor qiladi.",
      hero_title_index: "Rutin jarayonlarni avtomatlashtirish.",
      hero_subtitle_index: "Sun'iy intellektdan foydalangan holda Telegram'da mini-ilovalar va botlar yaratish.",
      our_activity: "Faoliyat",
      ready_solutions: "Tayyor yechimlar",
      dev_info_header: "Dasturchi",
      dev_name: "Frolov Vyacheslav",
      dev_exp: "Professional ish tajribasi: 3 yil",
      dev_deals: "Barcha bitimlar va hujjat almashinuvi <a href=\"https://didox.uz\" target=\"_blank\">Didox.uz</a> elektron hujjat aylanishi tizimi orqali rasman amalga oshiriladi.",
      school_assistant_page_title: "Hisobotlarni avtomatlashtirish",
      school_hero_title: "O‘qituvchilar elektron jadvalarda o‘quv jurnallari va hisobotlarni tez va qulay yuritish imkoniyatiga ega bo‘ladi.",
      school_hero_subtitle: "Jadvalarga o‘quvchilar, ota-onalar va hamkasblar istalgan qurilmadan kira oladi, zarurat bo‘lsa ularni odatiy shaklda chop etish ham mumkin.",
      school_solution_title: "Qanday ishlaydi",
      school_solution_li1: "Masalan, daftarlarni tekshirish vaqtida o‘qituvchi baholar va izohlarni ovoz bilan aytadi, tekshirilayotgan materialdan chalg‘imaydi.",
      school_solution_li2: "Virtual assistent ovozli xabarlarni qabul qiladi va ma’lumotlarni to‘g‘ridan-to‘g‘ri Google Jadvaliga kiritadi.",
      school_solution_li3: "Ma’lumotlar servisda saqlanmaydi — ular faqat maktab hujjatlaridagina qayd etiladi.",
      school_features_title: "Afzalliklar",
      school_feature_1: "🎤 Ovozli boshqaruv — vaqt tejalishi va kamroq qo‘l mehnati",
      school_feature_2: "📱 Telefon va noutbukdan brauzer orqali kirish imkoniyati",
      school_feature_3: "👨‍👩‍👧‍👦 Ochiqlik: ota-onalar, o‘quvchilar va ma’muriyat doimiy ravishda yangilangan ma’lumotlarni ko‘rishadi",
      school_feature_4: "🔒 Xavfsizlik: servis hech qanday ma’lumotni saqlamaydi",
      btn_view: "Ko'rish",
      school_price_info: "O‘rnatish: 300 000 so‘m",
      view_button: "Ko'rish",
      price_info: "Abonent to'lovi: 200 000 / oyiga",
      price_table_title: "Narx",
      price_table_service_header: "Xizmat",
      price_table_price_header: "Narx",
      price_table_var1_title: "Variant 1 (do‘kon fotosiz)",
      price_table_server: "Server",
      price_table_var1_server_price: "95 000 so‘m/oy",
      price_table_fitting: "Sinov",
      price_table_var1_fitting_price: "~500 so‘m (≈ 50 000 so‘m / 100)",
      price_table_total: "Jami",
      price_table_var1_total_price: "~200 000 so‘mdan/oy",
      price_table_var2_title: "Variant 2 (do‘kon fotosi bilan)",
      price_table_var2_server_price: "95 000 so‘m/oy",
      price_table_var2_fitting_price: "~500 so‘m",
      price_table_photo: "Do‘kon fotosi",
      price_table_var2_photo_price: "+500 so‘m",
      price_table_var2_total_price: "~1 000 so‘m / 1 (≈ 100 000 / 100)",
      price_table_var2_two_items: "2 ta mahsulot bitta suratda",
      price_table_var2_two_items_price: "~1 500 so‘m",
      price_table_var2_total_monthly: "~200 000 so‘mdan/oy",
      price_table_setup_title: "O‘rnatish",
      price_table_onetime: "Bir martalik",
      price_table_setup_onetime_price: "4 500 000 so‘m",
      secretary_subtitle: "kotib",
      title_secretary: "Kotib 24/7",
      secretary_block1_header: "Kotib 24/7",
      secretary_block1_title: "🤖 Telegram-bot sizning «raqamli dublingiz» sifatida",
      secretary_block1_subtitle: "Biz Telegram-botni yaratamiz, u oddiy akkauntga o‘xshaydi va quyidagilarni qila oladi:",
      secretary_block1_li1: "Siz yoki kompaniyangiz haqidagi barcha savollarga javob berish",
      secretary_block1_li2: "Siz yuklagan ma’lumotlar asosida ishlash",
      secretary_block1_li3: "Sizni oddiy javoblardan ozod qilish",
      secretary_block1_p2: "Sizning obunachilaringiz tez va aniq javob beradigan «jonli» akkaunt bilan muloqot qiladilar.",
      secretary_block2_header: "Siz olasiz",
      secretary_block2_f1: "Brendingizga mos, ishlashga tayyor bot",
      secretary_block2_f2: "Bilim bazasini yangilash va kengaytirish imkoniyati",
      secretary_block2_f3: "Obunachilar bilan tabiiy muloqot",
      secretary_block2_f4: "Qo‘shimcha kuch sarflamasdan avtomatlashtirilgan aloqa",
      secretary_block3_header: "Xarajatlar",
      secretary_block3_li1: "Botni yaratish va sozlash: $70",
      secretary_block3_li2: "Servisni qo‘llab-quvvatlash: oyiga 400 000 so‘mdan",
      secretary_block3_li3: "Ma’lumotlarni yangilash: bepul (mustaqil ravishda)",
      secretary_block3_li4: "Qo‘shimcha funksiyalar (tahlil, integratsiyalar): alohida kelishiladi",
      secretary_block4_header: "Qanday boshlash kerak",
      secretary_block4_li1: "Biz bilan bog‘laning va vazifalaringizni tushuntiring",
      secretary_block4_li2: "Biz yechimni taklif qilamiz va prototip tayyorlaymiz",
      secretary_block4_li3: "Bir necha kundan so‘ng sizda Telegram’da «raqamli yordamchi» bo‘ladi",
      secretary_block4_p1: "Sizning botingiz sizning o‘rningizga javob beradi — sizning ovozingiz bilan va sizga moslab yaratilgan realistik avatar orqali.",
      doors_title: "Eshiklarni sinab ko‘rish",
      doors_hero_subtitle: "Virtual yordamchi xaridorlarga sizning do‘koningizdagi tanlangan eshik ularning interyerida qanday ko‘rinishini xarid qilishdan oldin ko‘rsatadi",
      doors_how_it_works_title: "Qanday ishlaydi",
      doors_how_it_works_p1: "🚪 Xaridor o‘z xonasi suratini yuklaydi va sizning do‘koningizdagi eshiklar orasidan tanlaydi",
      doors_note_title: "Izoh:",
      doors_note_text: "Xizmat Gemini Nano Banana modeli asosida ishlaydi va do‘konning veb-sayti yoki Telegram kanali orqali qo‘shimcha sozlamalarsiz va xodimlarni o‘qitmasdan foydalanish mumkin.",
      doors_business_effect_title: "Biznes uchun foyda:",
      doors_business_effect_li1: "xaridga bo‘lgan to‘siqni kamaytiradi",
      doors_business_effect_li2: "onlayn so‘rovlarning konversiyasini oshiradi",
      doors_price_server: "Server",
      doors_price_server_price: "95 000 so‘m / oy",
      doors_price_photo: "Mijoz xonasi surati",
      doors_price_photo_price: "+500 so‘m",
      doors_price_fitting: "Sinov (eshikni joylashtirish)",
      doors_price_fitting_price: "~500 so‘m",
      doors_price_total_price: "~1 000 so‘m / 1 (≈ 100 000 so‘m / 100)",
      doors_price_two_doors: "2 ta eshik bitta rasmda",
      doors_price_two_doors_price: "~1 500 so‘m",
      doors_price_approx: "Taxminan",
      doors_price_approx_price: "~200 000 so‘m / oy",
      doors_price_setup_price: "4 500 000 so‘m"
    },
    ru: {
      gym_subtitle: "GYM",
      gym_title: "Для тренажёрного зала",
      gym_hero_subtitle: "Виртуальный ассистент, превращающий ваш зал в интерактивную игру для подписчиков.",
      gym_carousel_item1_text: "📸 Фото тренеров в вашем зале. Заранее подготовьте несколько фотографий своих тренеров во время работы: упражнения, тренажёры, динамичные позы. Эти снимки станут базой для сервиса.",
      gym_carousel_item2_text: "🤳 Фото подписчика. Пользователь загружает своё фото и отправляет его боту.",
      gym_carousel_item3_text: "🎲 Рандомная «примерка». Ассистент подбирает случайный кадр из базы тренеров и вставляет лицо подписчика на выбранную сцену. Получается персонализированная фотография, где каждый участник словно становится частью вашего зала.",
      gym_carousel_item4_text: "📡 Контент для соцсетей. Каждое сгенерированное изображение — готовый материал для публикаций. Подписчики получают повод делиться забавными результатами, а зал — новый источник органического охвата и дополнительное вовлечение аудитории.",
      gym_note_title: "Примечание:",
      gym_note_text: "Сервис работает на базе модели Gemini Nano Banana и доступен напрямую через сайт или Telegram-канал вашего зала.",
      gym_price_table_title: "Расходы",
      gym_price_table_server: "Сервер",
      gym_price_table_server_price: "95 000 сум/мес.",
      gym_price_table_generation: "Генерация одной фотографии (лицо подписчика на фото тренера)",
      gym_price_table_generation_price: "~500 сум (≈ 50 000 сум за 100 фото в месяц)",
      gym_price_table_total: "Итого",
      gym_price_table_total_price: "от ~200 000 сум/мес (при 100 генерациях)",
      gym_price_table_setup: "Установка (разово)",
      gym_price_table_setup_price: "4 500 000 сум",
      shop_title: "«Примерка» для магазинов",
      shop_hero_subtitle: "Виртуальный ассистент обеспечивает покупателям Вашего магазина возможность примерки товаров в онлайн-формате",
      shop_outro_text: "Таким образом, каждый пользователь получает персонализированное фото в выбранной одежде на фоне именно вашего магазина. Это превращается в дополнительный канал органического пользовательского контента и увеличивает вероятность его масштабного распространения в социальных сетях.",
      shop_how_it_works_title: "Как это работает",
      shop_how_it_works_p1: "👕 Картинка T — «Карточка товара». Обычное фото товара",
      shop_how_it_works_p2: "📸 Картинка G — «Заготовка». Ваш сотрудник (или сотрудница) фотографируется с товаром и показывает его под нужным ракурсом. Ваш клиент эту фотографию не видит.",
      shop_how_it_works_p3: "🤳 Картинка S — «Селфи клиента». Покупатель отправляет своё фото в бота",
      shop_how_it_works_p4: "✨ Картинка End — «Итоговое фото». Личность сотрудника из картинки G автоматически заменяется на личность клиента из картинки S.",
      shop_how_it_works_p5: "🎉 В результате клиент видит товар на себе ещё до прихода в магазин.",
      shop_note_title: "Примечание:",
      shop_note_text: "«Сервис работает на базе модели Gemini Nano Banana и доступен напрямую через сайт или Telegram-канал магазина без сложных настроек».",
      title: "Виртуальный ассистент для бизнеса",
      what_is_it_title: "Что это такое",
      assistant_hero_title: "Виртуальный ассистент для бизнеса",
      assistant_hero_subtitle: "Инструмент для записи клиентов через голосовые сообщения в мессенджере. Виртуальный ассистент работает в браузере и синхронизируется с Google Календарём.",
      how_it_works_title: "Как это работает",
      how_it_works_p1: "Ваш клиент отправляет голосовое сообщение с желаемым временем визита.",
      how_it_works_p2: "Виртуальный ассистент обрабатывает запрос, заносит запись в календарь и напоминает как самому гостю, так и вашим сотрудникам о предстоящей встрече.",
      how_it_works_p3: "При необходимости бот может выступать переводчиком между потребителем услуг и персоналом.",
      what_business_gets_title: "Что получает бизнес",
      feature_1: "🎤 Голосовое управление без сложных интерфейсов",
      feature_2: "📅 Чёткий учёт времени без ошибок и накладок",
      feature_3: "👩‍💼 Освобождение администраторов от рутинных задач",
      feature_4: "🌍 Поддержка разных языков для удобства клиентов",
      expenses_title: "Расходы",
      expenses_li1: "VPS-сервер: от 95 000 сумов в месяц",
      expenses_li2: "Google API токены: от $0 до $50 в месяц (в зависимости от объёмов)",
      expenses_li3: "Подключение и настройка: 4 500 000 сумов (разовый платёж)",
      assistant_page_title: "Ассистент 24/7",
      hero_title: "Разработка сайтов, ботов (телеграм / инстаграм) и мини-приложений для автоматизации бизнес-процессов.",
      hero_subtitle: "Создание современных веб-сайтов с фокусом на функциональность и результат.",
      hero_cta: "Попробовать",
      solution_title: "Описание решения",
      solution_li1: "Запись на услуги голосовыми сообщениями в чате с ботом салона, кафе, гостиницы, магазина",
      solution_li2: "Автоматическая интеграция с Google Календарём",
      solution_li3: "Напоминания для клиента и мастера",
      solution_li4: "Мультиязычный ассистент",
      features_title: "Преимущества",
      school_subtitle: "Школа",
      shop_subtitle: "Магазин",
      doors_subtitle: "Двери",
      service_subtitle: "Ассистент",
      site_subtitle: "Сайт",
      service_hero_title: "Умный бот для записи на стрижку — без звонков и лишней переписки.",
      service_hero_subtitle: "Клиенты отправляют голосовое сообщение в мессенджере, а бот автоматически фиксирует дату и время визита в календаре салона. Система заранее уведомляет и клиента, и мастера, чтобы запись не потерялась.",
      hero_title_index: "Автоматизация рутинных процессов",
      hero_subtitle_index: "Создаём мини-приложения и Telegram-ботов. Подключаем Искусственный интеллект к вашим задачам",
      our_activity: "Деятельность",
      ready_solutions: "Готовые решения",
      dev_info_header: "Разработчик",
      dev_name: "Фролов Вячеслав",
      dev_exp: "Профессиональный стаж: 3 года",
      dev_deals: "Все сделки и документооборот осуществляются официально через систему электронного документооборота <a href=\"https://didox.uz\" target=\"_blank\">Didox.uz</a>.",
      school_assistant_page_title: "Автоматизация отчетности",
      school_hero_title: "Учителя получают возможность быстро и удобно вести учебные журналы и отчёты в электронном виде.",
      school_hero_subtitle: "Доступ к таблицам имеют ученики, родители и коллеги с любого устройства, а при необходимости их можно распечатать в привычном формате.",
      school_solution_title: "Как это работает",
      school_solution_li1: "Проверяя, например, тетради, учитель диктует оценки и комментарии, не отрываясь от проверяемого материала.",
      school_solution_li2: "Виртуальный ассистент в режиме диалога получает голосовые сообщения и заносит данные напрямую в Google Таблицу.",
      school_solution_li3: "Информация не хранится в сервисе — она сразу фиксируется только в документах самой школы.",
      school_features_title: "Преимущества",
      school_feature_1: "🎤 Голосовое управление — экономия времени и меньше ручной работы",
      school_feature_2: "📱 Доступ с телефона и ноутбука в браузere",
      school_feature_3: "👨‍👩‍👧‍👦 Прозрачность: родители, ученики и администрация видят актуальные данные",
      school_feature_4: "🔒 Безопасность: сервис не хранит никакой информации",
      btn_view: "Посмотреть",
      school_price_info: "Установка: 300 000 сумов",
      view_button: "Посмотреть",
      price_info: "Абонентская плата: 200 000 / месяц",
      price_table_title: "Стоимость",
      price_table_service_header: "Услуга",
      price_table_price_header: "Цена",
      price_table_var1_title: "Вариант 1 (без фото магазина)",
      price_table_server: "Сервер",
      price_table_var1_server_price: "95 000 сум/мес",
      price_table_fitting: "Примерка",
      price_table_var1_fitting_price: "~500 сум (≈ 50 000 сум / 100)",
      price_table_total: "Итого",
      price_table_var1_total_price: "от ~200 000 сум/мес",
      price_table_var2_title: "Вариант 2 (с фото магазина)",
      price_table_var2_server_price: "95 000 сум/мес",
      price_table_var2_fitting_price: "~500 сум",
      price_table_photo: "Фото магазина",
      price_table_var2_photo_price: "+500 сум",
      price_table_var2_total_price: "~1 000 сум / 1 (≈ 100 000 / 100)",
      price_table_var2_two_items: "2 товара на одном фото",
      price_table_var2_two_items_price: "~1 500 сум",
      price_table_var2_total_monthly: "~200 000 сум/мес",
      price_table_setup_title: "Установка",
      price_table_onetime: "Разово",
      price_table_setup_onetime_price: "4 500 000 сум",
      secretary_subtitle: "Секретарь",
      title_secretary: "Секретарь 24/7",
      secretary_block1_header: "Секретарь 24/7",
      secretary_block1_title: "🤖 Telegram-бот как ваш «цифровой двойник»",
      secretary_block1_subtitle: "Мы создадим Telegram-бота, который будет выглядеть как обычный аккаунт и сможет:",
      secretary_block1_li1: "Отвечать на все вопросы о вас или вашей компании",
      secretary_block1_li2: "Работать на основе информации, которую вы сами загружаете",
      secretary_block1_li3: "Освободить вам время от рутинных ответов",
      secretary_block1_p2: "Ваши подписчики будут общаться с «живым» аккаунтом, который всегда отвечает быстро и по делу.",
      secretary_block2_header: "Что вы получаете",
      secretary_block2_f1: "🚀 Полностью готовый к работе бот под ваш бренд",
      secretary_block2_f2: "Возможность обновлять и расширять базу знаний",
      secretary_block2_f3: "Естественная коммуникация с подписчиками",
      secretary_block2_f4: "Автоматизация обратной связи без лишних усилий",
      secretary_block3_header: "Расходы",
      secretary_block3_li1: "Разработка и настройка бота: $70",
      secretary_block3_li2: "Поддержка работы сервиса: 400 000 сумов/мес",
      secretary_block3_li3: "Обновление данных: бесплатно (самостоятельно)",
      secretary_block3_li4: "Дополнительные функции (аналитика, интеграции): обсуждается индивидуально",
      secretary_block4_header: "Как начать",
      secretary_block4_li1: "Свяжитесь с нами и расскажите о ваших задачах",
      secretary_block4_li2: "Мы предложим решение и подготовим прототип",
      secretary_block4_li3: "Через несколько дней у вас будет «цифровой помощник» в Telegram",
      secretary_block4_p1: "Ваш бот будет отвечать за Вас — Вашим голосом и с реалистичной аватаркой, созданной специально под Вас",
      doors_title: "Примерка дверей",
      doors_hero_subtitle: "Виртуальный ассистент позволяет покупателям увидеть, как выбранная дверь из ассортимента из вашего магазина будет смотреться именно в их интерьere — ещё до покупки",
      doors_how_it_works_title: "Как это работает",
      doors_how_it_works_p1: "🚪 Покупатель загружает фото своей комнаты и выбирает дверь из ассортимента вашего магазина",
      doors_note_title: "Примечание:",
      doors_note_text: "Сервис работает на базе модели Gemini Nano Banana и доступен напрямую через сайт или Telegram-канал магазина без сложных настроек и обучения персонала",
      doors_business_effect_title: "Эффект для бизнеса:",
      doors_business_effect_li1: "снижает барьер к покупке",
      doors_business_effect_li2: "повышает конверсию онлайн-заявок",
      doors_price_server: "Сервер",
      doors_price_server_price: "95 000 сум / мес",
      doors_price_photo: "Фото помещения клиента",
      doors_price_photo_price: "+500 сум",
      doors_price_fitting: "Примерка",
      doors_price_fitting_price: "~500 сум",
      doors_price_total_price: "~1 000 сум / 1 (≈ 100 000 сум / 100)",
      doors_price_two_doors: "2 двери на одном фото",
      doors_price_two_doors_price: "~1 500 сум",
      doors_price_approx: "Ориентировочно",
      doors_price_approx_price: "~200 000 сум / мес",
      doors_price_setup_price: "4 500 000 сум"
    }
  };

  const setLanguage = (lang) => {
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
    if (langToggleBtn) {
      langToggleBtn.textContent = lang === 'ru' ? 'UZ' : 'RU';
    }

    document.querySelectorAll('[data-lang-key]').forEach(el => {
      const key = el.getAttribute('data-lang-key');
      if (translations[lang] && translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });
  };

  const toggleLanguage = () => {
    const currentLang = document.documentElement.lang || 'ru';
    const newLang = currentLang === 'ru' ? 'uz' : 'ru';
    setLanguage(newLang);
  };

  const applyTheme = (theme) => {
    document.documentElement.className = theme;
    localStorage.setItem('theme', theme);
  };

  const toggleTheme = () => {
    const currentTheme = document.documentElement.className || 'light-theme';
    const newTheme = currentTheme === 'light-theme' ? 'dark-theme' : 'light-theme';
    applyTheme(newTheme);
  };

  // Event Listeners
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', toggleLanguage);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  if (toggleDetailsBtn) {
    toggleDetailsBtn.addEventListener('click', () => {
      detailedPricing.classList.toggle('hidden');
      if (detailedPricing.classList.contains('hidden')) {
        toggleDetailsBtn.textContent = translations[document.documentElement.lang].btn_details;
      } else {
        toggleDetailsBtn.textContent = translations[document.documentElement.lang].btn_hide_details || 'Скрыть'; // Add btn_hide_details to translations
      }
    });
  }

  // Initial Setup
  const savedLang = localStorage.getItem('lang') || 'ru';
  setLanguage(savedLang);

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark-theme');
  } else {
    // Auto-detect theme based on Tashkent time
    const tashkentTime = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Tashkent', hour12: false, hour: 'numeric' });
    const hour = parseInt(tashkentTime, 10);
    if (hour >= 19 || hour < 6) {
      applyTheme('dark-theme');
    }
    else {
      applyTheme('light-theme');
    }
  }


  // Logic for test_3 page location button
  const locationBtn = document.getElementById('location-btn');
  const locationLinks = document.getElementById('location-links');

  if (locationBtn && locationLinks) {
    locationBtn.addEventListener('click', () => {
      locationLinks.classList.toggle('hidden');
    });
  }

  // Function to display or hide an image
  const displayImage = (button, imageContainer, imageUrl) => {
    // Check if the image is already displayed in this container
    const isImageCurrentlyDisplayed = imageContainer.querySelector('img');

    // Hide all image containers first
    document.querySelectorAll('[id$="-image-container"]').forEach(container => {
      container.innerHTML = '';
    });

    // If the image was already displayed, we just hid it, so we're done.
    // Otherwise, display the new image.
    if (!isImageCurrentlyDisplayed) {
      const linkUrl = button.href;

      const imgElement = document.createElement('img');
      imgElement.src = imageUrl;
      imgElement.alt = 'Example Image';
      imgElement.className = 'content-img';

      const linkElement = document.createElement('a');
      linkElement.className = 'content-img-link';
      linkElement.href = linkUrl;
      linkElement.target = '_self'; // Open link in tab
      linkElement.appendChild(imgElement);

      imageContainer.appendChild(linkElement);
    }
  };

  // Event listeners for example buttons
  const example1Btn = document.getElementById('example1-btn');
  const example1ImageContainer = document.getElementById('example1-image-container');
  if (example1Btn && example1ImageContainer) {
    example1Btn.addEventListener('click', (event) => {
      event.preventDefault();
      displayImage(example1Btn, example1ImageContainer, 'img/img_1.jpg');
    });
  }

  const example2Btn = document.getElementById('example2-btn');
  const example2ImageContainer = document.getElementById('example2-image-container');
  if (example2Btn && example2ImageContainer) {
    example2Btn.addEventListener('click', (event) => {
      event.preventDefault();
      displayImage(example2Btn, example2ImageContainer, 'img/img_2.jpg');
    });
  }

  const example3Btn = document.getElementById('example3-btn');
  const example3ImageContainer = document.getElementById('example3-image-container');
  if (example3Btn && example3ImageContainer) {
    example3Btn.addEventListener('click', (event) => {
      event.preventDefault();
      displayImage(example3Btn, example3ImageContainer, 'img/img_3.jpg');
    });
  }

  // Carousel Logic
  const carousel = document.querySelector('.carousel');
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const prevButton = document.querySelector('.carousel-prev');
    const nextButton = document.querySelector('.carousel-next');
    const slideCount = slides.length;
    let currentIndex = 0;

    const showSlide = (index) => {
      slides.forEach((slide, i) => {
        if (i === index) {
          slide.classList.add('active');
          slide.classList.remove('hidden');
        } else {
          slide.classList.remove('active');
          slide.classList.add('hidden');
        }
      });
      currentIndex = index;
    };

    if (prevButton && nextButton) {
      prevButton.addEventListener('click', () => {
        showSlide((currentIndex - 1 + slideCount) % slideCount);
      });

      nextButton.addEventListener('click', () => {
        showSlide((currentIndex + 1) % slideCount);
      });
    }

    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      touchEndY = e.changedTouches[0].screenY;
      handleSwipe();
    });

    const handleSwipe = () => {
      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;
      const swipeThreshold = 50; // Minimum distance for a swipe

      if (Math.abs(deltaX) > Math.abs(deltaY)) { // It's a horizontal swipe
        if (Math.abs(deltaX) > swipeThreshold) {
          if (deltaX < 0) {
            // Swiped left
            showSlide((currentIndex + 1) % slideCount);

          } else {
            // Swiped right
            showSlide((currentIndex - 1 + slideCount) % slideCount);
          }
        }
      }
    };

    showSlide(0);
  }
});
