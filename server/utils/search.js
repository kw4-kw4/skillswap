const pool = require('../config/db');

// Поиск пользователей по навыкам
const searchUsers = async (skillId, minRating) => {
  let query = `
    SELECT u.id, u.name, u.description, 
           COALESCE(AVG(r.rating), 0) as rating,
           COUNT(r.id) as review_count
    FROM users u
    LEFT JOIN reviews r ON u.id = r.reviewee_id
  `;
  
  const values = [];
  
  if (skillId) {
    query += ' JOIN user_skills us ON u.id = us.user_id WHERE us.skill_id = $1';
    values.push(skillId);
    
    if (minRating) {
      query += ' AND COALESCE(AVG(r.rating), 0) >= $2';
      values.push(minRating);
    }
  } else if (minRating) {
    query += ' WHERE COALESCE(AVG(r.rating), 0) >= $1';
    values.push(minRating);
  }
  
  query += ' GROUP BY u.id, u.name, u.description';
  query += ' ORDER BY rating DESC';
  
  const result = await pool.query(query, values);
  return result.rows;
};

module.exports = {
  searchUsers
};