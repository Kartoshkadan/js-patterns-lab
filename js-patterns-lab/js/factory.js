// ========== Factory Method Pattern ==========

// 1. Абстрактный класс Продукта
class Shape {
    constructor(name) {
        if (new.target === Shape) {
            throw new Error("Cannot instantiate abstract class Shape");
        }
        this.name = name;
    }

    draw() {
        throw new Error("Method 'draw()' must be implemented");
    }

    area() {
        throw new Error("Method 'area()' must be implemented");
    }

    getInfo() {
        return `Фигура: ${this.name}\n`;
    }
}

// 2. Конкретные классы Продуктов
class Circle extends Shape {
    constructor(radius) {
        super("Круг");
        this.radius = radius || Math.floor(Math.random() * 10) + 1;
    }

    draw() {
        return `Рисуем круг ⭕ (радиус: ${this.radius}см)`;
    }

    area() {
        return Math.PI * this.radius * this.radius;
    }

    getInfo() {
        return super.getInfo() + 
               `📏 Радиус: ${this.radius}см\n` +
               `📊 Площадь: ${this.area().toFixed(2)} см²\n` +
               `📐 Длина окружности: ${(2 * Math.PI * this.radius).toFixed(2)} см`;
    }
}

class Square extends Shape {
    constructor(side) {
        super("Квадрат");
        this.side = side || Math.floor(Math.random() * 10) + 1;
    }

    draw() {
        return `Рисуем квадрат ⬛ (сторона: ${this.side}см)`;
    }

    area() {
        return this.side * this.side;
    }

    getInfo() {
        return super.getInfo() + 
               `📏 Сторона: ${this.side}см\n` +
               `📊 Площадь: ${this.area().toFixed(2)} см²\n` +
               `📐 Периметр: ${(4 * this.side).toFixed(2)} см`;
    }
}

class Triangle extends Shape {
    constructor(base, height) {
        super("Треугольник");
        this.base = base || Math.floor(Math.random() * 10) + 1;
        this.height = height || Math.floor(Math.random() * 10) + 1;
    }

    draw() {
        return `Рисуем треугольник 🔺 (основание: ${this.base}см, высота: ${this.height}см)`;
    }

    area() {
        return 0.5 * this.base * this.height;
    }

    getInfo() {
        return super.getInfo() + 
               `📏 Основание: ${this.base}см\n` +
               `📏 Высота: ${this.height}см\n` +
               `📊 Площадь: ${this.area().toFixed(2)} см²`;
    }
}

// 3. Абстрактный класс Создателя (Creator)
class ShapeCreator {
    createShape(...args) {
        const shape = this.factoryMethod(...args);
        return shape;
    }

    factoryMethod() {
        throw new Error("Method 'factoryMethod()' must be implemented");
    }
}

// 4. Конкретные классы Создателей (Concrete Creators)
class CircleCreator extends ShapeCreator {
    factoryMethod(radius) {
        return new Circle(radius);
    }
}

class SquareCreator extends ShapeCreator {
    factoryMethod(side) {
        return new Square(side);
    }
}

class TriangleCreator extends ShapeCreator {
    factoryMethod(base, height) {
        return new Triangle(base, height);
    }
}

// 5. Класс для демонстрации работы фабрики
class ShapeFactoryDemo {
    constructor() {
        this.creators = {
            circle: new CircleCreator(),
            square: new SquareCreator(),
            triangle: new TriangleCreator()
        };
    }

    createShape(type, ...args) {
        const creator = this.creators[type];
        if (!creator) {
            throw new Error(`Неизвестный тип фигуры: ${type}`);
        }
        return creator.createShape(...args);
    }

    // Статический метод для простого использования
    static create(type, ...args) {
        const demo = new ShapeFactoryDemo();
        return demo.createShape(type, ...args);
    }
}

// 6. Глобальная функция для демонстрации в интерфейсе
function createShape(type) {
    try {
        let shape;
        let additionalInfo = "";
        
        switch(type) {
            case 'circle':
                const radius = Math.floor(Math.random() * 10) + 1;
                shape = ShapeFactoryDemo.create('circle', radius);
                additionalInfo = `🔵 <strong>Создатель:</strong> CircleCreator\n`;
                break;
            case 'square':
                const side = Math.floor(Math.random() * 10) + 1;
                shape = ShapeFactoryDemo.create('square', side);
                additionalInfo = `🟦 <strong>Создатель:</strong> SquareCreator\n`;
                break;
            case 'triangle':
                const base = Math.floor(Math.random() * 10) + 1;
                const height = Math.floor(Math.random() * 10) + 1;
                shape = ShapeFactoryDemo.create('triangle', base, height);
                additionalInfo = `🔺 <strong>Создатель:</strong> TriangleCreator\n`;
                break;
            default:
                throw new Error('Неизвестный тип фигуры');
        }

        const resultElement = document.getElementById('factoryResult');
        if (resultElement) {
            resultElement.innerHTML = 
                `🏭 <strong>Factory Method Pattern</strong>\n` +
                `==============================\n\n` +
                additionalInfo +
                `🎨 <strong>Действие:</strong> ${shape.draw()}\n\n` +
                shape.getInfo();
            resultElement.classList.add('active');
        }

        // Анимация карточки
        animateCard('factory-card');
        
    } catch (error) {
        console.error('Ошибка создания фигуры:', error);
        const resultElement = document.getElementById('factoryResult');
        if (resultElement) {
            resultElement.innerHTML = `❌ Ошибка: ${error.message}`;
            resultElement.classList.add('active');
        }
    }
}

// 7. Дополнительные демонстрационные функции
function demonstrateFactoryHierarchy() {
    console.log("=== Factory Method Hierarchy ===");
    
    // Демонстрация иерархии
    const creators = [
        new CircleCreator(),
        new SquareCreator(),
        new TriangleCreator()
    ];
    
    creators.forEach((creator, index) => {
        const shape = creator.createShape();
        console.log(`Creator ${index + 1}:`, creator.constructor.name);
        console.log(`Product:`, shape.constructor.name);
        console.log(`Draw:`, shape.draw());
        console.log(`Area:`, shape.area().toFixed(2));
        console.log('---');
    });
}

// Вызываем демонстрацию при загрузке
document.addEventListener('DOMContentLoaded', function() {
    console.log("Factory Method Pattern загружен");
    demonstrateFactoryHierarchy();
});