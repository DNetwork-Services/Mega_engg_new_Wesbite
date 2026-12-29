# Build and pre-render
FROM node:22-bookworm-slim AS build
RUN apt-get update && apt-get install -y --no-install-recommends chromium ca-certificates fonts-dejavu-core && rm -rf /var/lib/apt/lists/*
ENV PUPPETEER_SKIP_DOWNLOAD=1 PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium CI=1
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ARG VITE_WP_API=
ENV VITE_WP_API=$VITE_WP_API
# Download images, page text and articles from the current site (files already present are skipped)
RUN node get-images.js && node get-content.js && node get-articles.js
RUN test -n "$(ls public/assets/photos 2>/dev/null)" || (echo "No images downloaded: check the FAILED lines" && exit 1)
RUN npx vite build && node prerender.js

# Serve with Apache + PHP (for the contact form)
FROM php:8.3-apache
RUN a2enmod rewrite headers && sed -i 's/AllowOverride None/AllowOverride All/' /etc/apache2/apache2.conf
COPY --from=build /app/dist/ /var/www/html/
COPY deploy/htaccess.txt /var/www/html/.htaccess
COPY deploy/security.conf /etc/apache2/conf-enabled/mega-security.conf
