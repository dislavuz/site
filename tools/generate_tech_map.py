#!/usr/bin/env python3
"""
Генератор технологической карты (точная копия стиля reference.html).

По умолчанию генерирует страницу с ПУСТЫМИ графами (—).

Пример использования:
  python3 tools/generate_tech_map.py --empty --out workbook/tech-map-template.html

  # С заполненными данными через JSON
  python3 tools/generate_tech_map.py --json - --out workbook/filled.html << 'JEOF'
  {
    "order_id": "1482",
    "date": "07.05.2026",
    "status": "Active",
    "sections": [
      {
        "title": "01 / Орг. данные",
        "fields": [
          {"label": "Заказчик", "value": "Polimer-Plast Group"},
          {"label": "Менеджер", "value": "Malik (AI Agent)"},
          {"label": "Бренд", "value": "PureFlow"},
          {"label": "Договор", "value": "№284/26-УЗ"},
          {"label": "Предоплата (%)", "value": "50%"},
          {"label": "Цена за 1 кг", "value": "2.45 USD"}
        ]
      }
    ]
  }
  JEOF

Когда просишь "показать наглядно" — запускай этот скрипт для генерации шаблона.
Затем заполняй значения в data.
"""

import argparse
import json
import secrets
from datetime import datetime
from pathlib import Path
from typing import Any

DEFAULT_EMPTY_DATA: dict[str, Any] = {
    "title": "Технологическая карта",
    "order_id": "—",
    "date": "—",
    "status": "Шаблон",
    "sections": [
        {
            "title": "01 / Орг. данные",
            "fields": [
                {"label": "Заказчик", "value": "—"},
                {"label": "Менеджер", "value": "—"},
                {"label": "Бренд", "value": "—"},
                {"label": "Договор", "value": "—"},
                {"label": "Предоплата (%)", "value": "—"},
                {"label": "Цена за 1 кг", "value": "—"},
            ],
        },
        {
            "title": "02 / Линейный Workflow",
            "fields": [
                {"label": "Текущий этап", "value": "—", "active": True},
                {"label": "Ответственный", "value": "—"},
                {"label": "Следующий этап", "value": "—"},
                {"label": "ID трансляции", "value": "—"},
            ],
        },
        {
            "title": "03 / Логистика",
            "fields": [
                {"label": "Объём (кг)", "value": "—"},
                {"label": "Дата принятия", "value": "—"},
                {"label": "Отгрузка", "value": "—"},
                {"label": "Срок (дн)", "value": "—"},
            ],
        },
        {
            "title": "04 / Склад и Сырье",
            "fields": [
                {"label": "Сырье (Инвентарь)", "value": "—"},
                {"label": "Забронировано", "value": "—"},
                {"label": "Остаток на складе", "value": "—"},
                {"label": "Краситель", "value": "—"},
            ],
        },
        {
            "title": "05 / Параметры изделия",
            "fields": [
                {"label": "Наименование", "value": "—"},
                {"label": "Сырье", "value": "—"},
                {"label": "Размеры (ДхШ)", "value": "—"},
                {"label": "Толщина (мкр)", "value": "—"},
            ],
        },
        {
            "title": "06 / Печать",
            "fields": [
                {"label": "Стороны", "value": "—"},
                {"label": "Цветов", "value": "—"},
                {"label": "Пантоны", "value": "—", "full_width": True},
            ],
        },
    ],
}

