document.getElementById("calculate").addEventListener("click", function() {
    let product = document.getElementById("product").value;
    let quantity = document.getElementById("quantity").value;
    let result = document.getElementById("result");

    if (!/^[1-9]\d*$/.test(quantity)) {
        result.textContent = "Ошибка! Введите правильное количество";
        return;
    }

    let total = parseInt(product) * parseInt(quantity);

    result.textContent = "Стоимость заказа: " + total + " руб.";
});
