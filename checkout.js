// ===== GLOBAL STATE =====
let addresses = JSON.parse(localStorage.getItem('addresses')) || [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let selectedAddressId = null;
let selectedPayment = 'upi';
let editingAddressId = null;
let pincodeChecked = false;
let estimatedDeliveryDate = '';

// ===== PINCODE DATABASE (SIMULATED) =====
const pincodeData = {
    // Major cities with faster delivery
    '400001': { city: 'Mumbai', state: 'Maharashtra', days: 2 },
    '110001': { city: 'New Delhi', state: 'Delhi', days: 2 },
    '560001': { city: 'Bangalore', state: 'Karnataka', days: 3 },
    '700001': { city: 'Kolkata', state: 'West Bengal', days: 3 },
    '600001': { city: 'Chennai', state: 'Tamil Nadu', days: 3 },
    '500001': { city: 'Hyderabad', state: 'Telangana', days: 3 },
    '380001': { city: 'Ahmedabad', state: 'Gujarat', days: 3 },
    '411001': { city: 'Pune', state: 'Maharashtra', days: 2 },
    '800001': { city: 'Patna', state: 'Bihar', days: 4 },
    '302001': { city: 'Jaipur', state: 'Rajasthan', days: 3 },
};

// ===== INITIALIZATION =====
function init() {
    renderAddresses();
    renderOrderSummary();
    updateSummary();
    updatePlaceOrderButton();
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Check if cart is empty
    if (cart.length === 0) {
        showNotification('Cart is Empty', 'Please add items to cart before checkout', 'error', '⚠️');
        setTimeout(() => {
            window.location.href = 'cart.html';
        }, 2000);
    }

    // Auto-fill pincode if available in saved addresses
    if (addresses.length > 0) {
        const firstAddress = addresses[0];
        document.getElementById('pincodeInput').value = firstAddress.pincode;
    }
}

// ===== PINCODE CHECKER =====
function checkPincode() {
    const pincodeInput = document.getElementById('pincodeInput');
    const pincode = pincodeInput.value.trim();
    
    // Validation
    if (pincode.length !== 6 || !/^\d{6}$/.test(pincode)) {
        showNotification('Invalid PIN Code', 'Please enter a valid 6-digit PIN code', 'error', '⚠️');
        return;
    }

    // Simulate API call delay
    const btn = document.querySelector('.btn-check-pincode');
    btn.disabled = true;
    btn.textContent = 'Checking...';

    setTimeout(() => {
        const data = pincodeData[pincode];
        
        if (data) {
            // Calculate delivery date
            const deliveryDays = data.days;
            const deliveryDate = new Date();
            deliveryDate.setDate(deliveryDate.getDate() + deliveryDays);
            estimatedDeliveryDate = deliveryDate.toLocaleDateString('en-IN', { 
                weekday: 'short',
                day: 'numeric', 
                month: 'short', 
                year: 'numeric' 
            });

            // Show delivery estimate
            document.getElementById('deliveryDate').textContent = estimatedDeliveryDate;
            document.getElementById('deliveryEstimate').classList.add('show');
            
            pincodeChecked = true;
            updateProgressSteps();
            updatePlaceOrderButton();
            
            showNotification('Delivery Available', `We deliver to ${data.city} in ${deliveryDays} days`, 'success', '✓');
        } else {
            // For demo: accept any pincode with standard 5 days delivery
            const deliveryDate = new Date();
            deliveryDate.setDate(deliveryDate.getDate() + 5);
            estimatedDeliveryDate = deliveryDate.toLocaleDateString('en-IN', { 
                weekday: 'short',
                day: 'numeric', 
                month: 'short', 
                year: 'numeric' 
            });

            document.getElementById('deliveryDate').textContent = estimatedDeliveryDate;
            document.getElementById('deliveryEstimate').classList.add('show');
            
            pincodeChecked = true;
            updateProgressSteps();
            updatePlaceOrderButton();
            
            showNotification('Delivery Available', 'Standard delivery in 5-7 days', 'success', '✓');
        }

        btn.disabled = false;
        btn.textContent = 'Check';
    }, 800);
}

// ===== ADDRESS MANAGEMENT =====
function renderAddresses() {
    const container = document.getElementById('savedAddressesContainer');
    
    if (addresses.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = addresses.map(addr => `
        <div class="address-card ${addr.id === selectedAddressId ? 'selected' : ''}" onclick="selectAddress(${addr.id})">
            <span class="address-type">${addr.type}</span>
            <div class="address-name">${addr.name}</div>
            <div class="address-details">
                ${addr.addressLine}<br>
                ${addr.city}, ${addr.state} - ${addr.pincode}<br>
                📱 ${addr.phone}
            </div>
            <div class="address-actions">
                <button class="btn-edit" onclick="editAddress(${addr.id}, event)">
                    ✏️ Edit
                </button>
                <button class="btn-delete" onclick="deleteAddress(${addr.id}, event)">
                    🗑️ Delete
                </button>
            </div>
        </div>
    `).join('');
}

function selectAddress(id) {
    selectedAddressId = id;
    renderAddresses();
    updatePlaceOrderButton();
    updateProgressSteps();
    showNotification('Address Selected', 'Delivery address has been set', 'success', '✓');
}

function toggleAddressForm() {
    const formContainer = document.getElementById('addressFormContainer');
    const btn = document.getElementById('toggleFormBtn');
    
    if (formContainer.classList.contains('show')) {
        formContainer.classList.remove('show');
        btn.textContent = '+ Add New Address';
        editingAddressId = null;
        document.getElementById('addressForm').reset();
    } else {
        formContainer.classList.add('show');
        btn.textContent = '− Cancel';
    }
}

function editAddress(id, event) {
    event.stopPropagation();
    editingAddressId = id;
    const address = addresses.find(a => a.id === id);
    
    document.getElementById('addressId').value = id;
    document.getElementById('addressType').value = address.type;
    document.getElementById('fullName').value = address.name;
    document.getElementById('phone').value = address.phone;
    document.getElementById('addressLine').value = address.addressLine;
    document.getElementById('city').value = address.city;
    document.getElementById('state').value = address.state;
    document.getElementById('pincode').value = address.pincode;
    document.getElementById('saveAddress').checked = true;
    
    document.getElementById('addressFormContainer').classList.add('show');
    document.getElementById('toggleFormBtn').textContent = '− Cancel';
    document.getElementById('formSubmitText').textContent = 'Update Address';
}

function deleteAddress(id, event) {
    event.stopPropagation();
    if (confirm('Are you sure you want to delete this address?')) {
        addresses = addresses.filter(a => a.id !== id);
        if (selectedAddressId === id) selectedAddressId = null;
        localStorage.setItem('addresses', JSON.stringify(addresses));
        renderAddresses();
        updatePlaceOrderButton();
        showNotification('Address Deleted', 'Address removed successfully', 'error', '🗑️');
    }
}

// ===== ADDRESS FORM SUBMISSION =====
function setupAddressForm() {
    document.getElementById('addressForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const saveAddress = document.getElementById('saveAddress').checked;
        
        const addressData = {
            id: editingAddressId || Date.now(),
            type: document.getElementById('addressType').value,
            name: document.getElementById('fullName').value,
            phone: document.getElementById('phone').value,
            addressLine: document.getElementById('addressLine').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            pincode: document.getElementById('pincode').value
        };

        if (saveAddress) {
            if (editingAddressId) {
                const index = addresses.findIndex(a => a.id === editingAddressId);
                addresses[index] = addressData;
                showNotification('Address Updated', 'Your address has been updated and saved', 'success', '✓');
            } else {
                addresses.push(addressData);
                showNotification('Address Saved', 'New address added to your account', 'success', '✓');
            }
            localStorage.setItem('addresses', JSON.stringify(addresses));
        } else {
            // Use address for this order only (still select it but don't save)
            if (!editingAddressId) {
                addresses.push(addressData);
            }
            showNotification('Address Set', 'Address will be used for this order only', 'success', '✓');
        }

        selectedAddressId = addressData.id;
        renderAddresses();
        updatePlaceOrderButton();
        updateProgressSteps();
        toggleAddressForm();
        this.reset();
        editingAddressId = null;
        document.getElementById('formSubmitText').textContent = 'Add Address';
    });
}

// ===== PAYMENT SELECTION =====
function selectPayment(method) {
    selectedPayment = method;
    document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    updateProgressSteps();
    updatePlaceOrderButton();
}

// ===== PROGRESS STEPS =====
function updateProgressSteps() {
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
    const progressLine = document.getElementById('progressLine');
    
    // Step 1: Pincode checked
    if (pincodeChecked) {
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.add('active');
        progressLine.style.width = '66.66%';
    }
    
    // Step 2: Address selected
    if (selectedAddressId) {
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.add('active');
        progressLine.style.width = '100%';
    }
}

// ===== ORDER SUMMARY =====
function renderOrderSummary() {
    const container = document.getElementById('summaryItems');
    
    container.innerHTML = cart.map(item => `
        <div class="summary-item">
            <div class="item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/60?text=${encodeURIComponent(item.name)}'">
            </div>
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-quantity">Qty: ${item.quantity}</div>
                <div class="item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</div>
            </div>
        </div>
    `).join('');
}

function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 499 ? 0 : 49;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shipping + tax;

    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('shipping').textContent = shipping > 0 ? `₹${shipping}` : 'FREE';
    document.getElementById('tax').textContent = `₹${tax.toLocaleString('en-IN')}`;
    document.getElementById('total').textContent = `₹${total.toLocaleString('en-IN')}`;
}

