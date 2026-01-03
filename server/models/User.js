const pool = require('../config/db');

class User {
  constructor(id, name, email, password, description, rating) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.description = description;
    this.rating = rating;
  }

  // Создание нового пользователя
  static async create(userData) {
    const { name, email, password, description } = userData;
    const query = `
      INSERT INTO users (name, email, password, description, rating)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const values = [name, email, password, description, 0];
    const result = await pool.query(query, values);
    return new User(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].email,
      result.rows[0].password,
      result.rows[0].description,
      result.rows[0].rating
    );
  }

  // Поиск пользователя по email
  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await pool.query(query, [email]);
    if (result.rows.length === 0) return null;
    
    const user = result.rows[0];
    return new User(
      user.id,
      user.name,
      user.email,
      user.password,
      user.description,
      user.rating
    );
  }

  // Поиск пользователя по ID
  static async findById(id) {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result = await pool.query(query, [id]);
    if (result.rows.length === 0) return null;
    
    const user = result.rows[0];
    return new User(
      user.id,
      user.name,
      user.email,
      user.password,
      user.description,
      user.rating
    );
  }

  // Обновление профиля пользователя
  static async updateProfile(id, profileData) {
    const { name, description } = profileData;
    const query = `
      UPDATE users
      SET name = $1, description = $2
      WHERE id = $3
      RETURNING *
    `;
    const values = [name, description, id];
    const result = await pool.query(query, values);
    if (result.rows.length === 0) return null;
    
    const user = result.rows[0];
    return new User(
      user.id,
      user.name,
      user.email,
      user.password,
      user.description,
      user.rating
    );
  }

  // Получение навыков пользователя
  static async getUserSkills(userId) {
    const query = `
      SELECT s.id, s.name, us.type
      FROM skills s
      JOIN user_skills us ON s.id = us.skill_id
      WHERE us.user_id = $1
    `;
    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  // Добавление навыков пользователю
  static async addUserSkills(userId, skills) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      
      // Удаление всех текущих навыков пользователя
      await client.query('DELETE FROM user_skills WHERE user_id = $1', [userId]);
      
      // Добавление новых навыков
      for (const skill of skills) {
        const query = `
          INSERT INTO user_skills (user_id, skill_id, type)
          VALUES ($1, $2, $3)
          ON CONFLICT (user_id, skill_id, type) DO NOTHING
        `;
        await client.query(query, [userId, skill.id, skill.type]);
      }
      
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}

module.exports = User;