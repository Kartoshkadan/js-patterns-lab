// Strategy Pattern - Sort Strategies
const SortStrategies = {
    asc: function(arr) {
        return arr.slice().sort((a, b) => a - b);
    },
    desc: function(arr) {
        return arr.slice().sort((a, b) => b - a);
    },
    random: function(arr) {
        return arr.slice().sort(() => Math.random() - 0.5);
    }
};

// Массив для сортировки
const dataArray = [5, 1, 4, 2, 8, 3, 7, 6];

// Функция для получения описания стратегии
function getSortDescription(strategy) {
    switch(strategy) {
        case 'asc': return 'Элементы упорядочены от меньшего к большему';
        case 'desc': return 'Элементы упорядочены от большего к меньшему';
        case 'random': return 'Элементы перемешаны случайным образом';
        default: return '';
    }
}

// Сортировка массива
function sortArray(strategyType) {
    const strategy = SortStrategies[strategyType];
    const sortedArray = strategy(dataArray);
    const resultElement = document.getElementById('strategyResult');
    
    let strategyName = '';
    switch(strategyType) {
        case 'asc': strategyName = 'по возрастанию 📈'; break;
        case 'desc': strategyName = 'по убыванию 📉'; break;
        case 'random': strategyName = 'случайная 🎲'; break;
    }

    resultElement.innerHTML = `
🎯 <strong>Выбранная стратегия:</strong> ${strategyName}
📊 <strong>Исходный массив:</strong> [${dataArray.join(', ')}]
✅ <strong>Отсортированный массив:</strong> [${sortedArray.join(', ')}]
🔄 <strong>Операция:</strong> ${getSortDescription(strategyType)}
    `;
    resultElement.classList.add('active');
    
    // Анимация карточки
    animateCard('strategy-card');
}