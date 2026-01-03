const pool = require('../config/db');

class Review {
  constructor(id, reviewerId, revieweeId, rating, text) {
    this.id = id;
    this.reviewerId = reviewerId;
    this.revieweeId = revieweeId;
    this.rating = rating;
    this.text = text;
  }

  // Создание нового отзыва
  static async create(reviewerId, revieweeId, rating, text) {
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');
      
      // Создание отзыва
      const query = `
        INSERT INTO reviews (reviewer_id, reviewee_id, rating, text)
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `;
      const values = [reviewerId, revieweeId, rating, text];
      const result = await client.query(query, values);
      const review = result.rows[0];
      
      // Обновление рейтинга пользователя
      const stats = await Review.calculateAverageRating(revieweeId);
      const updateQuery = `
        UPDATE users
        SET rating = $1
        WHERE id = $2
      `;
      await client.query(updateQuery, [stats.averageRating, revieweeId]);
      
      await client.query('COMMIT');
      
      return new Review(
        review.id,
        review.reviewer_id,
        review.reviewee_id,
        review.rating,
        review.text
      );
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  // Получение отзывов пользователя
  static async getUserReviews(userId) {
    const query = `
      SELECT r.*, u.name as reviewer_name
      FROM reviews r
      JOIN users u ON r.reviewer_id = u.id
      WHERE r.reviewee_id = $1
      ORDER BY r.created_at DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows.map(review => ({
      id: review.id,
      reviewerId: review.reviewer_id,
      reviewerName: review.reviewer_name,
      rating: review.rating,
      text: review.text,
      createdAt: review.created_at
    }));
  }

  // Расчет среднего рейтинга пользователя
  static async calculateAverageRating(userId) {
    const query = `
      SELECT AVG(rating) as average_rating, COUNT(*) as review_count
      FROM reviews
      WHERE reviewee_id = $1
    `;
    const result = await pool.query(query, [userId]);
    const stats = result.rows[0];
    return {
      averageRating: stats.average_rating ? parseFloat(stats.average_rating) : 0,
      reviewCount: parseInt(stats.review_count)
    };
  }
}

module.exports = Review;