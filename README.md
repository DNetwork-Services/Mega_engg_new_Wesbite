<div align="center">

# ⚗️ MEGA Engineering Website
**Process plants and equipment, engineered and built in-house**

React 19 · Vite 7 · PHP contact form · Pre-rendered pages
</div>

## ✨ Features
Chemistry animations, clickable process flow, animated capacity tanks, six-language menu (partial translation), Insights articles, contact form and website chatbot.

## 🐳 Quick start with Docker
**First time only**, copy the content from the current site (needs Node.js 22; skip if `public/` and `src/pages.json` are already committed):
```bash
npm install && npm run images && npm run content
```
Then:
```bash
cp deploy/mega-mail-config.example.php mega-mail-config.php   # fill in; never commit
docker compose up -d --build web
```
Open http://localhost:8080

| Task | Command |
|---|---|
| Update after changes | `docker compose up -d --build web` |
| Logs | `docker compose logs -f web` |
| Stop everything | `docker compose --profile agent --profile https down` |

For live editing without Docker, use `npm run dev`. **Commit `public/` and `src/pages.json`.**

## 🛠️ How to update
| Change | Where |
|---|---|
| Home page, menu, footer columns | `src/main.jsx` |
| Company facts, business lines, clients | `src/content.js` |
| About | `src/About.jsx` |
| Projects | `src/ProjectsPage.jsx` |
| Footer contacts, countries, languages | `src/Global.jsx`, `src/i18n.js` |
| Chatbot answers | `src/Chat.jsx` |
| Product pages | `src/pages.json` |
| Colours and layout | `src/style.css` |
| Old articles | `public/articles/` and `src/posts.js` |
| New articles | WordPress, with `VITE_WP_API` in `.env` |

After a change: preview, commit, then build and deploy. New WordPress posts appear without a rebuild but are not pre-rendered.

## 📦 Deploy
### AWS Lightsail (Ubuntu, Docker)
1. Create an instance (2 GB RAM or more), attach a static IP, open ports 80 and 443, and limit SSH to your IP.
2. Point `staging.mega.tc` to that IP.
3. Run:
```bash
sudo apt update && sudo apt install -y docker.io docker-compose-v2 git
git clone YOUR-REPO-URL mega-web && cd mega-web
nano mega-mail-config.php
DOMAIN=staging.mega.tc sudo -E docker compose --profile https up -d --build
```
### GoDaddy cPanel (no Docker)
Take the built files from the container, then upload them and merge `deploy/htaccess.txt`:
```bash
docker compose build web && docker compose create web && docker compose cp web:/var/www/html ./dist
```

## ✅ Launch checklist
- [ ] Content, figures and translations approved
- [ ] Forms and chatbot tested
- [ ] `noindex` removed from `index.html`, then rebuilt
- [ ] Sitemap submitted in Google Search Console

## 🤖 Automation
See [docs/HERMES.md](docs/HERMES.md). Start it with `docker compose --profile agent up -d hermes`.

## ⚙️ GitHub Actions
Workflows are in `.github/workflows/` (hidden folder: press `Cmd+Shift+.` in Finder).

| Workflow | Purpose | Runs | Needs |
|---|---|---|---|
| `test.yml` | Builds with Docker and checks pages | Push to `main`, pull requests, manual | Nothing |
| `lead-watch.yml` | Project news and site check to Telegram | Manual | Telegram secrets; OpenRouter optional |
| `pages.yml` | Preview on GitHub Pages | Push to `main` | Pages source set to GitHub Actions |
| `hermes-test.yml` | Optional Hermes trial | Manual | OpenRouter, Tavily, Telegram, `HERMES_MODEL` |

## 🔐 Secrets and variables
Never put real keys in code, `.env` files in Git, or chat.

### 1. Free OpenRouter key and model
1. Sign in at https://openrouter.ai, open **Keys**, create a key and copy it.
2. Use the model ID `openrouter/free`. It picks an available free model, so no purchase is needed.
3. For one fixed model instead, open https://openrouter.ai/models?pricing=free and copy an ID ending in `:free`.

Without a credit purchase, free models allow about 50 requests a day. A lead watch run uses one. Limits and models can change.

### 2. Telegram
1. Message **@BotFather**, send `/newbot` and copy the token.
2. Open your new bot and press **Start**.
3. Message **@userinfobot** and copy your numeric ID.

### 3. Add them to GitHub
Repository > **Settings > Secrets and variables > Actions**

**Secrets** tab > New repository secret:

| Name | Value |
|---|---|
| `OPENROUTER_API_KEY` | OpenRouter key |
| `TELEGRAM_BOT_TOKEN` | BotFather token |
| `TELEGRAM_CHAT_ID` | Your numeric ID |

**Variables** tab > New repository variable:

| Name | Value |
|---|---|
| `LLM_MODEL` | `openrouter/free` |

### 4. Run
**Actions > Lead watch > Run workflow.** Check Telegram. If the list is unfiltered, open the run log and look for `model failed`.
