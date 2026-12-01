/**
 * Калькулятор стоимости заказа
 * Задание 5 - JavaScript
 */

function getProducts() {
    return [
        { id: 1, name: "Товар 1 (Основной)", price: 100 },
        { id: 2, name: "Товар 2 (Премиум)", price: 250 },
        { id: 3, name: "Товар 3 (Экономный)", price: 75 }
    ];
}

function calculateCost() {
    const quantityInput = document.getElementById("quantity");
    const productSelect = document.getElementById("product");
    const resultDiv = document.getElementById("result");
    const errorDiv = document.getElementById("error");

    // Очищаем сообщения об ошибках
    errorDiv.innerHTML = "";
    resultDiv.innerHTML = "";

    // Получаем значения
    const quantity = quantityInput.value.trim();
    const productId = parseInt(productSelect.value, 10);

    // Валидация количества - только положительные целые числа
    const quantityRegex = /^\d+$/;

    if (!quantity || !quantityRegex.test(quantity)) {
        errorDiv.innerHTML = '<div class="alert alert-danger" role="alert">Ошибка: Количество должно быть положительным целым числом</div>';
        return;
    }

    const quantityNum = parseInt(quantity, 10);

    if (quantityNum <= 0) {
        errorDiv.innerHTML = '<div class="alert alert-danger" role="alert">Ошибка: Количество должно быть больше нуля</div>';
        return;
    }

    // Находим товар
    const products = getProducts();
    const product = products.find(p => p.id === productId);

    if (!product) {
        errorDiv.innerHTML = '<div class="alert alert-danger" role="alert">Ошибка: Выбранный товар не найден</div>';
        return;
    }

    // Вычисляем стоимость
    const totalCost = product.price * quantityNum;

    // Выводим результат
    resultDiv.innerHTML = `<div class="alert alert-success" role="alert">
        <strong>Товар:</strong> ${product.name}<br>
        <strong>Цена за единицу:</strong> ${product.price} руб.<br>
        <strong>Количество:</strong> ${quantityNum} шт.<br>
        <strong>Итого:</strong> ${totalCost} руб.
    </div>`;

    console.log("Расчет: товар=" + productId + ", количество=" + quantityNum + ", итого=" + totalCost);
}

// Инициализация при загрузке DOM
window.addEventListener("DOMContentLoaded", function (event) {
    console.log("DOM fully loaded and parsed");

    // Получаем элементы
    const calculateButton = document.getElementById("calculateBtn");
    const quantityInput = document.getElementById("quantity");

    // Назначаем обработчик на кнопку
    if (calculateButton) {
        calculateButton.addEventListener("click", function (event) {
            event.preventDefault();
            calculateCost();
        });
    }

    // Позволяем нажимать Enter в поле количества
    if (quantityInput) {
        quantityInput.addEventListener("keypress", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                calculateCost();
            }
        });
    }
});
