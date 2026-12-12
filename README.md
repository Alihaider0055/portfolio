# Ali Haider | Developer Portfolio

One-page portfolio built with Flask, HTML, CSS and vanilla JavaScript.
Fonts and logos are self-hosted, so the page loads fast and works without any third-party CDN.

## Run locally

```bash
python -m venv .venv
.venv\Scripts\activate          # Windows  (macOS/Linux: source .venv/bin/activate)
pip install -r requirements.txt
python app.py                   # http://127.0.0.1:5000
```

## Deploy on Render (free)

1. Push this folder to a GitHub repository.
2. Render → New → Blueprint → choose the repository (it reads `render.yaml`),
   or New → Web Service with build `pip install -r requirements.txt`
   and start `gunicorn app:app --workers 2 --bind 0.0.0.0:$PORT`.
3. Health check path: `/health`.

## What is where

| Path | What it holds |
| --- | --- |
| `templates/index.html` | All page content (projects, stack, contact) |
| `static/css/style.css` | Design: navy theme, layout, animations |
| `static/js/main.js` | Mobile menu, screenshot tabs, contact form |
| `static/images/ali-haider.webp/.png` | Portrait with transparent background |
| `static/images/projects/` | Real SmartBiz screenshots (demo shop data) |
| `static/images/og-card.png` | Preview image shown when the link is shared on WhatsApp/LinkedIn |
| `static/icons/` | Technology and social logos |
| `static/fonts/` | Space Grotesk and Inter |

## Editing content

- Contact details (WhatsApp, email, LinkedIn, GitHub, Fiverr) are in the Contact section of `templates/index.html`.
- The Aviation Monitoring System panel is an illustration with sample flights. Replace it with a real screenshot
  in `static/images/projects/` if you have one, and adjust the "How it works" steps and topic chips to match your build.
- "What I'm building next" lists planned projects. Move a card into "Selected work" once it ships.

## Security

`app.py` sends security headers (Content-Security-Policy, X-Frame-Options, nosniff, Referrer-Policy, HSTS on HTTPS)
and serves `robots.txt` and `sitemap.xml`. The contact form stores nothing: it opens WhatsApp or the visitor's email app.
