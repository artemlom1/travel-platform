import { getAllRoutes, getRouteById, createRoute } from '../models/routeModel.js';

const getRoutes = async (req, res) => {
    try {
        const routes = await getAllRoutes();
        res.json(routes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching routes' });
    }
};

const getRoute = async (req, res) => {
    try {
        const route = await getRouteById(req.params.id);
        if (!route) {
            return res.status(404).json({ message: 'Route not found' });
        }
        res.json(route);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching route' });
    }
};

const postRoute = async (req, res) => {
    const { title, description, distance, duration } = req.body;
    try {
        const newRoute = await createRoute(req.userId, title, description, distance, duration);
        res.status(201).json(newRoute);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating route' });
    }
};

// Временно уберем проблемные функции
const updateRoute = async (req, res) => {
    res.status(501).json({ message: 'Update route temporarily disabled' });
};

const deleteRoute = async (req, res) => {
    res.status(501).json({ message: 'Delete route temporarily disabled' });
};

export { getRoutes, getRoute, postRoute, updateRoute, deleteRoute };
