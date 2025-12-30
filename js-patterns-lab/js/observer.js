// ========== Observer Pattern ==========

// 1. Интерфейс Наблюдателя (Observer)
class Observer {
    constructor(name) {
        if (this.constructor === Observer) {
            throw new Error("Cannot instantiate abstract class Observer");
        }
        this.name = name;
        this.notifications = [];
    }

    update(subject) {
        throw new Error("Method 'update()' must be implemented");
    }

    getNotificationHistory() {
        return this.notifications;
    }

    clearHistory() {
        this.notifications = [];
    }
}

// 2. Конкретные классы Наблюдателей (Concrete Observers)
class SubscriberA extends Observer {
    constructor() {
        super("Subscriber A");
    }

    update(subject) {
        const notification = {
            timestamp: new Date().toLocaleTimeString(),
            state: subject.getState(),
            message: `${this.name}: State changed to ${subject.getState()}`
        };
        this.notifications.push(notification);
        
        return `👤 <strong>${this.name}:</strong> Обновление получено. Новое состояние: ${subject.getState()} (${notification.timestamp})\n`;
    }
}

class SubscriberB extends Observer {
    constructor() {
        super("Subscriber B");
    }

    update(subject) {
        const notification = {
            timestamp: new Date().toLocaleTimeString(),
            state: subject.getState(),
            message: `${this.name}: Analyzing state ${subject.getState()}`
        };
        this.notifications.push(notification);
        
        return `👤 <strong>${this.name}:</strong> Анализирую изменение состояния. Текущее значение: ${subject.getState()} (${notification.timestamp})\n`;
    }
}

class SubscriberC extends Observer {
    constructor() {
        super("Subscriber C");
    }

    update(subject) {
        const notification = {
            timestamp: new Date().toLocaleTimeString(),
            state: subject.getState(),
            message: `${this.name}: Processing state update`
        };
        this.notifications.push(notification);
        
        return `👤 <strong>${this.name}:</strong> Обрабатываю уведомление. Состояние системы: ${subject.getState()} (${notification.timestamp})\n`;
    }
}

// 3. Интерфейс Субъекта (Subject)
class Subject {
    constructor() {
        if (this.constructor === Subject) {
            throw new Error("Cannot instantiate abstract class Subject");
        }
        this.observers = [];
        this.state = 0;
    }

    attach(observer) {
        if (!(observer instanceof Observer)) {
            throw new Error("Observer must be an instance of Observer class");
        }
        this.observers.push(observer);
    }

    detach(observer) {
        const index = this.observers.indexOf(observer);
        if (index > -1) {
            this.observers.splice(index, 1);
        }
    }

    notify() {
        throw new Error("Method 'notify()' must be implemented");
    }

    getState() {
        return this.state;
    }

    getObserversCount() {
        return this.observers.length;
    }

    getObserversInfo() {
        return this.observers.map(obs => obs.name);
    }
}

// 4. Конкретный класс Субъекта (Concrete Subject)
class NotificationSystem extends Subject {
    constructor() {
        super();
        this.history = [];
    }

    setState(newState) {
        const oldState = this.state;
        this.state = newState;
        
        const change = {
            oldState,
            newState,
            timestamp: new Date().toLocaleTimeString(),
            observersCount: this.observers.length
        };
        
        this.history.push(change);
        this.notify();
        
        return change;
    }

    notify() {
        let output = "";
        this.observers.forEach(observer => {
            output += observer.update(this);
        });
        return output;
    }

    getHistory() {
        return this.history;
    }

    clearHistory() {
        this.history = [];
    }

    getStateInfo() {
        return {
            currentState: this.state,
            observers: this.getObserversInfo(),
            historyLength: this.history.length
        };
    }
}

// 5. Класс для управления демонстрацией
class ObserverDemo {
    constructor() {
        this.system = new NotificationSystem();
        this.observers = [
            new SubscriberA(),
            new SubscriberB(),
            new SubscriberC()
        ];
        this.output = "";
        
        this.initialize();
    }

    initialize() {
        // Прикрепляем всех наблюдателей
        this.observers.forEach(observer => {
            this.system.attach(observer);
        });
        
        this.updateDisplay();
    }