CSS = '''    :root {
      color-scheme: light dark;
      --bg: #0a0a0c;
      --surface: #141417;
      --border: #2a2a30;
      --accent: #00ff95;
      --text-main: #ffffff;
      --text-secondary: #8e8e93;
      --field-bg: #1c1c21;
    }
    @media (prefers-color-scheme: light) {
      :root {
        --bg: #f5f5f7;
        --surface: #ffffff;
        --border: #d2d2d7;
        --accent: #00ad65;
        --text-main: #1d1d1f;
        --text-secondary: #6e6e73;
        --field-bg: #fbfbfd;
      }
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: var(--bg);
      color: var(--text-main);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    .container { max-width: 800px; margin: 0 auto; padding: 40px 20px; }
    header {
      border-left: 4px solid var(--accent);
      padding-left: 20px;
      margin-bottom: 40px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    h1 { font-size: 24px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
    .meta { display: flex; gap: 20px; font-size: 12px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; }
    .meta b { color: var(--accent); }
    .status-badge {
      padding: 4px 12px;
      background: var(--field-bg);
      border: 1px solid var(--accent);
      color: var(--accent);
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
    }
    section { margin-bottom: 32px; }
    h2 {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: var(--accent);
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    h2::after { content: ""; height: 1px; flex-grow: 1; background: var(--border); }
    .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }
    .field {
      background: var(--surface);
      border: 1px solid var(--border);
      padding: 12px 16px;
      display: flex;
      flex-direction: column;
    }
    .field.active {
      border-color: var(--accent);
      box-shadow: 0 0 10px rgba(0, 255, 149, 0.1);
    }
    .label {
      font-size: 10px;
      color: var(--text-secondary);
      text-transform: uppercase;
      margin-bottom: 4px;
      font-weight: 600;
    }
    .value {
      font-family: "SF Mono", "Fira Code", monospace;
      font-size: 14px;
      min-height: 20px;
      color: var(--text-main);
    }
    footer {
      margin-top: 60px;
      padding-top: 20px;
      border-top: 1px solid var(--border);
      text-align: center;
    }
    .footer-brand { font-size: 10px; font-weight: 700; letter-spacing: 3px; color: var(--text-secondary); text-transform: uppercase; }
    .footer-tag { display: inline-block; margin-top: 8px; padding: 4px 12px; background: var(--accent); color: #000; font-size: 9px; font-weight: 900; text-transform: uppercase; }
    @media (max-width: 600px) {
      .container { padding: 24px 16px; }
      .grid { grid-template-columns: 1fr; }
      header { flex-direction: column; gap: 16px; }
    }'''

def render_field(field: dict) -> str:
    label = field.get("label", "")
    value = field.get("value", "—")
    classes = "field"
    if field.get("active"):
        classes += " active"
    style = ' style="grid-column: span 2;"' if field.get("full_width") else ""
    return f'''<div class="{classes}"{style}>
      <div class="label">{label}</div>
      <div class="value">{value}</div>
    </div>'''

def render_section(section: dict) -> str:
    title = section.get("title", "")
    fields_html = "\n        ".join(render_field(f) for f in section.get("fields", []))
    return f'''    <section>
      <h2>{title}</h2>
      <div class="grid">
        {fields_html}
      </div>
    </section>'''

def build_html(data: dict) -> str:
    title = data.get("title", "Технологическая карта")
    order_id = data.get("order_id", "—")
    date = data.get("date", "—")
    status = data.get("status", "Шаблон")

    sections_html = "\n".join(render_section(s) for s in data.get("sections", []))

    return f"""<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <title>{title} — Заказ #{order_id}</title>
  <style>
{CSS}
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div>
        <h1>{title}</h1>
        <div class="meta">
          <span>Бланк № <b>{order_id}</b></span>
          <span>Дата: <b>{date}</b></span>
        </div>
      </div>
      <div class="status-badge">Статус: {status}</div>
    </header>

{sections_html}

    <footer>
      <div class="footer-brand">90 PRODUCTION SYSTEM</div>
      <div class="footer-tag">2026</div>
    </footer>
  </div>
</body>
</html>
"""

def main() -> int:
    ap = argparse.ArgumentParser(description="Генератор технологических карт")
    ap.add_argument("--json", default="", help="Путь к JSON файлу или '-' для stdin")
    ap.add_argument("--out", default="", help="Путь вывода HTML")
    ap.add_argument("--empty", action="store_true", help="Сгенерировать пустой шаблон")
    args = ap.parse_args()

    if args.empty or not args.json:
        data = DEFAULT_EMPTY_DATA.copy()
    else:
        if args.json == "-":
            raw = sys.stdin.read()
        else:
            raw = Path(args.json).read_text(encoding="utf-8")
        data = json.loads(raw)

    # Если передали частичные данные — дополняем пустым шаблоном
    if args.json and not args.empty:
        merged = DEFAULT_EMPTY_DATA.copy()
        merged.update({k: v for k, v in data.items() if k in ["title", "order_id", "date", "status"]})
        if "sections" in data and data["sections"]:
            merged["sections"] = data["sections"]
        data = merged

    html = build_html(data)

    if args.out:
        out_path = Path(args.out)
    else:
        ts = datetime.now().strftime("%Y%m%d-%H%M")
        slug = secrets.token_hex(4)
        out_path = Path("workbook") / f"tech-map-{slug}-{ts}.html"

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(html, encoding="utf-8")
    print(out_path.resolve())
    return 0

if __name__ == "__main__":
    import sys
    raise SystemExit(main())
