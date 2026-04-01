
// Ініціалізація кошика з пам'яті браузера
let cart = JSON.parse(localStorage.getItem('beauty_cart')) || [];

// Функція оновлення лічильника на всіх сторінках
function updateCartBadge() {
    const badge = document.getElementById('cart-count');
    if (badge) {
        badge.textContent = cart.length;
    }
}

// Додавання товару
function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem('beauty_cart', JSON.stringify(cart));
    updateCartBadge();
    alert(`${name} додано до кошика!`);
}

// Відображення товарів у кошику (тільки для сторінки cart.html)
function displayCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
    
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Ваш кошик порожній</p>';
    } else {
        cart.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <span>${item.name}</span>
                <span>${item.price} грн</span>
            `;
            cartItemsContainer.appendChild(div);
            total += item.price;
        });
    }

    totalPriceElement.textContent = total;
}

// Очищення кошика
function clearCart() {
    cart = [];
    localStorage.removeItem('beauty_cart');
    updateCartBadge();
    displayCart();
}

// Викликаємо при завантаженні будь-якої сторінки
window.onload = function() {
    updateCartBadge();
    displayCart();
};