Чтобы при отправке ссылки на наш сайт в Telegram автоматически появлялось изображение, заголовок и краткое описание (так называемый «превью» или «флеш-карточка»), нам нужно правильно настроить Open Graph (OG) метатеги на страницах сайта.

Telegram использует эти метатеги для формирования карточки сообщения. Если они прописаны корректно, бот или алгоритм Telegram подтянет информацию автоматически.

Основные метатеги, которые нужно добавить в <head> твоего сайта:
Вставь этот код в раздел <head> каждой страницы, которую ты хочешь «красиво» отображать:

правила: https://core.telegram.org/constructor/webPage

<!-- Заголовок страницы (отображается жирным шрифтом) -->
<meta property="og:title" content="ИИ-АГЕНТ для отдела SMM">

<!-- Описание (краткий текст под заголовком) -->
<meta property="og:description" content="АВТОМАТИЗАЦИЯ КОНТЕНТА И РАБОТЫ С АУДИТОРИЕЙ">

<!-- Ссылка на изображение (миниатюра) -->
<meta property="og:image" content="https://dislav.uz/tools/img/cover.webp">

<!-- Ссылка на сам сайт (канонический URL) -->
<meta property="og:url" content="https://dislav.uz/smm_2">

<!-- Тип контента -->
<meta property="og:type" content="website">

# STANDART 

Для маленького превью: 
<!-- Open Graph / Telegram / Discord -->
<meta property="og:type" content="website">
<meta property="og:url" content="">
<meta property="og:title" content="">
<meta property="og:description" content="">
<meta property="og:image" content="">

Для огромного превью: 
<!-- Twitter  / Telegram -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="">
<meta property="twitter:title" content="">
<meta property="twitter:description" content="">
<meta property="twitter:image" content="">


=========================

# Лимиты и отображение

Telegram не устанавливает жестких лимитов в символах в своей документации для разработчиков (API), так как это зависит от интерфейса устройства и настроек кэширования. Однако на практике действуют следующие ограничения, чтобы текст не обрезался многоточием:

* **Заголовок (`og:title`)**: Рекомендуется укладываться в **40–50 символов**. Длинные заголовки будут принудительно обрезаны.
* **Описание (`og:description`)**: Обычно отображаются первые 1–2 строки. Оптимальный объем — **100–120 символов**.
* **Изображение**:
* Минимальный размер: **300x200 пикселей**.
* Максимальный вес: **5 МБ**.
* Рекомендуемый формат: JPG, PNG, GIF или WebP.

### Полезные инструменты

1. **[Webpage Bot](https://t.me/WebpageBot)**: Telegram Webpage Bot: Если сайт на базе полноценного веб-приложения или статьи, Telegram предоставляет инструмент Webpage Bot. Он позволяет принудительно обновить кэш.
t.me/WebpageBot

2. **API для разработки**: В документации Telegram API (конструктор `webPage`) указаны параметры, которые система ожидает получить при парсинге страницы.

**Важно:** Убедитесь, что изображения доступны по протоколу **HTTPS** — Telegram часто игнорирует картинки по обычному HTTP в целях безопасности.

