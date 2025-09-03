# 🚗 Insurance Mini App API

API сервер для Telegram Mini App, который извлекает данные страхования ОСАГО с сайта Riskins Insurance.

## 🚀 Возможности

- ✅ Извлечение реальных цен страхования
- ✅ Информация об автомобиле (марка, модель, регион)
- ✅ Поддержка 6 и 12 месячных периодов
- ✅ CORS поддержка для Mini App
- ✅ Headless режим для продакшена

## 📋 API Endpoints

### POST `/api/insurance/calculate`

Основной endpoint для расчета страхования.

**Request Body:**
```json
{
  "plateNumber": "АА1111АА",
  "period": 6
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "plateNumber": "АА1111АА",
    "period": 6,
    "timestamp": "2025-09-03T15:00:00.000Z",
    "carInfo": {
      "city": "Київ",
      "country": "Україна",
      "vehicleType": "легковий автомобіль",
      "engineVolume": "2001 - 3000 см3",
      "brand": "MERCEDES-BENZ",
      "model": "S 400"
    },
    "offers": [
      {
        "company": "USG",
        "fullPrice": 4411,
        "discountedPrice": 4411,
        "discountPercentage": null,
        "savings": 0,
        "currency": "грн"
      }
    ],
    "statistics": {
      "totalOffers": 1,
      "averagePrice": 4411,
      "minPrice": 4411,
      "maxPrice": 4411
    }
  }
}
```

### GET `/api/insurance/test/:plateNumber`

Тестовый endpoint для быстрой проверки.

**Example:**
```
GET /api/insurance/test/АА1111АА?period=6
```

### GET `/health`

Проверка состояния API.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-09-03T15:00:00.000Z",
  "service": "miniapp-insurance-api"
}
```

## 🛠️ Установка и запуск

### Локальная разработка

```bash
# Установка зависимостей
npm install

# Запуск в dev режиме
npm run dev

# Запуск в production режиме
npm start
```

### Environment Variables

```bash
NODE_ENV=development
PORT=3000
PUPPETEER_HEADLESS=true
PUPPETEER_TIMEOUT=30000
ALLOWED_ORIGINS=https://caxa-od.github.io
```

## 🧪 Тестирование

```bash
# Проверка здоровья API
curl http://localhost:3000/health

# Тестовый запрос
curl http://localhost:3000/api/insurance/test/АА1111АА?period=6

# POST запрос
curl -X POST http://localhost:3000/api/insurance/calculate \
  -H "Content-Type: application/json" \
  -d '{"plateNumber": "АА1111АА", "period": 6}'
```

## 🚀 Деплой

### Railway
1. Подключить GitHub репозиторий
2. Выбрать ветку main
3. Настроить environment variables
4. Автодеплой при пуше

### Render
1. Создать новый Web Service
2. Подключить GitHub репозиторий  
3. Build Command: `npm install`
4. Start Command: `npm start`

## 📁 Структура проекта

```
miniapp-insurance-api/
├── server.js          # Express сервер
├── extractor.js       # Puppeteer экстрактор
├── package.json       # Зависимости
├── .env               # Конфигурация
├── .gitignore         # Git исключения
└── README.md          # Документация
```

## 🔧 Технологии

- **Node.js** - Runtime
- **Express.js** - Web framework
- **Puppeteer** - Web scraping
- **CORS** - Cross-origin requests
- **Helmet** - Security headers

## ⚠️ Важные замечания

- API работает только с сайтом Riskins Insurance
- Требует стабильное интернет соединение
- Puppeteer может быть медленным (~5-10 секунд на запрос)
- Рекомендуется кэширование для часто запрашиваемых номеров

## 📞 Поддержка

При проблемах проверьте:
1. Статус сайта Riskins Insurance
2. Логи сервера в консоли
3. CORS настройки для вашего домена
