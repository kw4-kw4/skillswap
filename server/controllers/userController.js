const User = require('../models/User');
const Skill = require('../models/Skill');
const Review = require('../models/Review');
const { searchUsers } = require('../utils/search');

// Получение профиля пользователя
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Получение навыков пользователя
    const userSkills = await User.getUserSkills(req.params.id);

    // Разделение навыков на преподаваемые и изучаемые
    const teachingSkills = userSkills.filter(skill => skill.type === 'teaching');
    const learningSkills = userSkills.filter(skill => skill.type === 'learning');

    // Получение статистики отзывов
    const reviewStats = await Review.calculateAverageRating(req.params.id);

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      description: user.description,
      rating: reviewStats.averageRating,
      reviewCount: reviewStats.reviewCount,
      teachingSkills,
      learningSkills
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Обновление профиля пользователя
const updateProfile = async (req, res) => {
  try {
    const { name, description, teachingSkills, learningSkills } = req.body;

    // Обновление основной информации
    const updatedUser = await User.updateProfile(req.user.id, {
      name,
      description
    });

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Подготовка списка навыков для добавления
    const skillsToAdd = [];
    
    if (teachingSkills) {
      teachingSkills.forEach(skillId => {
        skillsToAdd.push({ id: skillId, type: 'teaching' });
      });
    }
    
    if (learningSkills) {
      learningSkills.forEach(skillId => {
        skillsToAdd.push({ id: skillId, type: 'learning' });
      });
    }

    // Обновление навыков пользователя
    await User.addUserSkills(req.user.id, skillsToAdd);

    res.json({
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      description: updatedUser.description,
      rating: updatedUser.rating
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Поиск пользователей по навыкам
const searchUsersHandler = async (req, res) => {
  try {
    const { skillId, minRating } = req.query;
    const users = await searchUsers(skillId, minRating);
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  searchUsers: searchUsersHandler
};