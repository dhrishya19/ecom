// ==========================
// SAMPLE USER DATA
// ==========================
if (!localStorage.getItem("user")) {
  const user = {
    name: "John Doe",
    email: "john@example.com",
    phone: "+91 98765 43210",
    memberSince: "January 2025"
  };
  localStorage.setItem("user", JSON.stringify(user));
}

// ==========================
// SAMPLE ORDERS DATA
// ==========================
if (!localStorage.getItem("orders")) {
  const orders = [
    {
      id: "ORD1001",
      date: "10 Feb 2025",
      items: 2,
      total: 1198,
      status: "Delivered"
    },
    {
      id: "ORD1002",
      date: "22 Feb 2025",
      items: 1,
      total: 499,
      status: "Shipped"
    }
  ];
  localStorage.setItem("orders", JSON.stringify(orders));
}

// ==========================
// SAMPLE CART DATA
// ==========================
const cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==========================
// LOAD DATA
// ==========================
const user = JSON.parse(localStorage.getItem("user"));
const orders = JSON.parse(localStorage.getItem("orders")) || [];

// ==========================
// USER INFO
// ==========================
document.getElementById("userName").textContent = `Welcome, ${user.name}`;
document.getElementById("accountName").textContent = user.name;
document.getElementById("accountEmail").textContent = user.email;
document.getElementById("accountPhone").textContent = user.phone;
document.getElementById("memberSince").textContent = user.memberSince;

// ==========================
// STATS
// ==========================
document.getElementById("totalOrders").textContent = orders.length;

const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
document.getElementById("totalSpent").textContent = `₹${totalSpent}`;

const cartItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
document.getElementById("cartItems").textContent = cartItems;
document.getElementById("cartCount").textContent = cartItems;

document.getElementById("wishlistItems").textContent = 1; // sample

// ==========================
// RECENT ORDERS
// ==========================
const recentOrdersEl = document.getElementById("recentOrders");

if (orders.length === 0) {
  recentOrdersEl.innerHTML = "<p>No orders yet</p>";
} else {
  orders.forEach(order => {
    recentOrdersEl.innerHTML += `
      <div class="order-item">
        <strong>${order.id}</strong>
        <p>${order.date} • ${order.items} item(s)</p>
        <p>₹${order.total} • <span>${order.status}</span></p>
      </div>
    `;
  });
}

// ==========================
// ACTIONS
// ==========================
function logout() {
  alert("Logged out successfully");
  // localStorage.clear(); // enable if needed
  location.href = "index.html";
}

function editProfile() {
  alert("Edit profile feature coming soon ✏️");
}

function trackOrder() {
  alert("Order tracking coming soon 📦");
}
