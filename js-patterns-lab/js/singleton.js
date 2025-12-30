// Singleton Pattern - Database Connection
const DatabaseConnection = (function() {
    let instance = null;
    let connectionCount = 0;

    function createConnection() {
        connectionCount++;
        return {
            id: `DB_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            createdAt: new Date().toLocaleTimeString(),
            connectionNumber: connectionCount
        };
    }

    return {
        getInstance: function() {
            if (!instance) {
                instance = createConnection();
            }
            return instance;
        },
        getConnectionCount: function() {
            return connectionCount;
        }
    };
})();

// Тестирование Singleton
function testSingleton() {
    const db1 = DatabaseConnection.getInstance();
    const db2 = DatabaseConnection.getInstance();
    const db3 = DatabaseConnection.getInstance();

    const resultElement = document.getElementById('singletonResult');
    resultElement.innerHTML = `
🔗 <strong>Соединение 1:</strong>
   ID: ${db1.id}
   Создано: ${db1.createdAt}
   Номер подключения: ${db1.connectionNumber}

🔗 <strong>Соединение 2:</strong>
   ID: ${db2.id}
   Создано: ${db2.createdAt}
   Номер подключения: ${db2.connectionNumber}

🔗 <strong>Соединение 3:</strong>
   ID: ${db3.id}
   Создано: ${db3.createdAt}
   Номер подключения: ${db3.connectionNumber}

✅ <strong>Проверка:</strong>
   • db1 === db2: ${db1 === db2}
   • db2 === db3: ${db2 === db3}
   • Все ссылки ведут на один объект: ${db1 === db2 && db2 === db3}

📊 <strong>Статистика:</strong>
   Всего попыток подключения: ${DatabaseConnection.getConnectionCount()}
   Активных соединений: 1
    `;
    resultElement.classList.add('active');
    
    // Анимация карточки
    animateCard('singleton-card');
}