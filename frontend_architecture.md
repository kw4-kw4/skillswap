# Архитектура фронтенда (React)

## Общая архитектура

Фронтенд приложения будет построен на архитектуре Feature-Sliced Design, которая обеспечивает масштабируемость и поддерживаемость кода.

## Структура компонентов

```
client/src/
├── pages/
│   ├── Home/
│   ├── Profile/
│   ├── Skills/
│   └── Exchanges/
├── components/
│   ├── ui/                 # Атомарные UI компоненты
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Modal/
│   │   └── Card/
│   └── shared/            # Переиспользуемые компоненты
│       ├── Header/
│       ├── Footer/
│       └── Navigation/
├── features/              # Бизнес-логика
│   ├── Auth/
│   ├── SkillManagement/
│   └── ExchangeProcess/
└── widgets/              # Самодостаточные блоки
    ├── UserProfile/
    ├── SkillList/
    └── ExchangeBoard/
```

## Поток данных

```mermaid
graph TD
    A[UI Component] --> B[Custom Hook]
    B --> C[Service/API Call]
    C --> D[Redux Action]
    D --> E[Redux Reducer]
    E --> F[Updated State]
    F --> G[Selector]
    G --> A
```

## Компоненты архитектуры

### Pages
Страницы приложения, которые содержат в себе виджеты и управляют навигацией.

### Components
Переиспользуемые UI компоненты, разделенные на:
- `ui/` - атомарные компоненты (кнопки, инпуты)
- `shared/` - составные компоненты (хедер, футер)

### Features
Бизнес-логика приложения, организованная по функциональным возможностям:
- `Auth` - аутентификация и авторизация
- `SkillManagement` - управление навыками
- `ExchangeProcess` - процесс обмена навыками

### Widgets
Самодостаточные блоки интерфейса, которые могут включать в себя компоненты и использовать фичи.

## Взаимодействие с API

```mermaid
graph LR
    A[Component] --> B[Service]
    B --> C[API Endpoint]
    C --> D[Backend]
```

### Service Layer
Каждая фича имеет свой сервис для взаимодействия с API:
- `authService.js` - для аутентификации
- `skillService.js` - для работы с навыками
- `exchangeService.js` - для управления обменами

## Маршрутизация

Используется `react-router-dom` для управления маршрутами:

```
client/src/routes/
├── AppRoutes.js      # Основные маршруты
├── PrivateRoute.js   # Защищенные маршруты
└── index.js          # Экспорт маршрутов
```

## Стилизация

Для стилизации компонентов будет использоваться CSS Modules или Styled Components для изоляции стилей.

## Тестирование

Каждая фича и компонент будет иметь соответствующие тесты:
- Unit тесты с Jest
- Интеграционные тесты с React Testing Library