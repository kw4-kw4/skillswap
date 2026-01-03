import React, { useState, useEffect } from 'react';

const Search = () => {
  const [skills, setSkills] = useState([]);
  const [searchParams, setSearchParams] = useState({
    skillId: '',
    minRating: ''
  });
  const [users, setUsers] = useState([]);
  
  useEffect(() => {
    // Здесь будет логика загрузки навыков
    // loadSkills();
  }, []);
  
  const loadSkills = async () => {
    // Здесь будет логика загрузки навыков
  };
  
  const searchUsers = async () => {
    // Здесь будет логика поиска пользователей
  };
  
  const onChange = e => setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
  
  const onSubmit = async e => {
    e.preventDefault();
    searchUsers();
  };
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Поиск пользователей</h1>
      
      <form onSubmit={onSubmit} className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="skillId">
              Навык
            </label>
            <select
              name="skillId"
              value={searchParams.skillId}
              onChange={onChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            >
              <option value="">Выберите навык</option>
              {skills.map(skill => (
                <option key={skill.id} value={skill.id}>{skill.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="minRating">
              Минимальный рейтинг
            </label>
            <input
              type="number"
              name="minRating"
              value={searchParams.minRating}
              onChange={onChange}
              min="0"
              max="5"
              step="0.5"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
          
          <div className="flex items-end">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Поиск
            </button>
          </div>
        </div>
      </form>
      
      <div>
        <h2 className="text-xl font-semibold mb-2">Результаты поиска</h2>
        {users.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {users.map(user => (
              <div key={user.id} className="bg-white p-4 rounded-lg shadow-md">
                <div className="flex items-center mb-2">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12" />
                  <div className="ml-3">
                    <h3 className="font-semibold">{user.name}</h3>
                    <p className="text-sm text-gray-600">Рейтинг: {user.rating.toFixed(1)}</p>
                  </div>
                </div>
                <p className="text-sm mb-2">{user.description || 'Описание отсутствует'}</p>
                <button className="text-blue-500 hover:text-blue-700 text-sm font-semibold">
                  Отправить запрос на обмен
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p>Пользователи не найдены</p>
        )}
      </div>
    </div>
  );
};

export default Search;