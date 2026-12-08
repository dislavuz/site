
## автоматизация обновления кеша:

import requests

def refresh_telegram_preview(url, bot_token, chat_id):
    # Метод отправки сообщения боту, чтобы Telegram проиндексировал ссылку
    api_url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
    payload = {
        "chat_id": chat_id,
        "text": url,
        "disable_web_page_preview": False # Обязательно False!
    }
    response = requests.post(api_url, data=payload)
    return response.json()