    updateState(newState) {
        const change = this.system.setState(newState);
        
        this.output += `\n📢 <strong>Событие #${this.system.getHistory().length}:</strong>\n`;
        this.output += `   • Время: ${change.timestamp}\n`;
        this.output += `   • Изменение: ${change.oldState} → ${change.newState}\n`;
        this.output += `   • Наблюдателей: ${change.observersCount}\n\n`;
        
        this.output += this.system.notify();
        this.updateDisplay();
        
        return change;
    }

    addObserver(observer) {
        this.system.attach(observer);
        this.output += `\n➕ <strong>Добавлен новый наблюдатель:</strong> ${observer.name}\n`;
        this.updateDisplay();
    }

    removeObserver(observerName) {
        const observer = this.observers.find(obs => obs.name === observerName);
        if (observer) {
            this.system.detach(observer);
            this.output += `\n➖ <strong>Удален наблюдатель:</strong> ${observerName}\n`;
            this.updateDisplay();
        }
    }

    updateDisplay() {
        const resultElement = document.getElementById('observerResult');
        if (resultElement) {
            resultElement.innerHTML = 
                `👁️ <strong>Observer Pattern</strong>\n` +
                `=========================\n\n` +
                `📊 <strong>Статистика:</strong>\n` +
                `   • Текущее состояние: ${this.system.getState()}\n` +
                `   • Активных наблюдателей: ${this.system.getObserversCount()}\n` +
                `   • Событий в истории: ${this.system.getHistory().length}\n\n` +
                `👥 <strong>Наблюдатели:</strong> ${this.system.getObserversInfo().join(', ')}\n\n` +
                `📝 <strong>Журнал событий:</strong>\n` +
                this.output;
            resultElement.classList.add('active');
        }
    }

    reset() {
        this.system.clearHistory();
        this.output = "";
        this.observers.forEach(observer => observer.clearHistory());
        this.updateDisplay();
    }

    getSystemInfo() {
        return this.system.getStateInfo();
    }
}

// 6. Глобальная демонстрация
let observerDemo;

function initObserverDemo() {
    observerDemo = new ObserverDemo();
    console.log("Observer Pattern демо инициализирован");
}

function updateState() {
    const input = document.getElementById('stateInput');
    const newState = parseInt(input.value);
    
    if (!isNaN(newState)) {
        observerDemo.updateState(newState);
        input.value = '';
    } else {
        alert('Пожалуйста, введите числовое значение');
    }
    
    // Анимация карточки
    animateCard('observer-card');
}

function addRandomObserver() {
    const observers = ['Subscriber D', 'Subscriber E', 'Subscriber F'];
    const randomName = observers[Math.floor(Math.random() * observers.length)];
    
    class DynamicObserver extends Observer {
        constructor(name) {
            super(name);
        }
        
        update(subject) {
            const message = `${this.name}: Dynamic observer received state ${subject.getState()}`;
            this.notifications.push({
                timestamp: new Date().toLocaleTimeString(),
                message
            });
            return `👤 <strong>${this.name}:</strong> Динамический наблюдатель активирован! Состояние: ${subject.getState()}\n`;
        }
    }
    
    observerDemo.addObserver(new DynamicObserver(randomName));
}

function removeRandomObserver() {
    const observers = observerDemo.system.getObserversInfo();
    if (observers.length > 0) {
        const randomIndex = Math.floor(Math.random() * observers.length);
        observerDemo.removeObserver(observers[randomIndex]);
    }
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    console.log("Observer Pattern загружен");
    initObserverDemo();
    
    // Добавляем кнопки для расширенного управления
    addObserverControlButtons();
});

function addObserverControlButtons() {
    const demoSection = document.querySelector('#observer-card .demo-section');
    if (demoSection) {
        const buttonGroup = document.createElement('div');
        buttonGroup.className = 'button-group';
        buttonGroup.style.marginTop = '10px';
        
        buttonGroup.innerHTML = `
            <button class="action-button" onclick="addRandomObserver()" title="Добавить случайного наблюдателя">
                <span class="btn-icon">➕</span>
                <span class="btn-text">Добавить</span>
            </button>
            <button class="action-button" onclick="removeRandomObserver()" title="Удалить случайного наблюдателя">
                <span class="btn-icon">➖</span>
                <span class="btn-text">Удалить</span>
            </button>
            <button class="action-button" onclick="observerDemo.reset()" title="Сбросить историю">
                <span class="btn-icon">🔄</span>
                <span class="btn-text">Сбросить</span>
            </button>
        `;
        
        demoSection.appendChild(buttonGroup);
    }
}