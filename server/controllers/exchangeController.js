const Exchange = require('../models/Exchange');

// Создание запроса на обмен
const createExchange = async (req, res) => {
  try {
    const { receiverId, skillId } = req.body;
    const exchange = await Exchange.create(req.user.id, receiverId, skillId);
    res.status(201).json(exchange);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Получение обменов пользователя
const getUserExchanges = async (req, res) => {
  try {
    const exchanges = await Exchange.getUserExchanges(req.user.id);
    res.json(exchanges);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Обновление статуса обмена
const updateExchangeStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const exchange = await Exchange.updateStatus(req.params.id, status);
    
    if (!exchange) {
      return res.status(404).json({ message: 'Exchange not found' });
    }
    
    res.json(exchange);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createExchange,
  getUserExchanges,
  updateExchangeStatus
};