# Этап 1: Сборка React
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Этап 2: Запуск через Nginx
FROM nginx:alpine
# Копируем нашу конфигурацию
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Копируем собранную статику из первого этапа
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
