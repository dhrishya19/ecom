// ==========================
// SAMPLE PRODUCT DATA
// ==========================
const sampleProducts = [
    {
        id: 1,
        name: "Premium Leather Phone Case",
        description: "Genuine leather case with card holder and magnetic closure",
        price: 699,
        image: "case1.jpg"
    },
    {
        id: 2,
        name: "Wireless Charging Stand",
        description: "Fast charging for all Qi-enabled devices with LED indicator",
        price: 1299,
        image: "wireless.jpg"
    },
    {
        id: 3,
        name: "Tempered Glass Screen Protector",
        description: "9H hardness, bubble-free installation, crystal clear",
        price: 299,
        image: "tempglass.jpg"
    },
    {
        id: 4,
        name: "Car Phone Mount",
        description: "360° rotation, dashboard & windshield compatible",
        price: 499,
        image: "alumni.jpg"
    },
    {
        id: 5,
        name: "Bluetooth Headphones",
        description: "Active noise cancellation, 30hr battery life",
        price: 2499,
        image: "bluetooth.jpg"
    },
    {
        id: 6,
        name: "Portable Power Bank",
        description: "20000mAh capacity, fast charge, dual USB ports",
        price: 1599,
        image: "powerbank.jpg"
    },
    {
        id: 7,
        name: "Phone Camera Lens Kit",
        description: "Wide angle, macro & fisheye lenses included",
        price: 899,
        image: "lenskit.jpg"
    },
    {
        id: 8,
        name: "Smartwatch Band",
        description: "Premium silicone, sweat-resistant, multiple colors",
        price: 399,
        image: "smartwatch.jpg"
    }
];

// ==========================
// NOTIFICATION SYSTEM
// ==========================
function showNotification(title, message, type = 'success') {
    const container = document.getElementById('notificationContainer');
    
    const notification = document.createElement('div');
    notification.className = `notification ${type === 'error' ? 'error' : ''}`;
    
    const icon = type === 'error' ? '❌' : '✅';
    
    notification.innerHTML = `
        <div class="notification-icon">${icon}</div>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    container.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// ==========================
// CART MANAGEMENT
// ==========================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize with sample data if cart is empty
if (cart.length === 0) {
    cart = [
        { ...sampleProducts[0], quantity: 1 },
        { ...sampleProducts[1], quantity: 2 },
        { ...sampleProducts[4], quantity: 1 }
    ];
    saveCart();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

function updateCartDisplay() {
    updateCartCount();
    renderCartItems();
    updateSummary();
}

function renderCartItems() {
    const container = document.getElementById('cartItemsContainer');
    const emptyCart = document.getElementById('emptyCart');
    
    if (!container || !emptyCart) return;
    
    if (cart.length === 0) {
        container.innerHTML = '';
        emptyCart.style.display = 'block';
        return;
    }
    
    emptyCart.style.display = 'none';
    container.innerHTML = cart.map((item, index) => `
        <div class="cart-item" style="animation-delay: ${index * 0.1}s">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/120?text=Product'">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-description">${item.description}</div>
                <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        🗑️ Remove
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    showNotification(
        'Cart Updated',
        `Quantity updated to ${item.quantity}`,
        'success'
    );
}

function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    
    showNotification(
        'Item Removed',
        `${item.name} removed from cart`,
        'error'
    );
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity++;
        showNotification(
            'Added to Cart',
            `${product.name} quantity increased to ${existingItem.quantity}`,
            'success'
        );
    } else {
        cart.push({ ...product, quantity: 1 });
        showNotification(
            'Added to Cart',
            `${product.name} added to your cart`,
            'success'
        );
    }
    
    saveCart();
}

function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = cart.length > 0 ? 49 : 0;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shipping + tax;
    
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement) subtotalElement.textContent = `₹${subtotal.toLocaleString()}`;
    if (shippingElement) shippingElement.textContent = `₹${shipping}`;
    if (taxElement) taxElement.textContent = `₹${tax.toLocaleString()}`;
    if (totalElement) totalElement.textContent = `₹${total.toLocaleString()}`;
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification(
            'Cart Empty',
            'Please add items to your cart first',
            'error'
        );
        return;
    }
    
    showNotification(
        'Processing...',
        'Redirecting to checkout page',
        'success'
    );
    
    setTimeout(() => {
        // Create order summary
        const orderSummary = {
            items: cart,
            subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            shipping: 49,
            tax: Math.round(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.18),
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 49 + Math.round(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.18),
            date: new Date().toLocaleDateString()
        };
        
        console.log('Order Summary:', orderSummary);
        alert(`Order Total: ₹${orderSummary.total.toLocaleString()}\n\nCheckout page will be implemented here!\n\nTotal items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}`);
    }, 1500);
}

// ==========================
// ADD SAMPLE PRODUCTS (for testing)
// ==========================
window.addSampleProduct = function(index) {
    if (sampleProducts[index]) {
        addToCart(sampleProducts[index]);
    }
};

// ==========================
// CLEAR CART (for testing)
// ==========================
window.clearCart = function() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        showNotification(
            'Cart Cleared',
            'All items removed from cart',
            'error'
        );
    }
};

// ==========================
// LOAD SAMPLE CART (for testing)
// ==========================
window.loadSampleCart = function() {
    cart = [
        { ...sampleProducts[0], quantity: 1 },
        { ...sampleProducts[1], quantity: 2 },
        { ...sampleProducts[4], quantity: 1 }
    ];
    saveCart();
    showNotification(
        'Sample Cart Loaded',
        '3 items added to cart',
        'success'
    );
};

// ==========================
// INITIALIZE ON PAGE LOAD
// ==========================
document.addEventListener('DOMContentLoaded', () => {
    updateCartDisplay();
    
    console.log('Cart System Initialized!');
    console.log('Available test functions:');
    console.log('- addSampleProduct(index) - Add product by index (0-7)');
    console.log('- clearCart() - Clear all items');
    console.log('- loadSampleCart() - Load sample cart with 3 items');
    console.log('Current cart:', cart);
});

// Make functions globally available
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.proceedToCheckout = proceedToCheckout;
window.addToCart = addToCart;