import React, { useState, useEffect } from 'react';

const Exchanges = () => {
  const [exchanges, setExchanges] = useState([]);
  
  useEffect(() => {
    // Здесь будет логика загрузки обменов пользователя
    // loadExchanges();
  }, []);
  
  const loadExchanges = async () => {
    // Здесь будет логика загрузки обменов
  };
  
  const updateExchangeStatus = async (exchangeId, status) => {
    // Здесь будет логика обновления статуса обмена
  };
  
  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Ожидает';
      case 'accepted': return 'Принято';
      case 'rejected': return 'Отклонено';
      case 'completed': return 'Завершено';
      default: return status;
    }
  };
  
  const getStatusClass = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-200 text-yellow-800';
      case 'accepted': return 'bg-green-200 text-green-800';
      case 'rejected': return 'bg-red-200 text-red-800';
      case 'completed': return 'bg-blue-200 text-blue-800';
      default: return 'bg-gray-200 text-gray-800';
    }
  };
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Мои обмены</h1>
      
      {exchanges.length > 0 ? (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Пользователь</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Навык</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Статус</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Действия</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {exchanges.map(exchange => (
                <tr key={exchange.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8" />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{exchange.userName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {exchange.skillName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(exchange.status)}`}>
                      {getStatusText(exchange.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {exchange.status === 'pending' && (
                      <>
                        <button 
                          onClick={() => updateExchangeStatus(exchange.id, 'accepted')}
                          className="text-green-600 hover:text-green-900 mr-2"
                        >
                          Принять
                        </button>
                        <button 
                          onClick={() => updateExchangeStatus(exchange.id, 'rejected')}
                          className="text-red-600 hover:text-red-900"
                        >
                          Отклонить
                        </button>
                      </>
                    )}
                    {exchange.status === 'accepted' && (
                      <button 
                        onClick={() => updateExchangeStatus(exchange.id, 'completed')}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        Завершить
                      </button>
                    )}
                    {exchange.status === 'completed' && (
                      <button className="text-gray-600 hover:text-gray-900">
                        Оставить отзыв
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>У вас пока нет обменов</p>
      )}
    </div>
  );
};

export default Exchanges;