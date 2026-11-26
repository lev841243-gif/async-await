# Загрузка сохранения игры с async/await

Домашнее задание по [асинхронному JavaScript](https://github.com/netology-code/ajs-homeworks/tree/ajs8/async). Метод `GameSavingLoader.load()` читает двоичные данные, разбирает JSON и возвращает промис с экземпляром `GameSaving`. Загрузчик ожидает операции через `await`. Ошибки обрабатываются в `app.js` с помощью `try/catch`.

## Запуск и проверка

- `npm ci` — установить зависимости.
- `npm start` — запустить приложение. Результат загрузки появится в консоли браузера.
- `npm run lint` — проверить код с помощью ESLint.
- `npm test` — запустить тесты Jest.
- `npm run coverage` — получить отчёт о покрытии.
- `npm run build` — собрать приложение в каталог `dist`.
