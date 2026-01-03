import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">SkillSwap</Link>
        <div className="space-x-4">
          <Link to="/" className="hover:text-blue-200">Главная</Link>
          <Link to="/search" className="hover:text-blue-200">Поиск</Link>
          <Link to="/exchanges" className="hover:text-blue-200">Обмены</Link>
          <Link to="/chat" className="hover:text-blue-200">Чат</Link>
          <Link to="/profile" className="hover:text-blue-200">Профиль</Link>
          <Link to="/login" className="hover:text-blue-200">Вход</Link>
          <Link to="/register" className="hover:text-blue-200">Регистрация</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;