FROM nginx:stable-alpine

COPY index.html styles.css app.js lessons.js notes.js bible.js /usr/share/nginx/html/

COPY audio/ /usr/share/nginx/html/audio/

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1
