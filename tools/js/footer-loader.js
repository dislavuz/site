async function loadFooter(type) {
    const container = document.getElementById('dynamic-footer');
    if (!container) return;

    // Встроенные данные на случай, если сервер не отдает JSON (ошибка 500 и т.д.)
    const fallbackData = {
        "main": {
            "items": [
                { "href": "tel:+998901148465", "icon": "tools/icons/phone.svg", "alt": "Phone" },
                { "href": "https://telegram.me/alexbotuz", "icon": "tools/icons/telegram.svg", "alt": "Telegram" }
            ]
        },
        "sub": {
            "items": [
                { "href": "index.html", "icon": "tools/icons/back.svg", "alt": "Back", "id": "back-btn" },
                { "href": "tel:+998901148465", "icon": "tools/icons/phone.svg", "alt": "Phone" },
                { "href": "https://telegram.me/alexbotuz", "icon": "tools/icons/telegram.svg", "alt": "Telegram" }
            ]
        }
    };

    try {
        let footerData;
        try {
            const response = await fetch('tools/json/footers.json');
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();
            footerData = data[type];
        } catch (fetchError) {
            console.warn('Используются встроенные данные футера (сервер не ответил):', fetchError);
            footerData = fallbackData[type];
        }

        if (!footerData) return;

        let html = `
            <div class="footer-container footer-${type}-page" style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                <div class="footer-left" style="display: flex; align-items: center; gap: 8px;">
                    <i class="hgi hgi-stroke hgi-rounded hgi-user-circle-02"></i>
                    <span data-lang-key="dev_name">Фролов Вячеслав</span>
                </div>
                <div class="footer-right" style="display: flex; align-items: center; gap: 15px;">
        `;
        
        footerData.items.forEach(item => {
            const langKey = item.alt.toLowerCase();
            html += `<a href="${item.href}" class="footer-btn" ${item.id ? `id="${item.id}"` : ''} aria-label="${item.alt}" data-lang-key="${langKey}" data-lang-aria>
                 <img src="${item.icon}" alt="${item.alt}" style="width: 32px; height: 32px;">
               </a>`;
        });
        
        html += `
                </div>
            </div>
        `;

        container.innerHTML = html;

        // Apply translations if script.js is already loaded and initialized
        if (window.setLanguage) {
            const currentLang = document.documentElement.lang || 'ru';
            window.setLanguage(currentLang);
        }
    } catch (error) {
        console.error('Критическая ошибка футера:', error);
    }
}