import {
  getReviewsByRouteId,
  createReview as createReviewModel
} from '../models/reviewModel.js';

export const getRouteReviews = async (req, res) => {
  try {
    const reviews = await getReviewsByRouteId(req.params.routeId);
    res.json(reviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching reviews' });
  }
};

export const createReview = async (req, res) => {
  const { rating, comment } = req.body;
  const routeId = req.params.routeId;
  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5' });
  }
  try {
    const newRev = await createReviewModel(req.userId, routeId, rating, comment);
    res.status(201).json(newRev);
  } catch (error) {
    if (error.message === 'User already reviewed this route') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Error creating review' });
  }
};