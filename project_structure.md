# Файловая структура проекта SkillSwap

## Основные папки

```
skillswap/
├── client/                 # Фронтенд приложение (React)
│   ├── public/              # Статические файлы
│   ├── src/                 # Исходный код фронтенда
│   │   ├── components/       # Переиспользуемые компоненты
│   │   ├── pages/           # Страницы приложения
│   │   ├── hooks/           # Пользовательские хуки
│   │   ├── services/        # Сервисы для работы с API
│   │   ├── utils/           # Вспомогательные функции
│   │   ├── assets/          # Статические ресурсы (изображения, стили)
│   │   ├── store/           # Управление состоянием (Redux)
│   │   ├── routes/          # Конфигурация маршрутов
│   │   └── App.js           # Корневой компонент приложения
│   └── package.json         # Зависимости фронтенда
├── server/                  # Бэкенд приложение (Node.js)
│   ├── controllers/         # Контроллеры для обработки запросов
│   ├── models/              # Модели данных (Mongoose)
│   ├── routes/             # Маршруты API
│   ├── middleware/         # Промежуточное ПО
│   ├── config/             # Конфигурационные файлы
│   ├── services/           # Бизнес-логика
│   ├── utils/              # Вспомогательные функции
│   └── app.js              # Точка входа сервера
├── shared/                  # Общие ресурсы между клиентом и сервером
│   └── types/              # Общие типы данных (TypeScript)
├── tests/                  # Тесты
│   ├── client/             # Тесты фронтенда
│   └── server/             # Тесты бэкенда
├── docs/                   # Документация
├── .env                    # Переменные окружения
├── .gitignore             # Игнорируемые файлы Git
└── README.md              # Описание проекта
```

## Компоненты в папках

### client/src/components/
- UI компоненты (кнопки, формы, модальные окна)
- Переиспользуемые компоненты (навигация, футер, хедер)

### client/src/pages/
- Страницы приложения (главная, профиль, обмены и т.д.)

### client/src/store/
- Redux store, reducers, actions

### server/controllers/
- Логика обработки запросов

### server/models/
- Схемы данных MongoDB

### server/routes/
- API маршруты

## Состояние приложения

Для управления состоянием будет использоваться Redux Toolkit с подходом Feature-Sliced Design:

```
client/src/store/
├── index.js              # Корневой store
├── rootReducer.js        # Комбинирование редьюсеров
└── features/             # Фичи приложения
    ├── user/             # Состояние пользователя
    │   ├── userSlice.js   # Редьюсер и действия
    │   └── selectors.js # Селекторы для получения данных
    ├── skills/           # Состояние навыков
    │   ├── skillsSlice.js
    │   └── selectors.js
    └── exchanges/         # Состояние обменов
        ├── exchangesSlice.js
        └── selectors.js
```

## Стартовые файлы

### client/src/App.js
```javascript
import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import Routes from './routes';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes />
      </Router>
    </Provider>
  );
}

export default App;
```

### server/app.js
```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/users'));
app.use('/api/skills', require('./routes/skills'));
app.use('/api/exchanges', require('./routes/exchanges'));

// Database connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

### client/src/store/index.js
```javascript
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer';

const store = configureStore({
  reducer: rootReducer,
});

export default store;