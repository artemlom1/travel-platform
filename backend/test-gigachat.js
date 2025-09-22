import { chatWithGiga } from './models/gigachatModel.js';

async function testGigaChat() {
    try {
        console.log('🧪 Тестирование GigaChat...');
        
        const response = await chatWithGiga('Привет! Как дела?');
        console.log('✅ GigaChat ответил:', response);
        
    } catch (error) {
        console.error('❌ Ошибка GigaChat:', error.message);
    }
}

testGigaChat();