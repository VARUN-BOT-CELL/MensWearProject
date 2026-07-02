let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const subtotalBox = document.getElementById("subtotal");
const discountBox = document.getElementById("discount");
const totalBox = document.getElementById("total");

function displayCart() {
  cartItems.innerHTML = "";

  let subtotal = 0;

  cart.forEach((item, index) => {
    let quantity = item.quantity || 1;
    let itemTotal = Number(item.price) * quantity;

    subtotal += itemTotal;

    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}">

        <div>
          <h3>${item.name}</h3>
          <p>Size: M | Color: Black</p>
          <p class="price">₹${item.price}</p>
        </div>

        <div class="qty">
          <button onclick="decrease(${index})">−</button>
          <span>${quantity}</span>
          <button onclick="increase(${index})">+</button>
        </div>

        <div class="item-total">₹${itemTotal}</div>

        <button class="delete" onclick="removeItem(${index})">🗑</button>
      </div>
    `;
  });

  let discount = subtotal >= 999 ? Math.round(subtotal * 0.1) : 0;
  let total = subtotal - discount;

  subtotalBox.innerText = subtotal;
  discountBox.innerText = discount;
  totalBox.innerText = total;
}

window.increase = function(index) {
  cart[index].quantity = (cart[index].quantity || 1) + 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
};

window.decrease = function(index) {
  if ((cart[index].quantity || 1) > 1) {
    cart[index].quantity--;
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
};

window.removeItem = function(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
};

displayCart();