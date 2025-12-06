// Product Data
const products = [
    {
        id: 1,
        name: "Худи Premium",
        category: "clothing",
        price: 20000,
        oldPrice: 25000,
        image: "Худи",
        badge: "sale",
        stats: {
            sales: 154,
            rating: 4.8,
            stock: 10
        },
        description: "Премиум худи из 100% хлопка с вышивкой HR. Ограниченная серия."
    },
    {
        id: 2,
        name: "Худи Classic",
        category: "clothing",
        price: 15000,
        image: "Худи",
        badge: "popular",
        stats: {
            sales: 289,
            rating: 4.5,
            stock: 25
        },
        description: "Классическое худи для повседневной носки. Удобный крой, качественный материал."
    },
    {
        id: 3,
        name: "Худи Limited",
        category: "limited",
        price: 35000,
        image: "Худи",
        badge: "new",
        stats: {
            sales: 42,
            rating: 5.0,
            stock: 5
        },
        description: "Эксклюзивное лимитированное издание. Только 100 штук по всему миру."
    },
    {
        id: 4,
        name: "Худи Sport",
        category: "clothing",
        price: 18000,
        oldPrice: 22000,
        image: "Худи",
        badge: "sale",
        stats: {
            sales: 97,
            rating: 4.3,
            stock: 15
        },
        description: "Спортивное худи для активного образа жизни. Дышащий материал."
    },
    {
        id: 5,
        name: "Кепка HR",
        category: "accessories",
        price: 5000,
        image: "Кепка",
        stats: {
            sales: 203,
            rating: 4.6,
            stock: 50
        },
        description: "Бейсболка с логотипом HR. Регулируемый размер."
    },
    {
        id: 6,
        name: "Рюкзак Pro",
        category: "accessories",
        price: 12000,
        image: "Рюкзак",
        badge: "new",
        stats: {
            sales: 76,
            rating: 4.9,
            stock: 8
        },
        description: "Профессиональный рюкзак с отделением для ноутбука и влагостойким покрытием."
    },
    {
        id: 7,
        name: "Футболка Basic",
        category: "clothing",
        price: 8000,
        oldPrice: 10000,
        image: "Футболка",
        badge: "sale",
        stats: {
            sales: 312,
            rating: 4.4,
            stock: 30
        },
        description: "Базовая футболка из 100% хлопка. Несколько цветов."
    },
    {
        id: 8,
        name: "Коллекционное худи",
        category: "limited",
        price: 45000,
        image: "Худи",
        badge: "popular",
        stats: {
            sales: 18,
            rating: 5.0,
            stock: 3
        },
        description: "Коллекционное издание с номерной гравировкой. В комплекте сертификат подлинности."
    }
];

// Cart State
let cart = [];
let userBalance = 9999;
const cartCountElement = document.getElementById('cartCount');
const cartItemsElement = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const cartModal = document.getElementById('cartModal');
const quickviewModal = document.getElementById('quickviewModal');
const userBalanceElement = document.getElementById('userBalance');
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const categoryButtons = document.querySelectorAll('.category-btn');
const notificationContainer = document.getElementById('notificationContainer');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCartCount();
    updateUserBalance();
    setupEventListeners();
    loadCartFromStorage();
});

// Load Products
function loadProducts(filteredProducts = products) {
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            ${product.badge ? `<div class="product-badge badge-${product.badge}">${getBadgeText(product.badge)}</div>` : ''}
            <div class="product-image" data-product="${product.image}"></div>
            <div class="product-info">
                <div class="product-header">
                    <div class="product-name">${product.name}</div>
                    <div class="product-price">
                        ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice} ₽</span>` : ''}
                        ${product.price} ₽
                    </div>
                </div>
                <div class="product-stats">
                    <span><i class="fas fa-shopping-cart"></i> ${product.stats.sales}</span>
                    <span><i class="fas fa-star"></i> ${product.stats.rating}</span>
                    <span><i class="fas fa-box"></i> ${product.stats.stock}</span>
                </div>
                <div class="product-actions">
                    <button class="btn-secondary" onclick="quickView(${product.id})">
                        <i class="fas fa-eye"></i> Быстрый просмотр
                    </button>
                    <button class="btn-primary" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> В корзину
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Get Badge Text
function getBadgeText(badge) {
    const badges = {
        'new': 'Новинка',
        'sale': 'Распродажа',
        'popular': 'Популярное'
    };
    return badges[badge] || badge;
}

// Filter Products
function filterProducts(category = 'all', search = '') {
    let filtered = products;
    
    // Filter by category
    if (category !== 'all') {
        filtered = filtered.filter(product => product.category === category);
    }
    
    // Filter by search
    if (search) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchLower) ||
            product.description.toLowerCase().includes(searchLower)
        );
    }
    
    // Sort products
    const sortValue = sortSelect.value;
    switch(sortValue) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'new':
            filtered.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
            break;
        case 'popular':
            filtered.sort((a, b) => b.stats.sales - a.stats.sales);
            break;
    }
    
    loadProducts(filtered);
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    updateCartModal();
    saveCartToStorage();
    showNotification(`${product.name} добавлен в корзину!`, 'success');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    updateCartModal();
    saveCartToStorage();
    showNotification('Товар удален из корзины', 'error');
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartCount();
        updateCartModal();
        saveCartToStorage();
    }
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElement.textContent = count;
    
    // Animation
    cartCountElement.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
    }, 300);
}

// Update Cart Modal
function updateCartModal() {
    if (!cartItemsElement) return;
    
    cartItemsElement.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsElement.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart" style="font-size: 48px; opacity: 0.3;"></i>
                <p>Корзина пуста</p>
            </div>
        `;
        cartTotalElement.textContent = '0 ₽';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.image.charAt(0)}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price} ₽ × ${item.quantity} = ${itemTotal} ₽</div>
            </div>
            <div class="cart-item-controls">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="cart-item-quantity">${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartItemsElement.appendChild(cartItem);
    });
    
    cartTotalElement.textContent = `${total} ₽`;
}

