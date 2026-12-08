#!/usr/bin/env python3
"""
Render a generic noindex workbook page for dislav.uz/workbook/.

Hermes should NOT hand-write full HTML. Fill only content fields and run this script.

Usage:
  python3 render_workbook_page.py \
    --page-title "My note" \
    --slug optional-slug \
    --section "Section A" --text "Paragraph..." \
    --section "Section B" --text "More..."

  # or JSON stdin:
  echo '{"page_title":"...", "sections":[{"title":"...", "text":"..."}]}' | python3 render_workbook_page.py --json -

Output: writes HTML next to --out-dir (default ./out) and prints absolute path.
"""

from __future__ import annotations

import argparse
import html
import json
import re
import secrets
import sys
from datetime import datetime, timezone
from pathlib import Path


TEMPLATE = """<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>{page_title}</title>
<style>
  :root {{
    --bg: #f4f1ea;
    --ink: #1a1a1a;
    --muted: #5c5c5c;
    --card: #fffdf8;
    --line: #cfc8bb;
  }}
  * {{ box-sizing: border-box; }}
  body {{
    margin: 0;
    font-family: "Segoe UI", system-ui, sans-serif;
    background: var(--bg);
    color: var(--ink);
    line-height: 1.55;
  }}
  .wrap {{ max-width: 820px; margin: 0 auto; padding: 36px 18px 64px; }}
  header {{
    border-bottom: 3px solid var(--ink);
    padding-bottom: 14px;
    margin-bottom: 28px;
  }}
  .kicker {{
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
    margin: 0 0 8px;
  }}
  h1 {{ font-size: 1.55rem; margin: 0 0 6px; }}
  h2 {{
    font-size: 1.05rem;
    margin: 28px 0 10px;
    padding-bottom: 6px;
    border-bottom: 2px solid var(--line);
  }}
  .section {{
    background: var(--card);
    border: 2px solid var(--ink);
    padding: 14px 16px;
    margin: 14px 0;
  }}
  .section .body {{
    font-size: 15px;
    white-space: pre-wrap;
    word-break: break-word;
  }}
  footer {{
    margin-top: 36px;
    padding-top: 12px;
    border-top: 2px solid var(--line);
    color: var(--muted);
    font-size: 12px;
  }}
  a {{ color: #1e3a5f; }}
  pre {{ background: #f0e9df; padding: 8px; overflow-x: auto; }}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <p class="kicker">workbook · noindex</p>
    <h1>{page_title}</h1>
  </header>
  {sections_html}
  <footer>
    Рабочая тетрадь / workbook · internal<br>
    Generated {generated_at}
  </footer>
</div>
</body>
</html>
"""

def slugify(text: str) -> str:
    s = text.lower().strip()
    s = re.sub(r'[^a-z0-9а-яё]+', "-", s, flags=re.I)
    s = re.sub(r"-+", "-", s).strip("-")
    s = re.sub(r'[^a-z0-9-]+', "", s)
    return s or secrets.token_hex(4)

def render_sections(sections: list[dict]) -> str:
    parts = []
    for sec in sections:
        title = html.escape(str(sec.get("title") or "").strip() or "Untitled")
        text = html.escape(str(sec.get("text") or "").strip())
        parts.append(
            f'<section class="section">\n'
            f'  <h2>{title}</h2>\n'
            f'  <div class="body">{text}</div>\n'
            f'</section>\n'
        )
    return "\n".join(parts) if parts else '<p class="body">(empty)</p>'

def build_html(page_title: str, sections: list[dict]) -> str:
    return TEMPLATE.format(
        page_title=html.escape(page_title),
        sections_html=render_sections(sections),
        generated_at=datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
    )

def main() -> int:
    ap = argparse.ArgumentParser(description="Render dislav.uz workbook page")
    ap.add_argument("--page-title", default="")
    ap.add_argument("--slug", default="")
    ap.add_argument("--section", action="append", default=[], help="Section title (repeatable)")
    ap.add_argument("--text", action="append", default=[], help="Section body (pair with --section)")
    ap.add_argument("--json", default="", help="Path to JSON or '-' for stdin")
    ap.add_argument(
        "--out-dir",
        default=str(Path.home() / "workbook-out"),
        help="Directory for generated HTML",
    )
    args = ap.parse_args()

    page_title = args.page_title
    sections: list[dict] = []
    slug = args.slug

    if args.json:
        raw = sys.stdin.read() if args.json == "-" else Path(args.json).read_text(encoding="utf-8")
        data = json.loads(raw)
        page_title = data.get("page_title") or data.get("title") or page_title
        slug = data.get("slug") or slug
        for item in data.get("sections") or []:
            sections.append({
                "title": item.get("title") or item.get("name") or "",
                "text": item.get("text") or item.get("body") or ""
            })
    else:
        if len(args.section) != len(args.text):
            print("error: each --section needs a matching --text", file=sys.stderr)
            return 2
        for t, b in zip(args.section, args.text):
            sections.append({"title": t, "text": b})

    if not page_title:
        print("error: page title required (--page-title or JSON)", file=sys.stderr)
        return 2
    if not sections:
        print("error: at least one section (title+text) required", file=sys.stderr)
        return 2

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    base = slug or (secrets.token_hex(4) + "-" + slugify(page_title)[:50])
    out_path = out_dir / f"{base}.html"
    out_path.write_text(build_html(page_title, sections), encoding="utf-8")
    print(out_path.resolve())
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
