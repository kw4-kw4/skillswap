import React, { useState, useEffect } from 'react';

const Chat = () => {
  const [exchanges, setExchanges] = useState([]);
  const [selectedExchange, setSelectedExchange] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  
  useEffect(() => {
    // Здесь будет логика загрузки обменов пользователя
    // loadExchanges();
  }, []);
  
  const loadExchanges = async () => {
    // Здесь будет логика загрузки обменов
  };
  
  const loadMessages = async (exchangeId) => {
    // Здесь будет логика загрузки сообщений
  };
  
  const sendMessage = async () => {
    if (!newMessage.trim()) return;
    
    // Здесь будет логика отправки сообщения
    console.log('Sending message:', newMessage);
    setNewMessage('');
  };
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Чат</h1>
      
      <div className="flex flex-col md:flex-row gap-4">
        {/* Список обменов */}
        <div className="md:w-1/3">
          <h2 className="text-lg font-semibold mb-2">Обмены</h2>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {exchanges.length > 0 ? (
              exchanges.map(exchange => (
                <div 
                  key={exchange.id} 
                  className={`p-3 border-b cursor-pointer hover:bg-gray-50 ${selectedExchange?.id === exchange.id ? 'bg-blue-50' : ''}`}
                  onClick={() => {
                    setSelectedExchange(exchange);
                    loadMessages(exchange.id);
                  }}
                >
                  <div className="flex items-center">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8" />
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">{exchange.userName}</div>
                      <div className="text-xs text-gray-500">{exchange.skillName}</div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="p-3 text-gray-500">У вас пока нет обменов</p>
            )}
          </div>
        </div>
        
        {/* Окно чата */}
        <div className="md:w-2/3">
          {selectedExchange ? (
            <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-[500px]">
              <div className="bg-gray-100 p-3 border-b">
                <div className="flex items-center">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8" />
                  <div className="ml-3">
                    <div className="text-sm font-medium text-gray-900">{selectedExchange.userName}</div>
                    <div className="text-xs text-gray-500">Обмен навыками: {selectedExchange.skillName}</div>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4">
                {messages.length > 0 ? (
                  messages.map(message => (
                    <div key={message.id} className={`mb-3 ${message.isOwn ? 'text-right' : ''}`}>
                      {!message.isOwn && (
                        <div className="text-xs text-gray-500 mb-1">{message.userName}</div>
                      )}
                      <div className={`inline-block p-2 rounded-lg max-w-xs md:max-w-md ${message.isOwn ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                        {message.text}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {new Date(message.createdAt).toLocaleTimeString()}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">Нет сообщений</p>
                )}
              </div>
              
              <div className="border-t p-3">
                <div className="flex">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Введите сообщение..."
                    className="flex-1 border rounded-l-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={sendMessage}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-r-lg"
                  >
                    Отправить
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md h-[500px] flex items-center justify-center">
              <p className="text-gray-500">Выберите обмен для начала чата</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chat;