// ПЕРЕИМЕНУЙТЕ ИМПОРТЫ
import { 
    getAllRoutes, 
    getRouteById, 
    createRoute as createRouteModel, 
    updateRoute as updateRouteModel, 
    deleteRoute as deleteRouteModel 
} from '../models/routeModel.js';

const getRoutes = async (req, res) => {
    try {
        const routesList = await getAllRoutes();
        res.json(routesList);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching routes' });
    }
};

const getRoute = async (req, res) => {
    try {
        const routeData = await getRouteById(req.params.id);
        if (!routeData) {
            return res.status(404).json({ message: 'Route not found' });
        }
        res.json(routeData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching route' });
    }
};

const postRoute = async (req, res) => {
    const { title, description, distance, duration } = req.body;
    try {
        const newRouteData = await createRouteModel(req.userId, title, description, distance, duration);
        res.status(201).json(newRouteData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating route' });
    }
};

const updateRoute = async (req, res) => {
    const { title, description, distance, duration } = req.body;
    const routeId = req.params.id;
    
    try {
        const updatedRouteData = await updateRouteModel(routeId, title, description, distance, duration);
        
        if (!updatedRouteData) {
            return res.status(404).json({ message: 'Route not found' });
        }
        
        res.json(updatedRouteData);
    } catch (error) {
        console.error('Error updating route:', error);
        res.status(500).json({ message: 'Error updating route' });
    }
};

const deleteRoute = async (req, res) => {
    try {
        const deletedRouteData = await deleteRouteModel(req.params.id);
        if (!deletedRouteData) {
            return res.status(404).json({ message: 'Route not found' });
        }
        res.json({ message: 'Route deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error deleting route' });
    }
};

export { getRoutes, getRoute, postRoute, updateRoute, deleteRoute };