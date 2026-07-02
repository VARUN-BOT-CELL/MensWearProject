import { db, auth } from "./firebase.js";

import {
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const form = document.getElementById("checkoutForm");
const subtotalBox = document.getElementById("subtotal");
const totalBox = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let subtotal = cart.reduce((sum, item) => {
  return sum + Number(item.price) * (item.quantity || 1);
}, 0);

subtotalBox.innerText = subtotal;
totalBox.innerText = subtotal;

form.addEventListener("submit", async function(e) {
  e.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty!");
    window.location.href = "cart.html";
    return;
  }

  const order = {
    customerName: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    address: document.getElementById("address").value,
    city: document.getElementById("city").value,
    pincode: document.getElementById("pincode").value,
    items: cart,
    total: subtotal,
    paymentMethod: "Cash on Delivery",
    userEmail: auth.currentUser ? auth.currentUser.email : "Guest",
    orderDate: new Date().toLocaleString(),
    status: "Pending"
  };

  await addDoc(collection(db, "orders"), order);

  localStorage.removeItem("cart");

  alert("Order placed successfully!");

  window.location.href = "myorders.html";
});