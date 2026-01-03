const Message = require('../models/Message');

// Отправка сообщения
const sendMessage = async (req, res) => {
  try {
    const { exchangeId, text } = req.body;
    
    // Здесь можно добавить проверку, что пользователь имеет право отправлять сообщения в этом обмене
    
    const message = await Message.create(exchangeId, req.user.id, text);
    res.status(201).json(message);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Получение сообщений для обмена
const getMessages = async (req, res) => {
  try {
    const { exchangeId } = req.params;
    
    // Здесь можно добавить проверку, что пользователь имеет право просматривать сообщения в этом обмене
    
    const messages = await Message.getMessagesByExchange(exchangeId);
    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  sendMessage,
  getMessages
};