// ===== PLACE ORDER =====
function updatePlaceOrderButton() {
    const btn = document.getElementById('placeOrderBtn');
    if (pincodeChecked && selectedAddressId && selectedPayment) {
        btn.disabled = false;
    } else {
        btn.disabled = true;
    }
}

function placeOrder() {
    if (!pincodeChecked) {
        showNotification('Check Delivery', 'Please check delivery availability first', 'warning', '⚠️');
        return;
    }

    if (!selectedAddressId) {
        showNotification('Select Address', 'Please select or add a delivery address', 'warning', '⚠️');
        return;
    }

    if (!selectedPayment) {
        showNotification('Select Payment', 'Please select a payment method', 'warning', '⚠️');
        return;
    }

    const btn = document.getElementById('placeOrderBtn');
    const btnText = btn.querySelector('.btn-text');
    
    // Start processing
    btn.classList.add('processing');
    btn.disabled = true;
    btnText.textContent = 'Processing...';

    // Simulate payment processing
    setTimeout(() => {
        btnText.textContent = 'Validating Payment...';
        
        setTimeout(() => {
            btnText.textContent = 'Confirming Order...';
            
            setTimeout(() => {
                // Create order
                const address = addresses.find(a => a.id === selectedAddressId);
                const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                const shipping = subtotal >= 499 ? 0 : 49;
                const tax = Math.round(subtotal * 0.18);
                const total = subtotal + shipping + tax;
                const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

                const order = {
                    id: `SE${Date.now()}`,
                    date: new Date().toLocaleDateString('en-IN', { 
                        day: '2-digit', 
                        month: 'short', 
                        year: 'numeric' 
                    }),
                    items: cart.map(item => ({
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price,
                        image: item.image
                    })),
                    totalItems: totalItems,
                    address: address,
                    payment: getPaymentDisplayName(selectedPayment),
                    subtotal: subtotal,
                    shipping: shipping,
                    tax: tax,
                    total: total,
                    status: 'Confirmed',
                    estimatedDelivery: estimatedDeliveryDate || 'Within 7 days'
                };

                // Save order
                let orders = JSON.parse(localStorage.getItem('orders')) || [];
                orders.unshift(order);
                localStorage.setItem('orders', JSON.stringify(orders));

                // Success state
                btn.classList.remove('processing');
                btn.classList.add('success');
                btnText.textContent = '✓ Order Placed!';

                // Show success modal
                setTimeout(() => {
                    document.getElementById('successOrderId').textContent = '#' + order.id;
                    document.getElementById('successPayment').textContent = order.payment;
                    document.getElementById('successItems').textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
                    document.getElementById('successDelivery').textContent = order.estimatedDelivery;
                    document.getElementById('successTotal').textContent = `₹${total.toLocaleString('en-IN')}`;
                    
                    document.getElementById('successModal').classList.add('active');
                    
                    // Clear cart
                    localStorage.removeItem('cart');
                    cart = [];
                }, 800);

            }, 1000);
        }, 800);
    }, 800);
}

