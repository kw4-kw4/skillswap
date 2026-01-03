# Система управления состоянием

## Выбор технологии

Для управления состоянием приложения будет использоваться Redux Toolkit - современный и эффективный инструмент для работы с глобальным состоянием в React приложениях.

## Архитектура состояния

```
client/src/store/
├── index.js              # Корневой store
├── rootReducer.js         # Комбинирование редьюсеров
└── features/              # Фичи приложения
    ├── auth/             # Состояние аутентификации
    │   ├── authSlice.js   # Редьюсер и действия
    │   └── selectors.js  # Селекторы для получения данных
    ├── user/             # Состояние пользователя
    │   ├── userSlice.js
    │   └── selectors.js
    ├── skills/          # Состояние навыков
    │   ├── skillsSlice.js
    │   └── selectors.js
    └── exchanges/         # Состояние обменов
        ├── exchangesSlice.js
        └── selectors.js
```

## Структура слайса

Каждый слайс будет включать в себя:

1. **initialState** - начальное состояние
2. **reducers** - синхронные действия
3. **extraReducers** - асинхронные действия (thunks)
4. **selectors** - функции для получения данных из состояния

Пример структуры слайса:

```javascript
// features/auth/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Асинхронные действия
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authService.login(credentials);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Начальное состояние
const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

// Слайс
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Экспорт действий
export const { logout, clearError } = authSlice.actions;

// Экспорт редьюсера
export default authSlice.reducer;
```

## Поток данных

```mermaid
graph TD
    A[Component] --> B[Action Creator]
    B --> C[Redux Store]
    C --> D[Reducer]
    D --> E[New State]
    E --> F[Component Re-render]
```

## Селекторы

Для получения данных из состояния будут использоваться мемоизированные селекторы:

```javascript
// features/auth/selectors.js
import { createSelector } from '@reduxjs/toolkit';

// Базовые селекторы
const selectAuth = (state) => state.auth;

// Мемоизированные селекторы
export const selectCurrentUser = createSelector(
  [selectAuth],
  (auth) => auth.user
);

export const selectIsAuthenticated = createSelector(
  [selectAuth],
  (auth) => auth.isAuthenticated
);

export const selectAuthLoading = createSelector(
  [selectAuth],
  (auth) => auth.loading
);

export const selectAuthError = createSelector(
  [selectAuth],
  (auth) => auth.error
);
```

## Интеграция с компонентами

Для подключения состояния к компонентам будут использоваться хуки:

```javascript
// hooks/useAuth.js
import { useSelector, useDispatch } from 'react-redux';
import { loginUser, logout } from '../store/features/auth/authSlice';
import {
  selectCurrentUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
} from '../store/features/auth/selectors';

export const useAuth = () => {
  const dispatch = useDispatch();
  
  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);
  
  const login = (credentials) => dispatch(loginUser(credentials));
  const logoutUser = () => dispatch(logout());
  
  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    logout: logoutUser,
  };
};
```

## Асинхронные операции

Для работы с асинхронными операциями будут использоваться createAsyncThunk:

```javascript
// features/skills/skillsThunks.js
import { createAsyncThunk } from '@reduxjs/toolkit';
import skillService from '../../services/skillService';

export const fetchSkills = createAsyncThunk(
  'skills/fetchSkills',
  async (_, { rejectWithValue }) => {
    try {
      const response = await skillService.getAll();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const createSkill = createAsyncThunk(
  'skills/createSkill',
  async (skillData, { rejectWithValue }) => {
    try {
      const response = await skillService.create(skillData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);
```

## Обработка ошибок

Централизованная обработка ошибок через состояние каждого слайса с возможностью очистки ошибок.

## Масштабируемость

Архитектура позволяет легко добавлять новые фичи в виде отдельных слайсов без изменения существующей структуры.