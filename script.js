// ==========================
// PRODUCTS DATA
// ==========================
const products = JSON.parse(localStorage.getItem("products")) || [
  {
    id: 1,
    name: "Silicone Case iPhone 14",
    price: 499,
    image: "assets/images/silicone.jpg",
    category: "Silicone",
    description: "Durable silicone case for iPhone 14"
  },
  {
    id: 2,
    name: "Leather Case Samsung S23",
    price: 699,
    image: "assets/images/leather.jpg",
    category: "Leather",
    description: "Premium leather case for Samsung S23"
  },
  {
    id: 3,
    name: "Hard Case OnePlus 11",
    price: 399,
    image: "assets/images/hard.jpg",
    category: "Hard Case",
    description: "Hard protective case for OnePlus 11"
  },
  {
    id: 4,
    name: "Trending Case Xiaomi 14",
    price: 450,
    image: "assets/images/trending.jpg",
    category: "Trending",
    description: "Latest trending case for Xiaomi 14"
  }
];

// ==========================
// GET PRODUCT ID FROM URL
// ==========================
const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

// ==========================
// FIND PRODUCT
// ==========================
const product = products.find(p => p.id === productId);
const container = document.getElementById("product-container");

// ==========================
// DISPLAY PRODUCT
// ==========================
if (!product) {
  container.innerHTML = `
    <p class="text-red-600 text-xl font-semibold">
      Product not found ❌
    </p>
  `;
} else {
  container.innerHTML = `
    <div class="flex flex-col md:flex-row gap-8">

      <img 
        src="${product.image}" 
        alt="${product.name}"
        class="w-full md:w-1/2 h-96 object-cover rounded shadow"
      >

      <div class="md:w-1/2">
        <h1 class="text-3xl font-bold mb-3">${product.name}</h1>
        <p class="text-gray-600 mb-4">${product.description}</p>
        <p class="text-2xl font-semibold mb-6">₹${product.price}</p>

        <button 
          onclick="addToCart(${product.id})"
          class="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      </div>

    </div>
  `;
}

// ==========================
// ADD TO CART
// ==========================
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id === id);

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`${product.name} added to cart 🛒`);
}