function getPaymentDisplayName(method) {
    const names = {
        'cod': 'Cash on Delivery',
        'upi': 'UPI Payment',
        'card': 'Credit/Debit Card',
        'netbanking': 'Net Banking',
        'wallet': 'Digital Wallet'
    };
    return names[method] || method;
}

// ===== SUCCESS MODAL ACTIONS =====
function trackOrder() {
    showNotification('Tracking Order', 'Redirecting to order tracking...', 'success', '📦');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

function continueShopping() {
    window.location.href = 'index.html#products';
}

// ===== NOTIFICATIONS =====
function showNotification(title, message, type = 'success', icon = '✓') {
    const toast = document.getElementById('notification-toast');
    const toastTitle = document.getElementById('notification-title');
    const toastMessage = document.getElementById('notification-message');
    const toastIcon = toast.querySelector('.notification-icon');

    toastTitle.textContent = title;
    toastMessage.textContent = message;
    toastIcon.textContent = icon;

    toast.className = 'notification-toast';
    toastIcon.className = 'notification-icon';

    if (type === 'error') {
        toast.classList.add('error');
        toastIcon.classList.add('error');
    } else if (type === 'warning') {
        toast.classList.add('warning');
        toastIcon.classList.add('warning');
    } else {
        toastIcon.classList.add('success');
    }

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== INPUT VALIDATION =====
function setupInputValidation() {
    // Pincode input validation
    document.getElementById('pincodeInput').addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9]/g, '');
    });

    document.getElementById('pincode').addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9]/g, '');
    });

    document.getElementById('phone').addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9+\s-]/g, '');
    });

    // Allow Enter key to check pincode
    document.getElementById('pincodeInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkPincode();
        }
    });
}

// ===== INITIALIZE ON LOAD =====
window.onload = function() {
    init();
    setupAddressForm();
    setupInputValidation();
};