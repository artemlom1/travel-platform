export const API_BASE = 'https://mybackend.example.com/api';

class TravelAPI {
    constructor() {
        this.baseURL = API_BASE_URL;
    }

    async request(endpoint, options = {}) {
        try {
            const url = `${this.baseURL}${endpoint}`;
            const response = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // Маршруты
    async getRoutes() {
        return this.request('/routes');
    }

    async getRoute(id) {
        return this.request(`/routes/${id}`);
    }

    async createRoute(routeData) {
        return this.request('/routes', {
            method: 'POST',
            body: JSON.stringify(routeData)
        });
    }

    // Точки интереса
    async getPOIs() {
        return this.request('/pois');
    }

    async getPOI(id) {
        return this.request(`/pois/${id}`);
    }

    // Отзывы
    async getRouteReviews(routeId) {
        return this.request(`/reviews/routes/${routeId}/reviews`);
    }
}

// Создаем глобальный экземпляр API
window.api = new TravelAPI();