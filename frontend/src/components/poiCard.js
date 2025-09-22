window.createPOICard = function(poi) {
    const card = document.createElement('div');
    card.className = 'poi-card';
    card.style = `
        background: white;
        border-radius: 10px;
        padding: 15px;
        margin: 10px 0;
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
                📍 ${poi.lat}, ${poi.lng}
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

// Альтернативный вариант отображения - карточки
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