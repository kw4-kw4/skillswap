const pool = require('../config/db');

class Exchange {
  constructor(id, initiatorId, receiverId, skillId, status) {
    this.id = id;
    this.initiatorId = initiatorId;
    this.receiverId = receiverId;
    this.skillId = skillId;
    this.status = status; // pending, accepted, rejected, completed
  }

  // Создание нового запроса на обмен
  static async create(initiatorId, receiverId, skillId) {
    const query = `
      INSERT INTO exchanges (initiator_id, receiver_id, skill_id, status)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const values = [initiatorId, receiverId, skillId, 'pending'];
    const result = await pool.query(query, values);
    const exchange = result.rows[0];
    return new Exchange(
      exchange.id,
      exchange.initiator_id,
      exchange.receiver_id,
      exchange.skill_id,
      exchange.status
    );
  }

  // Получение всех обменов пользователя
  static async getUserExchanges(userId) {
    const query = `
      SELECT e.*, 
             u1.name as initiator_name,
             u2.name as receiver_name,
             s.name as skill_name
      FROM exchanges e
      JOIN users u1 ON e.initiator_id = u1.id
      JOIN users u2 ON e.receiver_id = u2.id
      JOIN skills s ON e.skill_id = s.id
      WHERE e.initiator_id = $1 OR e.receiver_id = $1
      ORDER BY e.created_at DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows.map(exchange => ({
      id: exchange.id,
      initiatorId: exchange.initiator_id,
      receiverId: exchange.receiver_id,
      initiatorName: exchange.initiator_name,
      receiverName: exchange.receiver_name,
      skillId: exchange.skill_id,
      skillName: exchange.skill_name,
      status: exchange.status,
      createdAt: exchange.created_at
    }));
  }

  // Обновление статуса обмена
  static async updateStatus(exchangeId, status) {
    const query = `
      UPDATE exchanges
      SET status = $1
      WHERE id = $2
      RETURNING *
    `;
    const values = [status, exchangeId];
    const result = await pool.query(query, values);
    if (result.rows.length === 0) return null;
    
    const exchange = result.rows[0];
    return new Exchange(
      exchange.id,
      exchange.initiator_id,
      exchange.receiver_id,
      exchange.skill_id,
      exchange.status
    );
  }
}

module.exports = Exchange;