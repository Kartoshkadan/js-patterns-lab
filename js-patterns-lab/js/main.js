// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Страница загружена, инициализируем паттерны...');
    
    // Назначаем обработчики событий
    initEventListeners();
    
    // Запускаем демонстрацию каждого паттерна с задержкой
    setTimeout(() => testSingleton(), 800);
    setTimeout(() => createShape('circle'), 1600);
    setTimeout(() => updateState(), 2400);
    setTimeout(() => {
        ShoppingCart.addItem('Яблоки', 150);
        ShoppingCart.addItem('Хлеб', 80);
        ShoppingCart.addItem('Молоко', 120);
    }, 3200);
    setTimeout(() => sortArray('asc'), 4000);
    
    // Добавляем начальные подписчики для Observer
    //addInitialSubscribers();
});

// Инициализация обработчиков событий
function initEventListeners() {
    console.log('Инициализация обработчиков событий...');
    
    try {
        // Singleton
        const singletonBtn = document.getElementById('testSingletonBtn');
        if (singletonBtn) {
            singletonBtn.addEventListener('click', testSingleton);
            console.log('Singleton обработчик добавлен');
        }
        
        // Factory
        const factoryButtons = ['createCircleBtn', 'createSquareBtn', 'createTriangleBtn'];
        factoryButtons.forEach((btnId, index) => {
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.addEventListener('click', () => {
                    const shapes = ['circle', 'square', 'triangle'];
                    createShape(shapes[index]);
                });
            }
        });
        console.log('Factory обработчики добавлены');
        
        // Observer
        const observerBtn = document.getElementById('updateStateBtn');
        const stateInput = document.getElementById('stateInput');
        if (observerBtn) {
            observerBtn.addEventListener('click', updateState);
        }
        if (stateInput) {
            stateInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    updateState();
                }
            });
        }
        console.log('Observer обработчики добавлены');
        
        // Module
        const addToCartBtn = document.getElementById('addToCartBtn');
        const clearCartBtn = document.getElementById('clearCartBtn');
        const itemInput = document.getElementById('itemInput');
        
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', addToCart);
        }
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', clearCart);
        }
        if (itemInput) {
            itemInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    addToCart();
                }
            });
        }
        console.log('Module обработчики добавлены');
        
        // Strategy
        const strategyButtons = ['sortAscBtn', 'sortDescBtn', 'sortRandomBtn'];
        const strategies = ['asc', 'desc', 'random'];
        
        strategyButtons.forEach((btnId, index) => {
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.addEventListener('click', () => sortArray(strategies[index]));
            }
        });
        console.log('Strategy обработчики добавлены');
        
        console.log('Все обработчики успешно инициализированы!');
        
    } catch (error) {
        console.error('Ошибка при инициализации обработчиков:', error);
    }
}

// Анимация карточки
function animateCard(cardId) {
    const card = document.getElementById(cardId);
    if (card) {
        card.style.transform = 'scale(1.03)';
        card.style.boxShadow = '0 30px 80px rgba(0, 0, 0, 0.25)';
        
        setTimeout(() => {
            card.style.transform = '';
            card.style.boxShadow = '';
        }, 400);
    }
}

// Функция для подсветки результата
function highlightResult(elementId, duration = 2000) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.add('active');
        setTimeout(() => {
            element.classList.remove('active');
        }, duration);
    }
}

// Глобальные переменные
let observerOutput = '';