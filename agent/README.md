# Lead watch
`python3 agent/leads.py` prints a digest. With no keys it lists headlines unfiltered.

Secrets: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `OPENROUTER_API_KEY` (optional). Variable: `LLM_MODEL`.

Server (after approval), in `crontab -e`, with the variables exported from a private file (times in server time, UTC):

    30 3 * * 1 cd /home/ubuntu/mega-web && set -a && . /home/ubuntu/leads.env && python3 agent/leads.py
