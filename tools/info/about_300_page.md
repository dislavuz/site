# 300.html — Architecture & Protection

## Purpose
Business-card page for developer Vyacheslav Frolov (dislav.uz/300).

## Protection Strategy
To prevent casual copying of page code, all content and logic are externalized:

- **300.html** (0.9 KB) — minimal shell with empty containers (`<div id="bcHead">`, etc.), no text, no styles, no scripts inline.
- **tools/css/300.css** — all styles externally.
- **tools/js/300.js** — all content data (name, phone, services, FAQ, icons) + rendering + interactivity. **Obfuscated** via `javascript-obfuscator` (rc4 string encoding, compact mode). No plain-text strings visible.
- **tools/js/300.src.js** — clean readable source (gitignored, local only).

## How to Edit

1. Edit `tools/js/300.src.js` (it's the human-readable version).
2. Re-obfuscate:
   ```
   npx javascript-obfuscator tools/js/300.src.js --output tools/js/300.js --compact true --string-array-encoding rc4 --string-array-threshold 1 --rename-globals false --self-defending false --disable-console-output false
   ```
3. Test locally: serve `site/` via `python -m http.server 8899`, open `localhost:8899/300.html`.
4. Commit and push.

## Data Safety

- `300.src.js` contains the phone number (`+998901148465`) and name in plain text. It is excluded from git via `.gitignore` (`tools/js/*.src.js`).
- Only `300.js` (obfuscated) is committed and deployed.
- Never add `300.src.js` to git.

## Rendering Flow

```
page load → 300.js executes → render() populates all containers → bindAll() attaches event handlers → scaleName() sizes the name
```

All content is in `_data` object inside the IIFE.
