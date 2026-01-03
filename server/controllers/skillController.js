const Skill = require('../models/Skill');

// Получение всех навыков
const getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.getAll();
    res.json(skills);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Создание нового навыка
const createSkill = async (req, res) => {
  try {
    const { name } = req.body;
    
    // Проверка существующего навыка
    const existingSkills = await Skill.getAll();
    const existingSkill = existingSkills.find(skill => skill.name.toLowerCase() === name.toLowerCase());
    
    if (existingSkill) {
      return res.status(400).json({ message: 'Skill already exists' });
    }
    
    const skill = await Skill.create(name);
    res.status(201).json(skill);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAllSkills,
  createSkill
};