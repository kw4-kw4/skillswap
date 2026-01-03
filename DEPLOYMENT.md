# Деплой приложения SkillSwap

## Как разместить приложение на домене .com

### Шаг 1: Регистрация доменного имени

1. Выберите регистратора доменных имен (например, Namecheap, GoDaddy, Reg.ru)
2. Найдите доступное доменное имя с зоной .com
3. Зарегистрируйте домен (оплата обычно от $10-15 в год)

### Шаг 2: Выбор хостинг-провайдера

Выберите подходящий хостинг для размещения приложения. Рекомендуемые варианты:
- VPS (виртуальный выделенный сервер)
- Облачные платформы (AWS, Google Cloud, Microsoft Azure)
- Специализированные платформы (Heroku, DigitalOcean, Vercel для фронтенда)

### Шаг 3: Подготовка сервера

1. Создайте VPS или облачный инстанс
2. Установите необходимые зависимости:
   - Node.js (версия 14 или выше)
   - PostgreSQL (версия 12 или выше)
   - Nginx (для проксирования запросов и SSL)

### Шаг 4: Настройка базы данных

1. Создайте базу данных для приложения:
   ```sql
   CREATE DATABASE skillswap;
   CREATE USER skillswap_user WITH ENCRYPTED PASSWORD 'ваш_пароль';
   GRANT ALL PRIVILEGES ON DATABASE skillswap TO skillswap_user;
   ```

### Шаг 5: Деплой бэкенда

1. Загрузите код бэкенда на сервер
2. Установите зависимости:
   ```bash
   npm install
   ```
3. Настройте переменные окружения в файле `.env`:
   ```
   NODE_ENV=production
   PORT=5000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=skillswap
   DB_USER=skillswap_user
   DB_PASSWORD=ваш_пароль
   JWT_SECRET=ваш_секретный_ключ
   CLIENT_URL=https://ваш_домен.com
   ```

### Шаг 6: Деплой фронтенда

1. Соберите React-приложение:
   ```bash
   cd client
   npm run build
   ```
2. Загрузите собранное приложение на сервер

### Шаг 7: Настройка Nginx

Создайте конфигурационный файл для Nginx (`/etc/nginx/sites-available/skillswap`):

```nginx
server {
    listen 80;
    server_name ваш_домен.com www.ваш_домен.com;

    location / {
        root /путь/к/client/build;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Активируйте конфигурацию:
```bash
sudo ln -s /etc/nginx/sites-available/skillswap /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Шаг 8: Настройка SSL-сертификата

Используйте Let's Encrypt для получения бесплатного SSL-сертификата:

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d ваш_домен.com -d www.ваш_домен.com
```

### Шаг 9: Настройка процесс-менеджера

Установите PM2 для управления процессами Node.js:

```bash
npm install -g pm2
```

Запустите приложение через PM2:
```bash
pm2 start server/index.js --name skillswap-backend
pm2 startup
pm2 save
```

### Шаг 10: Настройка DNS

В панели управления вашего доменного регистратора:
1. Добавьте A-запись, указывающую на IP-адрес вашего сервера
2. Добавьте CNAME-запись для www, указывающую на ваш основной домен

### Шаг 11: Тестирование

После завершения всех настроек:
1. Откройте браузер и перейдите по адресу https://ваш_домен.com
2. Проверьте работу всех функций приложения
3. Убедитесь, что API корректно отвечает на запросы

## Альтернативные варианты деплоя

### Использование облачных платформ

1. **Heroku**:
   - Прост в использовании
   - Поддерживает Node.js и PostgreSQL
   - Бесплатный тариф с ограничениями

2. **Vercel**:
   - Отлично подходит для фронтенда
   - Простой деплой React-приложений
   - Может интегрироваться с бэкендом на другом хостинге

3. **Render**:
   - Поддерживает веб-сервисы, базы данных и статические сайты
   - Простая настройка через GitHub
   - Бесплатный тариф для небольших проектов

### Использование Docker (для продвинутых пользователей)

Если вы знакомы с Docker, можно создать контейнеры для приложения:

1. Создайте Dockerfile для бэкенда
2. Создайте Dockerfile для фронтенда
3. Создайте docker-compose.yml для оркестрации
4. Разверните контейнеры на сервере

## Рекомендации по безопасности

1. Всегда используйте HTTPS
2. Храните секретные ключи в переменных окружения
3. Регулярно обновляйте зависимости
4. Используйте strong password policy
5. Настройте rate limiting для API
6. Регулярно создавайте резервные копии базы данных

## Мониторинг и логирование

1. Используйте PM2 для мониторинга процессов
2. Настройте логирование через Winston или аналогичные библиотеки
3. Рассмотрите использование сервисов мониторинга (New Relic, Datadog)
4. Настройте уведомления об ошибках (Sentry, Rollbar)

После выполнения всех этих шагов ваше приложение SkillSwap будет доступно по адресу https://ваш_домен.com