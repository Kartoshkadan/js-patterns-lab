// Module Pattern - Shopping Cart
const ShoppingCart = (function() {
    let items = [];
    let total = 0;

    return {
        addItem: function(item, price) {
            items.push({ item, price });
            total += price;
            this.updateDisplay();
        },

        removeItem: function(index) {
            if (index >= 0 && index < items.length) {
                total -= items[index].price;
                items.splice(index, 1);
                this.updateDisplay();
            }
        },

        clearCart: function() {
            items = [];
            total = 0;
            this.updateDisplay();
        },

        getItems: function() {
            return items;
        },

        getTotal: function() {
            return total;
        },

        updateDisplay: function() {
            const resultElement = document.getElementById('moduleResult');
            
            if (items.length === 0) {
                resultElement.innerHTML = '🛒 Корзина пуста';
                resultElement.classList.remove('active');
                return;
            }

            let itemsList = '';
            items.forEach((item, index) => {
                itemsList += `${index + 1}. ${item.item} - ${item.price}₽\n`;
            });

            resultElement.innerHTML = `
🛒 <strong>Содержимое корзины:</strong>
${itemsList}
💳 <strong>Итого:</strong> ${total}₽
📦 <strong>Количество товаров:</strong> ${items.length}
            `;
            resultElement.classList.add('active');
        }
    };
})();

// Добавление товара в корзину
function addToCart() {
    const input = document.getElementById('itemInput');
    const itemName = input.value.trim() || `Товар_${Math.floor(Math.random() * 100)}`;
    const price = Math.floor(Math.random() * 1000) + 100;
    
    ShoppingCart.addItem(itemName, price);
    input.value = '';
    input.focus();
    
    // Анимация карточки
    animateCard('module-card');
}

// Очистка корзины
function clearCart() {
    ShoppingCart.clearCart();
    
    // Анимация карточки
    animateCard('module-card');
}