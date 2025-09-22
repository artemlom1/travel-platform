window.loadRoutes = async function() {
    try {
        showLoading('Загрузка маршрутов...');
        
        const routes = await api.getRoutes();
        
        if (routes.length === 0) {
            showMessage('Маршрутов пока нет. Создайте первый через API!');
            return;
        }
        
        displayRoutes(routes);
        
    } catch (error) {
        showError('Ошибка загрузки: ' + error.message);
    }
};

window.loadPOIs = async function(viewType = 'table') {
    try {
        showLoading('Загрузка точек интереса...');
        
        const pois = await api.getPOIs();
        
        if (pois.length === 0) {
            showMessage('Точек интереса пока нет.');
            return;
        }
        
        if (viewType === 'table') {
            displayPOIs(pois);
        } else {
            displayPOIsAsCards(pois);
        }
        
    } catch (error) {
        showError('Ошибка загрузки POI: ' + error.message);
    }
};

// Добавьте кнопки для переключения вида
window.addViewToggle = function() {
    const controls = document.querySelector('.controls');
    controls.innerHTML += `
        <button class="btn" onclick="loadPOIs('cards')" style="background: #6c757d;">
             Карточки
        </button>
    `;
};

// Вызовите добавление кнопок при загрузке
document.addEventListener('DOMContentLoaded', function() {
    console.log(' Travel Platform Frontend loaded!');
    addViewToggle();
});

window.showCreateForm = function() {
    const title = prompt('Введите название маршрута:');
    if (!title) return;
    
    const description = prompt('Введите описание маршрута:');
    
    alert(`Маршрут "${title}" будет создан через API бэкенда`);
    console.log('Создание маршрута:', { title, description });
};

function displayRoutes(routes) {
    const app = document.getElementById('app');
    app.innerHTML = `
        <h2 style="color: white; margin-bottom: 20px; text-align: center;">
             Найдено маршрутов: ${routes.length}
        </h2>
        <div class="routes-grid" id="routes-grid"></div>
    `;
    
    const grid = document.getElementById('routes-grid');
    routes.forEach(route => {
        grid.appendChild(createRouteCard(route));
    });
}

window.displayPOIs = function(pois) {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h2 style="color: white; margin-bottom: 20px; text-align: center;">
             Точек интереса: ${pois.length}
        </h2>
        <div style="background: white; padding: 20px; border-radius: 10px; overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: #f8f9fa;">
                        <th style="padding: 12px; text-align: left; border-bottom: 2px solid #e9ecef;">ID</th>
                        <th style="padding: 12px; text-align: left; border-bottom: 2px solid #e9ecef;">Название</th>
                        <th style="padding: 12px; text-align: left; border-bottom: 2px solid #e9ecef;">Тип</th>
                        <th style="padding: 12px; text-align: left; border-bottom: 2px solid #e9ecef;">Координаты</th>
                        <th style="padding: 12px; text-align: left; border-bottom: 2px solid #e9ecef;">Действия</th>
                    </tr>
                </thead>
                <tbody>
                    ${pois.map(poi => `
                        <tr style="border-bottom: 1px solid #e9ecef;">
                            <td style="padding: 12px;">${poi.id}</td>
                            <td style="padding: 12px;">
                                <strong>${poi.name}</strong>
                                ${poi.description ? `<br><small style="color: #6c757d;">${poi.description}</small>` : ''}
                            </td>
                            <td style="padding: 12px;">
                                <span style="
                                    background: ${getTypeColor(poi.type)};
                                    color: white;
                                    padding: 4px 8px;
                                    border-radius: 12px;
                                    font-size: 12px;
                                ">
                                    ${poi.type || 'unknown'}
                                </span>
                            </td>
                            <td style="padding: 12px; font-family: monospace;">
                                ${poi.lat}, ${poi.lng}
                            </td>
                            <td style="padding: 12px;">
                                <button class="btn" onclick="viewPOI(${poi.id})" style="
                                    background: #28a745;
                                    padding: 6px 12px;
                                    font-size: 12px;
                                    margin: 2px;
                                ">
                                     Просмотр
                                </button>
                                <button class="btn" onclick="showOnMap(${poi.lat}, ${poi.lng})" style="
                                    background: #17a2b8;
                                    padding: 6px 12px;
                                    font-size: 12px;
                                    margin: 2px;
                                ">
                                     На карте 🗺️
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
};

// Функция для получения цвета по типу
function getTypeColor(type) {
    const colors = {
        'museum': '#dc3545',
        'park': '#28a745',
        'history': '#ffc107',
        'shopping': '#17a2b8',
        'restaurant': '#fd7e14',
        'unknown': '#6c757d'
    };
    return colors[type] || colors['unknown'];
}

// Функция для просмотра POI
window.viewPOI = async function(poiId) {
    try {
        const poi = await api.getPOI(poiId);
        alert(`
            🏛️ ${poi.name}
            ${'═'.repeat(40)}
            
             Тип: ${poi.type || 'Не указан'}
             Координаты: ${poi.lat}, ${poi.lng}
            
             Описание:
            ${poi.description || 'Описание отсутствует'}
            
             ID: ${poi.id}
        `);
    } catch (error) {
        alert(' Ошибка загрузки точки интереса: ' + error.message);
    }
};

// Функция для показа на карте
window.showOnMap = function(lat, lng) {
    const mapUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`;
    window.open(mapUrl, '_blank');
};

function showLoading(message) {
    document.getElementById('app').innerHTML = `
        <div class="loading">${message}</div>
    `;
}

function showMessage(message) {
    document.getElementById('app').innerHTML = `
        <div style="background: white; padding: 20px; border-radius: 10px; text-align: center;">
            ${message}
        </div>
    `;
}

function showError(message) {
    document.getElementById('app').innerHTML = `
        <div class="error">
             ${message}
        </div>
    `;
}

// Загружаем маршруты при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log(' Travel Platform Frontend loaded!');
    console.log(' API URL:', API_BASE_URL);
});

