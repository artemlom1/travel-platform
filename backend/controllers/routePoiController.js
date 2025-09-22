import * as routePoiModel from '../models/routePoiModel.js';

export const addPOIToRoute = async (req, res) => {
  const { poiId, order } = req.body;
  const routeId = req.params.routeId;
  if (!poiId || order === undefined) {
    return res.status(400).json({ message: 'poiId and order are required' });
  }
  try {
    const rec = await routePoiModel.addPOIToRoute(routeId, poiId, order);
    res.status(201).json(rec);
  } catch (error) {
    console.error(error);
    if (error.message === 'Route not found' || error.message === 'Point of interest not found') {
      return res.status(404).json({ message: error.message });
    }
    if (error.message === 'POI already added to this route') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Error adding POI to route' });
  }
};

export const getRoutePOIs = async (req, res) => {
  try {
    const pois = await routePoiModel.getRoutePOIs(req.params.routeId);
    res.json(pois);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching route POIs' });
  }
};

export const updateRoutePOIOrder = async (req, res) => {
  const { order } = req.body;
  const { routeId, poiId } = req.params;
  if (order === undefined) {
    return res.status(400).json({ message: 'Order is required' });
  }
  try {
    const rec = await routePoiModel.updatePOIOrder(routeId, poiId, order);
    if (!rec) return res.status(404).json({ message: 'POI not found in this route' });
    res.json(rec);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating POI order' });
  }
};

export const removePOIFromRoute = async (req, res) => {
  try {
    const rec = await routePoiModel.removePOIFromRoute(req.params.routeId, req.params.poiId);
    if (!rec) return res.status(404).json({ message: 'POI not found in this route' });
    res.json({ message: 'POI removed from route successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error removing POI from route' });
  }
};