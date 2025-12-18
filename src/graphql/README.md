# GraphQL структура

Эта папка содержит все GraphQL запросы и мутации, организованные по типу операции (query/mutation) и доменам.

## Структура

```
graphql/
├── query/          # Query операции (чтение данных)
│   ├── auth/       # Авторизация и профиль
│   ├── gig/        # Операции с гигами
│   ├── favorites/  # Избранное
│   └── hidden/     # Скрытые гиги
├── mutation/       # Mutation операции (изменение данных)
│   ├── auth/       # Авторизация
│   ├── gig/        # Операции с гигами
│   ├── favorites/  # Избранное
│   └── hidden/     # Скрытые гиги
└── generated/      # Автогенерированные TypeScript типы и хуки
```

## Query операции

### `query/auth/` - Авторизация и профиль
- `FindMyProfile.graphql` - Получение профиля текущего пользователя

### `query/gig/` - Гиги
- `FindAllGigs.graphql` - Получение всех гигов
- `FindGigById.graphql` - Получение гига по ID
- `FindMyGigs.graphql` - Получение моих гигов

### `query/favorites/` - Избранное
- `FindFavoriteGigs.graphql` - Получение избранных гигов

### `query/hidden/` - Скрытые гиги
- `FindHiddenGigs.graphql` - Получение скрытых гигов

## Mutation операции

### `mutation/auth/` - Авторизация
- `Login.graphql` - Вход в систему
- `Register.graphql` - Регистрация
- `Logout.graphql` - Выход из системы
- `RefreshToken.graphql` - Обновление токенов

### `mutation/gig/` - Гиги
- `CreateGig.graphql` - Создание гига
- `UpdateGig.graphql` - Обновление гига
- `DeleteGig.graphql` - Удаление гига
- `PublishGig.graphql` - Публикация гига
- `ArchiveGig.graphql` - Архивирование гига

### `mutation/favorites/` - Избранное
- `AddToFavorites.graphql` - Добавление в избранное
- `RemoveFromFavorites.graphql` - Удаление из избранного

### `mutation/hidden/` - Скрытые гиги
- `HideGig.graphql` - Скрытие гига

## Использование

После запуска `npm run codegen` все хуки будут доступны в `generated/output.ts`:

```typescript
import { 
  useLoginMutation,
  useFindAllGigsQuery,
  useCreateGigMutation,
  // ... и т.д.
} from '@/graphql/generated/output';
```

## Генерация типов

```bash
npm run codegen          # Одноразовая генерация
npm run codegen:watch    # Режим watch (автогенерация при изменениях)
```

## Добавление новых запросов

1. Создайте `.graphql` файл в соответствующей доменной папке
2. Запустите `npm run codegen`
3. Используйте сгенерированные хуки в компонентах

