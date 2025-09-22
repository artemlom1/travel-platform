import axios from 'axios';
import qs from 'qs';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';
import https from 'https';

dotenv.config();

// HTTPS-агент (dev only)
const httpsAgent = new https.Agent({ rejectUnauthorized: false });

// Собираем Basic-строку из CLIENT_ID и CLIENT_SECRET
const { GIGACHAT_CLIENT_ID, GIGACHAT_CLIENT_SECRET } = process.env;
if (!GIGACHAT_CLIENT_ID || !GIGACHAT_CLIENT_SECRET) {
  console.error('Missing GIGACHAT_CLIENT_ID or GIGACHAT_CLIENT_SECRET in .env');
  process.exit(1);
}
const basicAuth = Buffer
  .from(`${GIGACHAT_CLIENT_ID}:${GIGACHAT_CLIENT_SECRET}`)
  .toString('base64');

// Получаем токен
const getGigaToken = async () => {
  try {
    const response = await axios.post(
      'https://ngw.devices.sberbank.ru:9443/api/v2/oauth',
      qs.stringify({ scope: 'GIGACHAT_API_PERS' }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json',
          'RqUID': uuidv4(),
          'Authorization': `Basic ${basicAuth}`
        },
        httpsAgent
      }
    );
    return response.data.access_token;
  } catch (error) {
    console.error('GigaChat token error:', error.response?.data || error.message);
    throw new Error('Ошибка аутентификации в GigaChat');
  }
};

// Общение с GigaChat
const chatWithGiga = async (message) => {
  try {
    const token = await getGigaToken();
    const response = await axios.post(
      'https://gigachat.devices.sberbank.ru/api/v1/chat/completions',
      {
        model: 'GigaChat',
        messages: [
          { role: 'system', content: 'Ты ассистент travel-платформы…' },
          { role: 'user',   content: message }
        ],
        temperature: 0.7,
        max_tokens: 300
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        httpsAgent
      }
    );
    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('GigaChat API error:', error.response?.data || error.message);
    return "Извините, AI ассистент временно недоступен. Посмотрите наши маршруты через 'Загрузить маршруты'!";
  }
};

export { chatWithGiga };