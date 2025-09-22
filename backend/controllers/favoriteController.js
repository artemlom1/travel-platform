import {
  getUserFavorites,
  addToFavorites,
  removeFromFavorites
} from '../models/favoriteModel.js';

export const getFavorites = async (req, res) => {
  try {
    const favorites = await getUserFavorites(req.userId);
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching favorites' });
  }
};

export const addFavorite = async (req, res) => {
  try {
    const fav = await addToFavorites(req.userId, req.params.routeId);
    res.status(201).json(fav);
  } catch (error) {
    if (error.message === 'Route already in favorites') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Error adding to favorites' });
  }
};

export const removeFavorite = async (req, res) => {
  try {
    await removeFromFavorites(req.userId, req.params.routeId);
    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    res.status(500).json({ message: 'Error removing from favorites' });
  }
};