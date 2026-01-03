const Review = require('../models/Review');

// Создание отзыва
const createReview = async (req, res) => {
  try {
    const { revieweeId, rating, text } = req.body;
    
    // Проверка, что пользователь не оставляет отзыв самому себе
    if (req.user.id === parseInt(revieweeId)) {
      return res.status(400).json({ message: 'Cannot review yourself' });
    }
    
    const review = await Review.create(req.user.id, revieweeId, rating, text);
    res.status(201).json(review);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Получение отзывов пользователя
const getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.getUserReviews(req.params.userId);
    res.json(reviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createReview,
  getUserReviews
};