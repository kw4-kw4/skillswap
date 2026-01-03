const pool = require('../config/db');

class Skill {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }

  // Получение всех навыков
  static async getAll() {
    const query = 'SELECT * FROM skills ORDER BY name';
    const result = await pool.query(query);
    return result.rows.map(skill => new Skill(skill.id, skill.name));
  }

  // Создание нового навыка
  static async create(name) {
    const query = 'INSERT INTO skills (name) VALUES ($1) RETURNING *';
    const result = await pool.query(query, [name]);
    const skill = result.rows[0];
    return new Skill(skill.id, skill.name);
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
    return result.rows.map(skill => new Skill(skill.id, skill.name, skill.type));
  }
}

module.exports = Skill;