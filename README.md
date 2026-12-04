# nest-js-auth-api

Учебный бэкенд вымышленного магазина фэнтези-вещей на NestJS. Я сделал его, чтобы разобраться, как устроены авторизация, модульная архитектура и работа с базой данных через ORM. Те же задачи я решал на Spring Boot в [FoundersPC-backend](https://github.com/teenosh/FoundersPC-backend), и это позволило сравнить два стека.

## Что умеет

- Регистрация и вход, авторизация через JWT
- Защищённые маршруты через `JwtAuthGuard`
- Пароли хранятся в виде хеша
- Каталог товаров: просмотр списка, просмотр по id, добавление

## Стек

TypeScript, NestJS, PostgreSQL, ORM, JWT.

## Эндпоинты

| Метод | Путь | Что делает |
| --- | --- | --- |
| GET | `/` | Корневой эндпоинт |
| POST | `/reg` | Регистрация |
| POST | `/log` | Вход, выдаёт JWT |
| GET | `/status` | Проверка авторизации (защищён `JwtAuthGuard`) |
| GET | `/shop` | Список товаров |
| GET | `/shop/{id}` | Товар по id |
| POST | `/shop` | Добавить товар |

## Запуск

Нужны Node.js и PostgreSQL.

```bash
git clone https://github.com/teenosh/nest-js-auth-api.git
cd nest-js-auth-api
npm install
```

Создай файл `.env` с параметрами подключения к базе данных и секретом для JWT, затем запусти:

```bash
npm run start:dev
```
