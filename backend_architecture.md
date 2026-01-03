# Архитектура бэкенда (Node.js)

## Общая архитектура

Бэкенд приложения будет построен на архитектуре MVC (Model-View-Controller) с элементами Clean Architecture для обеспечения разделения ответственности и масштабируемости.

## Структура проекта

```
server/
├── controllers/          # Контроллеры для обработки запросов
│   ├── authController.js
│   ├── userController.js
│   ├── skillController.js
│   └── exchangeController.js
├── models/                # Модели данных (Mongoose)
│   ├── User.js
│   ├── Skill.js
│   └── Exchange.js
├── routes/               # Маршруты API
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── skillRoutes.js
│   └── exchangeRoutes.js
├── middleware/           # Промежуточное ПО
│   ├── authMiddleware.js
│   ├── validationMiddleware.js
│   └── errorMiddleware.js
├── services/            # Бизнес-логика
│   ├── authService.js
│   ├── userService.js
│   ├── skillService.js
│   └── exchangeService.js
├── config/              # Конфигурационные файлы
│   ├── database.js
│   └── passport.js
├── utils/               # Вспомогательные функции
│   ├── jwtUtils.js
│   └── validationUtils.js
└── app.js              # Точка входа сервера
```

## Поток данных

```mermaid
graph TD
    A[Client Request] --> B[Route]
    B --> C[Middleware]
    C --> D[Controller]
    D --> E[Service]
    E --> F[Model]
    F --> G[Database]
    G --> F
    F --> E
    E --> D
    D --> H[Response]
    H --> A
```

## Компоненты архитектуры

### Models
Модели данных, представляющие структуру коллекций в MongoDB:
- `User` - модель пользователя
- `Skill` - модель навыка
- `Exchange` - модель обмена

### Controllers
Контроллеры обрабатывают HTTP запросы и возвращают ответы:
- `authController` - регистрация, вход, аутентификация
- `userController` - операции с пользователями
- `skillController` - операции с навыками
- `exchangeController` - операции с обменами

### Services
Слой бизнес-логики, содержащий основную логику приложения:
- `authService` - логика аутентификации
- `userService` - логика работы с пользователями
- `skillService` - логика работы с навыками
- `exchangeService` - логика обмена навыками

### Routes
Определение API маршрутов и их связь с контроллерами:
- `authRoutes` - маршруты аутентификации
- `userRoutes` - маршруты пользователей
- `skillRoutes` - маршруты навыков
- `exchangeRoutes` - маршруты обменов

### Middleware
Промежуточное ПО для обработки запросов:
- `authMiddleware` - проверка аутентификации
- `validationMiddleware` - валидация данных
- `errorMiddleware` - обработка ошибок

## Схема базы данных

```mermaid
erDiagram
    USER ||--o{ SKILL : has
    USER ||--o{ EXCHANGE : initiates
    USER ||--o{ EXCHANGE : participates
    SKILL ||--o{ EXCHANGE : involves
    USER {
        string id
        string name
        string email
        string password
        date createdAt
    }
    SKILL {
        string id
        string name
        string description
        string userId
        date createdAt
    }
    EXCHANGE {
        string id
        string initiatorId
        string participantId
        string skillOfferedId
        string skillRequestedId
        string status
        date createdAt
        date updatedAt
    }
```

## API Endpoints

### Auth
- `POST /api/auth/register` - регистрация пользователя
- `POST /api/auth/login` - вход пользователя
- `GET /api/auth/logout` - выход пользователя

### Users
- `GET /api/users/profile` - получение профиля пользователя
- `PUT /api/users/profile` - обновление профиля пользователя

### Skills
- `GET /api/skills` - получение списка навыков
- `POST /api/skills` - создание навыка
- `PUT /api/skills/:id` - обновление навыка
- `DELETE /api/skills/:id` - удаление навыка

### Exchanges
- `GET /api/exchanges` - получение списка обменов
- `POST /api/exchanges` - создание обмена
- `PUT /api/exchanges/:id` - обновление статуса обмена
- `DELETE /api/exchanges/:id` - удаление обмена

## Безопасность

- Использование JWT для аутентификации
- Хеширование паролей с помощью bcrypt
- Валидация и санитизация входных данных
- Защита от CSRF и XSS атак

## Обработка ошибок

Централизованная обработка ошибок через middleware с логированием и возвратом соответствующих HTTP статусов.

## Логирование

Логирование всех запросов и ошибок для отладки и мониторинга.