const product = JSON.parse(localStorage.getItem("selectedProduct"));

const productImage = document.getElementById("productImage");
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productStock = document.getElementById("productStock");
const addCartBtn = document.getElementById("addCartBtn");
const buyNowBtn = document.getElementById("buyNowBtn");

if (!product) {
  window.location.href = "index.html";
}

const stock = Number(product.stock || 0);

productImage.src = product.image;
productName.innerText = product.name;
productPrice.innerText = "₹" + product.price;

productStock.innerText = stock > 0 ? `● ${stock} In Stock` : "Out of Stock";
productStock.className = stock > 0 ? "stock" : "out-stock";

if (stock <= 0) {
  addCartBtn.disabled = true;
  buyNowBtn.disabled = true;
  addCartBtn.innerText = "Out of Stock";
  buyNowBtn.innerText = "Out of Stock";
}

addCartBtn.onclick = function () {
  if (stock <= 0) {
    alert("This product is out of stock!");
    return;
  }

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart!");
};

buyNowBtn.onclick = function () {
  if (stock <= 0) {
    alert("This product is out of stock!");
    return;
  }

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  window.location.href = "cart.html";
};