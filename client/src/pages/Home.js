import React from 'react';

const Home = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Добро пожаловать в SkillSwap</h1>
      <p className="mb-4">Платформа для обмена навыками между пользователями.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-2">Поиск пользователей</h2>
          <p>Найдите пользователей по навыкам, которые они могут преподавать.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-2">Обмен навыками</h2>
          <p>Отправьте запрос на обмен навыками другому пользователю.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-2">Чат</h2>
          <p>Общайтесь с другими пользователями для обсуждения деталей обмена.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;