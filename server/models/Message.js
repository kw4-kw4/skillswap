const pool = require('../config/db');

class Message {
  constructor(id, exchangeId, senderId, text) {
    this.id = id;
    this.exchangeId = exchangeId;
    this.senderId = senderId;
    this.text = text;
  }

  // Создание нового сообщения
  static async create(exchangeId, senderId, text) {
    const query = `
      INSERT INTO messages (exchange_id, sender_id, text)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const values = [exchangeId, senderId, text];
    const result = await pool.query(query, values);
    const message = result.rows[0];
    return new Message(
      message.id,
      message.exchange_id,
      message.sender_id,
      message.text
    );
  }

  // Получение сообщений для обмена
  static async getMessagesByExchange(exchangeId) {
    const query = `
      SELECT m.*, u.name as sender_name
      FROM messages m
      JOIN users u ON m.sender_id = u.id
      WHERE m.exchange_id = $1
      ORDER BY m.created_at ASC
    `;
    const result = await pool.query(query, [exchangeId]);
    return result.rows.map(message => ({
      id: message.id,
      exchangeId: message.exchange_id,
      senderId: message.sender_id,
      senderName: message.sender_name,
      text: message.text,
      createdAt: message.created_at
    }));
  }
}

module.exports = Message;