// Функция для отображения POI в виде карточек
window.displayPOIsAsCards = function(pois) {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h2 style="color: white; margin-bottom: 20px; text-align: center;">
            🗺️ Точек интереса: ${pois.length}
        </h2>
        <div style="
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
            gap: 20px;
            margin-top: 20px;
        " id="pois-grid"></div>
    `;
    
    const grid = document.getElementById('pois-grid');
    pois.forEach(poi => {
        grid.appendChild(createPOICard(poi));
    });
};

// Функция для создания карточки POI
window.createPOICard = function(poi) {
    const card = document.createElement('div');
    card.className = 'poi-card';
    card.style = `
        background: white;
        border-radius: 10px;
        padding: 15px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    `;
    
    card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: start;">
            <div>
                <h4 style="margin: 0 0 8px 0; color: #2d3748;">${poi.name}</h4>
                <span style="
                    background: ${getTypeColor(poi.type)};
                    color: white;
                    padding: 2px 8px;
                    border-radius: 10px;
                    font-size: 12px;
                ">
                    ${poi.type}
                </span>
            </div>
            <span style="color: #718096; font-size: 12px;">ID: ${poi.id}</span>
        </div>
        
        ${poi.description ? `
            <p style="margin: 10px 0; color: #4a5568; font-size: 14px;">
                ${poi.description}
            </p>
        ` : ''}
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
            <span style="font-family: monospace; font-size: 12px; color: #718096;">
                 ${poi.lat}, ${poi.lng}
            </span>
            <div>
                <button onclick="viewPOI(${poi.id})" style="
                    background: #667eea;
                    color: white;
                    border: none;
                    padding: 6px 12px;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 12px;
                    margin-left: 5px;
                ">
                    Подробнее
                </button>
                <button onclick="showOnMap(${poi.lat}, ${poi.lng})" style="
                    background: #48bb78;
                    color: white;
                    border: none;
                    padding: 6px 12px;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 12px;
                    margin-left: 5px;
                ">
                    На карте
                </button>
            </div>
        </div>
    `;
    
    return card;
};

// Функция для получения цвета по типу
function getTypeColor(type) {
    const colors = {
        'museum': '#dc3545',
        'park': '#28a745', 
        'history': '#ffc107',
        'shopping': '#17a2b8',
        'restaurant': '#fd7e14',
        'unknown': '#6c757d'
    };
    return colors[type] || colors['unknown'];
}


// Глобальные переменные для чатбота
let chatHistory = [];

// Функции чатбота
window.toggleChatbot = function() {
    const chatbotWindow = document.getElementById('chatbot-window');
    chatbotWindow.style.display = chatbotWindow.style.display === 'none' ? 'flex' : 'none';
};

window.handleChatInput = function(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
};

window.sendMessage = async function() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;

    // Добавляем сообщение пользователя
    addMessage(message, 'user');
    input.value = '';

    // Показываем индикатор набора
    showTypingIndicator();

    try {
        // Отправляем сообщение на сервер
        const response = await fetch('http://localhost:5000/api/chatbot/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();
        
        // Убираем индикатор и добавляем ответ
        hideTypingIndicator();
        addMessage(data.response, 'bot');

    } catch (error) {
        hideTypingIndicator();
        addMessage('Извините, произошла ошибка. Попробуйте позже.', 'bot');
        console.error('Chat error:', error);
    }
};

function addMessage(text, sender) {
    const chatHistory = document.getElementById('chat-history');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `<div class="message-content">${text}</div>`;
    chatHistory.appendChild(messageDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function showTypingIndicator() {
    const chatHistory = document.getElementById('chat-history');
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typing-indicator';
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.innerHTML = `
        <span>AI печатает</span>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    chatHistory.appendChild(typingDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Примеры вопросов для быстрого старта
const exampleQuestions = [
    "Какие есть исторические маршруты?",
    "Посоветуйте маршрут для романтической прогулки",
    "Где лучшие парки в Москве?",
    "Как создать свой маршрут?"
];

// Добавляем примеры вопросов при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Добавляем быстрые вопросы
    const questionsContainer = document.createElement('div');
    questionsContainer.style.padding = '10px';
    questionsContainer.style.borderBottom = '1px solid #eee';
    questionsContainer.innerHTML = `
        <p style="margin: 0 0 10px 0; color: #718096; font-size: 12px;">Примеры вопросов:</p>
        <div style="display: flex; flex-wrap: wrap; gap: 5px;">
            ${exampleQuestions.map(q => `
                <button onclick="document.getElementById('chat-input').value = '${q}'; sendMessage();" 
                        style="background: #e2e8f0; border: none; padding: 5px 10px; border-radius: 12px; font-size: 11px; cursor: pointer; color: #4a5568;">
                    ${q}
                </button>
            `).join('')}
        </div>
    `;
    
    const chatHistory = document.getElementById('chat-history');
    chatHistory.insertBefore(questionsContainer, chatHistory.firstChild);
});