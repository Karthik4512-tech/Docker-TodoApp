FROM nginx:alpine

COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

RUN sed -i -E 's/listen[[:space:]]+80;/listen 3000;/g; s/listen[[:space:]]+\[::\]:80;/listen [::]:3000;/g' /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
