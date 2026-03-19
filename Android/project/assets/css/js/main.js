let cart = [];

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    updateCartCount();
}

function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(product);
    }

    saveCartToStorage();
    updateCartCount();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCartToStorage();
    updateCartPage();
    updateCartCount();
}

function updateQuantity(id, qty) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity = qty;
        if (qty <= 0) removeFromCart(id);
    }
    saveCartToStorage();
    updateCartPage();
}

function updateCartCount() {
    const count = cart.reduce((t, i) => t + i.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = count;
    });
}

function updateCartPage() {
    const container = document.querySelector('.cart-items');
    const subtotalEl = document.querySelector('.cart-subtotal');
    const totalEl = document.querySelector('.cart-total-amount');

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = "Cart is empty";
        subtotalEl.textContent = "$0.00";
        totalEl.textContent = "$0.00";
        return;
    }

    let html = '';
    let subtotal = 0;

    cart.forEach(item => {
        const total = item.price * item.quantity;
        subtotal += total;

        html += `
        <div class="d-flex justify-content-between align-items-center border p-2 mb-2">
            <img src="${item.image}" width="50">
            <div>${item.name}</div>
            <div>$${item.price}</div>
            <div>
                <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                ${item.quantity}
                <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
            </div>
            <div>$${total.toFixed(2)}</div>
            <button onclick="removeFromCart('${item.id}')">X</button>
        </div>
        `;
    });

    container.innerHTML = html;

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    const shipping = subtotal > 50 ? 0 : 10;
    totalEl.textContent = `$${(subtotal + shipping).toFixed(2)}`;
}

function handleContactSubmit(e) {
    e.preventDefault();
    alert("Message Sent!");
}

document.addEventListener('DOMContentLoaded', function () {
    loadCartFromStorage();
    updateCartPage();

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function () {
            const product = {
                id: this.dataset.id,
                name: this.dataset.name,
                price: parseFloat(this.dataset.price),
                image: this.dataset.image,
                quantity: 1
            };
            addToCart(product);
            alert("Added to cart!");
        });
    });

    const form = document.getElementById('contactForm');
    if (form) form.addEventListener('submit', handleContactSubmit);
});