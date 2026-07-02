import { db, auth } from "./firebase.js";

import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const myOrdersList = document.getElementById("myOrdersList");

onAuthStateChanged(auth, (user) => {

  if (!user) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  loadMyOrders(user.email);

});

async function loadMyOrders(email) {

  myOrdersList.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "orders"));

  let found = false;

  querySnapshot.forEach((doc) => {

    const order = doc.data();

    if (order.userEmail === email) {

      found = true;

      myOrdersList.innerHTML += `

      <div class="order-card">

        <div class="order-top">

          <div>
            <h2>${order.customerName}</h2>
            <p>📅 ${order.orderDate}</p>
          </div>

          <span class="status">
            ${order.status}
          </span>

        </div>

        <div class="order-info">

          <p><strong>Payment</strong><br>
          ${order.paymentMethod || "Cash on Delivery"}</p>

          <p><strong>Total Amount</strong><br>
          <span class="price">₹${order.total}</span></p>

          <p><strong>Shipping Address</strong><br>
          ${order.address}, ${order.city} - ${order.pincode}</p>

        </div>

        <div class="order-footer">

          <button class="track-btn">
            🚚 Track Order
          </button>

          <button class="invoice-btn">
            📄 Download Invoice
          </button>

        </div>

      </div>

      `;

    }

  });

  if (!found) {

    myOrdersList.innerHTML = `

      <div class="empty-orders">

        <img src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png" width="180">

        <h2>No Orders Yet</h2>

        <p>You haven't placed any orders.</p>

        <a href="index.html">
          <button class="shop-btn">
            Start Shopping
          </button>
        </a>

      </div>

    `;

  }

}