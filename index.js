const products = JSON.parse(localStorage.getItem("products"));
const list = document.getElementById("productList");

products.forEach(p => {
  list.innerHTML += `
    <div class="card">
      <img src="${p.image}">
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <a class="btn" href="product.html?id=${p.id}">View</a>
      </div>
    </div>
  `;
});
