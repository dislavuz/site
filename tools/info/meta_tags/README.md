# OG meta tags + Telegram preview refresh

## 1. Add OG tags to `<head>`

```html
<meta property="og:title" content="ЗАГОЛОВОК">
<meta property="og:description" content="ОПИСАНИЕ">
<meta property="og:image" content="https://dislav.uz/tools/img/cover.webp">
<meta property="og:url" content="https://dislav.uz/ПУТЬ_К_СТРАНИЦЕ">
<meta property="og:type" content="website">
```

- `og:url` must match the actual page path (e.g. `/smm-ai-agent`)
- `og:image` must be absolute URL

## 2. Commit and push

```bash
cd site
git add <file>
git commit -m "message"
GIT_SSH_COMMAND="ssh -i $HOME/.ssh/toma_arsenal_D -p 22 -o StrictHostKeyChecking=no -o PasswordAuthentication=no" git push live main
```

## 3. Verify server

```bash
curl -s -o /dev/null -w "%{http_code}" https://dislav.uz/ПУТЬ
curl -s https://dislav.uz/ПУТЬ | grep "og:"
```

Must return `200` and show correct OG tags.

## 4. Refresh Telegram preview

Send message via Bot API with JSON (NOT URL-encoded):

```python
import requests, json

TOKEN = '8359500525:AAE2-YeGa0N98Uss31KqHUdzPwTNSMUGAEU'
CHAT_ID = 8496691860

payload = {
    'chat_id': CHAT_ID,
    'text': 'https://dislav.uz/ПУТЬ',
    'link_preview_options': {
        'is_disabled': False,
        'prefer_large_media': True,
        'show_above_text': True
    }
}
r = requests.post(f'https://api.telegram.org/bot{TOKEN}/sendMessage', json=payload)
```

> **Why JSON, not `data=`**: `urllib.parse.urlencode()` converts `False` to string `'False'` (non-empty = truthy), which Telegram interprets as `true` → preview disabled.

## 5. Cache-busting for stubborn URLs

If the URL was previously crawled and cached (especially if the server returned 500 or OG tags were missing), Telegram remembers "no preview". To force a fresh crawl:

- Add a unique query param: `https://dislav.uz/page?v=TIMESTAMP`
- Each unique URL gets a fresh crawl
- The clean URL will eventually expire from cache (hours to weeks)

## Known issues

- No automatic method to clear Telegram's per-URL cache for previously failed crawls
- `@WebpageBot` requires manual interaction (codes, phone number)
- Telethon requires phone auth + 2FA (not automatable)
- Fixing 500 errors (e.g. `robots.txt`) removes the root cause but doesn't clear existing cache
