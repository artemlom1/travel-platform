// ПЕРЕИМЕНУЙТЕ ИМПОРТЫ
import { 
    getAllPOIs, 
    getPOIById, 
    createPOI as createPOIModel, 
    updatePOI as updatePOIModel, 
    deletePOI as deletePOIModel, 
    searchPOIs 
} from '../models/poiModel.js';

const getPOIs = async (req, res) => {
    try {
        const { search, type } = req.query;
        let pointsOfInterest;
        
        if (search || type) {
            pointsOfInterest = await searchPOIs(search, type);
        } else {
            pointsOfInterest = await getAllPOIs();
        }
        
        res.json(pointsOfInterest);
    } catch (error) {
        console.error('Error fetching POIs:', error);
        res.status(500).json({ message: 'Error fetching points of interest' });
    }
};

const getPOI = async (req, res) => {
    try {
        const pointOfInterest = await getPOIById(req.params.id);
        if (!pointOfInterest) {
            return res.status(404).json({ message: 'Point of interest not found' });
        }
        res.json(pointOfInterest);
    } catch (error) {
        console.error('Error fetching POI:', error);
        res.status(500).json({ message: 'Error fetching point of interest' });
    }
};

const createPOI = async (req, res) => {
    const { name, description, lat, lng, type } = req.body;
    
    if (!name || !lat || !lng) {
        return res.status(400).json({ message: 'Name, lat, and lng are required' });
    }
    
    try {
        const newPoint = await createPOIModel(name, description, lat, lng, type);
        res.status(201).json(newPoint);
    } catch (error) {
        console.error('Error creating POI:', error);
        res.status(500).json({ message: 'Error creating point of interest' });
    }
};

const updatePOI = async (req, res) => {
    const { name, description, lat, lng, type } = req.body;
    
    try {
        const updatedPoint = await updatePOIModel(req.params.id, name, description, lat, lng, type);
        if (!updatedPoint) {
            return res.status(404).json({ message: 'Point of interest not found' });
        }
        res.json(updatedPoint);
    } catch (error) {
        console.error('Error updating POI:', error);
        res.status(500).json({ message: 'Error updating point of interest' });
    }
};

const deletePOI = async (req, res) => {
    try {
        const deletedPoint = await deletePOIModel(req.params.id);
        if (!deletedPoint) {
            return res.status(404).json({ message: 'Point of interest not found' });
        }
        res.json({ message: 'Point of interest deleted successfully' });
    } catch (error) {
        console.error('Error deleting POI:', error);
        res.status(500).json({ message: 'Error deleting point of interest' });
    }
};

export { getPOIs, getPOI, createPOI, updatePOI, deletePOI };