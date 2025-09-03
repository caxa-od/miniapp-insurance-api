const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

// Импортируем наш экстрактор
const InsuranceExtractor = require('./extractor.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Логирование запросов
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Здоровье API
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        service: 'miniapp-insurance-api'
    });
});

// Основной endpoint для получения данных страхования
app.post('/api/insurance/calculate', async (req, res) => {
    try {
        const { plateNumber, period } = req.body;
        
        // Валидация
        if (!plateNumber) {
            return res.status(400).json({
                error: 'Plate number is required',
                message: 'Номер автомобіля обов\'язковий'
            });
        }

        if (!period || ![6, 12].includes(parseInt(period))) {
            return res.status(400).json({
                error: 'Valid period is required (6 or 12 months)',
                message: 'Необхідно вказати період: 6 або 12 місяців'
            });
        }

        console.log(`🚗 Calculating insurance for ${plateNumber}, period: ${period} months`);
        
        // Создаем экземпляр экстрактора
        const extractor = new InsuranceExtractor();
        
        // Инициализируем в headless режиме
        await extractor.initialize(true);
        
        // Извлекаем данные
        const result = await extractor.extractCompleteData(plateNumber, parseInt(period));
        
        // Закрываем браузер
        await extractor.close();
        
        console.log(`✅ Success: ${result.statistics.totalOffers} offers found`);
        
        // Возвращаем результат
        res.json({
            success: true,
            data: result
        });
        
    } catch (error) {
        console.error('❌ Error extracting insurance data:', error.message);
        
        res.status(500).json({
            success: false,
            error: 'Failed to extract insurance data',
            message: 'Помилка при отриманні даних страхування',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

// GET endpoint для тестирования
app.get('/api/insurance/test/:plateNumber', async (req, res) => {
    try {
        const { plateNumber } = req.params;
        const period = req.query.period || 6;
        
        console.log(`🧪 Test request for ${plateNumber}, period: ${period} months`);
        
        const extractor = new InsuranceExtractor();
        await extractor.initialize(true);
        const result = await extractor.extractCompleteData(plateNumber, parseInt(period));
        await extractor.close();
        
        res.json({
            success: true,
            data: result
        });
        
    } catch (error) {
        console.error('❌ Test error:', error.message);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Обработка несуществующих маршрутов
app.use('*', (req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        message: 'API endpoint не знайдено'
    });
});

// Обработка ошибок
app.use((error, req, res, next) => {
    console.error('💥 Unhandled error:', error);
    res.status(500).json({
        error: 'Internal server error',
        message: 'Внутрішня помилка сервера'
    });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`🚀 Insurance API Server running on port ${PORT}`);
    console.log(`📋 Health check: http://localhost:${PORT}/health`);
    console.log(`🧪 Test endpoint: http://localhost:${PORT}/api/insurance/test/AA1111AA?period=6`);
});

module.exports = app;
