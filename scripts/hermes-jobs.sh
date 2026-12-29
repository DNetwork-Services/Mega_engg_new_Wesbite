#!/usr/bin/env bash
# Creates the website jobs in Hermes. Run ONCE (running again makes duplicates). Times are UTC.
set -euo pipefail
job() { docker compose --profile agent exec -T hermes hermes cron create "$1" "$3" --name "$2" --deliver telegram; }

job "30 4 * * *" "mega-site-check" "Open https://www.mega.tc/, /projects/, /our-blogs-2/ and /contact-mega-engineering-epc-company/. Check each loads with content, and check the SSL certificate expiry date. If everything is fine and expiry is more than 30 days away, reply only [SILENT]. Otherwise list the problems. Change nothing."

job "30 3 * * 1" "mega-project-leads" "Search public news and tender sites for new distillery, ethanol, CBG and ZLD projects announced in the last 7 days, mainly in India, South East Asia and Africa. For each give company, location, capacity, stage, source link and date. Skip anything without a source. Do not contact anyone."

job "30 3 * * 3" "mega-blog-ideas" "Suggest 3 blog topics for MEGA Engineering (ethanol, CBG, ZLD, CO2 recovery plants in India) based on news from the last 14 days, each with source links and a short outline. Do not publish anything."

docker compose --profile agent exec -T hermes hermes cron list
