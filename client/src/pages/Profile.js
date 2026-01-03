import React, { useState, useEffect } from 'react';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [exchanges, setExchanges] = useState([]);
  
  useEffect(() => {
    // Здесь будет логика загрузки профиля пользователя
    // loadProfile();
  }, []);
  
  const loadProfile = async () => {
    // Здесь будет логика загрузки профиля
  };
  
  const updateProfile = async (profileData) => {
    // Здесь будет логика обновления профиля
  };
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Профиль пользователя</h1>
      
      {profile ? (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center mb-4">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
            <div className="ml-4">
              <h2 className="text-xl font-semibold">{profile.name}</h2>
              <p className="text-gray-600">Рейтинг: {profile.rating.toFixed(1)} ({profile.reviewCount} отзывов)</p>
            </div>
          </div>
          
          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-2">Описание</h3>
            <p>{profile.description || 'Описание отсутствует'}</p>
          </div>
          
          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-2">Навыки, которые я могу преподавать</h3>
            {skills.filter(s => s.type === 'teaching').length > 0 ? (
              <ul className="list-disc pl-5">
                {skills.filter(s => s.type === 'teaching').map(skill => (
                  <li key={skill.id}>{skill.name}</li>
                ))}
              </ul>
            ) : (
              <p>Навыки не указаны</p>
            )}
          </div>
          
          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-2">Навыки, которые я хочу изучить</h3>
            {skills.filter(s => s.type === 'learning').length > 0 ? (
              <ul className="list-disc pl-5">
                {skills.filter(s => s.type === 'learning').map(skill => (
                  <li key={skill.id}>{skill.name}</li>
                ))}
              </ul>
            ) : (
              <p>Навыки не указаны</p>
            )}
          </div>
          
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Редактировать профиль
          </button>
        </div>
      ) : (
        <p>Загрузка профиля...</p>
      )}
    </div>
  );
};

export default Profile;