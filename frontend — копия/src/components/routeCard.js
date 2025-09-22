window.createRouteCard = function(route) {
    const card = document.createElement('div');
    card.className = 'route-card';
    
    card.innerHTML = `
        <h3>${route.title || 'Без названия'}</h3>
        <p>${route.description || 'Описание отсутствует'}</p>
        
        <div class="route-info">
            ${route.distance ? `<span>📏 ${route.distance} км</span>` : ''}
        </div>
        
        <div class="route-info">
            ${route.average_rating ? `
                <span class="rating">⭐ ${route.average_rating}/5</span>
            ` : '<span class="rating">⭐ Нет оценок</span>'}
            
            ${route.review_count ? `
                <span> ${route.review_count} отзывов</span>
            ` : ''}
        </div>
        
        <button class="btn" onclick="viewRoute(${route.id})" style="width: 100%; margin-top: 10px;">
             Подробнее
        </button>
    `;
    
    return card;
};

window.viewRoute = async function(routeId) {
    try {
        const route = await api.getRoute(routeId);
        alert(`
             ${route.title}
            ${'═'.repeat(40)}
            
            ${route.description || 'Описание отсутствует'}
            
             Детали:
            • Протяженность: ${route.distance || 'Не указано'} км
            • Время: ${route.duration || 'Не указано'}
            • Рейтинг: ${route.average_rating ? '⭐'.repeat(Math.round(route.average_rating)) : 'Нет оценок'}
            • Отзывов: ${route.review_count || 0}
            
             ID: ${route.id}
        `);
    } catch (error) {
        alert(' Ошибка: ' + error.message);
    }
};  