// Toggle Cart Modal
function toggleCart() {
    cartModal.classList.toggle('active');
    if (cartModal.classList.contains('active')) {
        updateCartModal();
    }
}

// Quick View
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const quickviewBody = document.getElementById('quickviewBody');
    quickviewBody.innerHTML = `
        <div class="quickview-content">
            <div class="quickview-grid">
                <div class="quickview-image">
                    <div class="product-image-large" data-product="${product.image}"></div>
                </div>
                <div class="quickview-details">
                    <h2>${product.name}</h2>
                    <div class="quickview-price">
                        ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ₽</span>` : ''}
                        <span class="current-price">${product.price} ₽</span>
                    </div>
                    <div class="quickview-description">
                        <p>${product.description}</p>
                    </div>
                    <div class="quickview-stats">
                        <div class="stat-item">
                            <i class="fas fa-shopping-cart"></i>
                            <span>Продано: ${product.stats.sales}</span>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-star"></i>
                            <span>Рейтинг: ${product.stats.rating}/5</span>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-box"></i>
                            <span>В наличии: ${product.stats.stock} шт.</span>
                        </div>
                    </div>
                    <div class="quickview-actions">
                        <button class="btn-secondary" onclick="closeQuickView()">
                            <i class="fas fa-times"></i> Закрыть
                        </button>
                        <button class="btn-primary" onclick="addToCart(${product.id}); closeQuickView();">
                            <i class="fas fa-cart-plus"></i> Добавить в корзину
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    quickviewModal.classList.add('active');
}

// Close Quick View
function closeQuickView() {
    quickviewModal.classList.remove('active');
}

// Clear Cart
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Очистить корзину?')) {
        cart = [];
        updateCartCount();
        updateCartModal();
        saveCartToStorage();
        showNotification('Корзина очищена', 'success');
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Корзина пуста', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (userBalance < total) {
        showNotification('Недостаточно средств', 'error');
        return;
    }
    
    if (confirm(`Оформить заказ на сумму ${total} ₽?`)) {
        userBalance -= total;
        updateUserBalance();
        
        // In a real app, you would send order to backend
        const orderId = 'ORD-' + Date.now();
        
        showNotification(`Заказ #${orderId} оформлен успешно!`, 'success');
        
        cart = [];
        updateCartCount();
        updateCartModal();
        saveCartToStorage();
        toggleCart();
    }
}

// Update User Balance
function updateUserBalance() {
    if (userBalanceElement) {
        userBalanceElement.textContent = userBalance;
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    notificationContainer.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Setup Event Listeners
function setupEventListeners() {
    // Search input
    searchInput.addEventListener('input', (e) => {
        const activeCategory = document.querySelector('.category-btn.active').dataset.category;
        filterProducts(activeCategory, e.target.value);
    });
    
    // Sort select
    sortSelect.addEventListener('change', () => {
        const activeCategory = document.querySelector('.category-btn.active').dataset.category;
        filterProducts(activeCategory, searchInput.value);
    });
    
    // Category buttons
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProducts(btn.dataset.category, searchInput.value);
        });
    });
    
    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            toggleCart();
        }
        if (e.target === quickviewModal) {
            closeQuickView();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeQuickView();
            if (cartModal.classList.contains('active')) {
                toggleCart();
            }
        }
        if (e.ctrlKey && e.key === 'b') {
            e.preventDefault();
            toggleCart();
        }
    });
}

// Local Storage
function saveCartToStorage() {
    localStorage.setItem('hr_cart', JSON.stringify(cart));
    localStorage.setItem('hr_balance', userBalance.toString());
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('hr_cart');
    const savedBalance = localStorage.getItem('hr_balance');
    
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
    
    if (savedBalance) {
        userBalance = parseInt(savedBalance);
        updateUserBalance();
    }
}

// Export functions for HTML
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.toggleCart = toggleCart;
window.clearCart = clearCart;
window.checkout = checkout;
window.quickView = quickView;
window.closeQuickView = closeQuickView;