// ==============================
// SAMPLE MOBILE ACCESSORIES DATA
// ==============================
let products = [
    { id: 1, name: "Fast Charger 25W", price: 1299, stock: 45 },
    { id: 2, name: "Bluetooth Earbuds Z1", price: 2499, stock: 20 },
    { id: 3, name: "Silicon Phone Case", price: 499, stock: 100 },
    { id: 4, name: "Wireless Power Bank 10000mAh", price: 1999, stock: 30 },
    { id: 5, name: "USB-C Cable Nylon Braided", price: 699, stock: 75 }
];

// =================
// SAMPLE ORDERS DATA
// =================
let orders = [
    { orderId: "ORD001", productName: "Fast Charger 25W", amount: 1299, status: "Delivered" },
    { orderId: "ORD002", productName: "Bluetooth Earbuds Z1", amount: 2499, status: "Delivered" },
    { orderId: "ORD003", productName: "Silicon Phone Case", amount: 499, status: "Pending" },
    { orderId: "ORD004", productName: "Power Bank 10000mAh", amount: 1999, status: "Delivered" }
];

// =======================
// LOAD DASHBOARD ON START
// =======================
window.onload = () => {
    updateDashboard();
};

// ==================
// DASHBOARD CONTROLS
// ==================
function updateDashboard() {
    renderProducts();
    renderOrders();
    calculateStats();
}

// ==================
// RENDER PRODUCTS
// ==================
function renderProducts() {
    const list = document.getElementById('adminProductsList');
    list.innerHTML = products.map(p => `
        <tr>
            <td>#${p.id}</td>
            <td>${p.name}</td>
            <td>₹${p.price}</td>
            <td>${p.stock}</td>
            <td>
                <button onclick="deleteProduct(${p.id})"
                    style="color:red;border:none;background:none;cursor:pointer;">
                    Remove
                </button>
            </td>
        </tr>
    `).join('');
}

// =================
// RENDER ORDERS
// =================
function renderOrders() {
    const list = document.getElementById('adminOrdersList');
    list.innerHTML = orders.map(o => `
        <tr>
            <td>${o.orderId}</td>
            <td>${o.productName}</td>
            <td>₹${o.amount}</td>
            <td>
                <span style="color:${o.status === 'Delivered' ? 'green' : 'orange'}">
                    ${o.status}
                </span>
            </td>
        </tr>
    `).join('');
}

// =================
// CALCULATE STATS
// =================
function calculateStats() {
    document.getElementById('adminTotalProducts').innerText = products.length;
    document.getElementById('adminTotalOrders').innerText = orders.length;

    const totalRevenue = orders
        .filter(o => o.status === "Delivered")
        .reduce((sum, o) => sum + o.amount, 0);

    document.getElementById('adminRevenue').innerText = "₹" + totalRevenue;
}

// =====================
// TOGGLE ADD PRODUCT UI
// =====================
function toggleForm() {
    const form = document.getElementById('addProductForm');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

// =================
// TAB SWITCHING
// =================
function showTab(tabId, event) {
    document.querySelectorAll('.tab-content')
        .forEach(t => t.classList.remove('active'));

    document.querySelectorAll('.tab-btn')
        .forEach(b => b.classList.remove('active'));

    document.getElementById(tabId + 'Tab').classList.add('active');
    event.target.classList.add('active');
}

// ===================
// ADD NEW PRODUCT
// ===================
function addNewProduct(e) {
    e.preventDefault();

    const newProduct = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        name: document.getElementById('pName').value,
        price: parseInt(document.getElementById('pPrice').value),
        stock: parseInt(document.getElementById('pStock').value)
    };

    products.push(newProduct);
    updateDashboard();
    toggleForm();
    e.target.reset();
}

// =================
// DELETE PRODUCT
// =================
function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    updateDashboard();
}
