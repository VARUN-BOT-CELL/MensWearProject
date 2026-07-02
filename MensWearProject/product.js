const product = JSON.parse(localStorage.getItem("selectedProduct"));

if (!product) {
  alert("No product selected!");
  window.location.href = "index.html";
}

document.getElementById("productImage").src = product.image;
document.getElementById("productName").innerText = product.name;
document.getElementById("productPrice").innerText = "₹" + product.price;

document.getElementById("addCartBtn").addEventListener("click", function () {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
});

document.getElementById("buyBtn").addEventListener("click", function () {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "cart.html";
});