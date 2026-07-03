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

  const snapshot = await getDocs(collection(db, "orders"));

  let orders = [];

  snapshot.forEach((doc) => {
    const order = doc.data();

    if (order.userEmail === email) {
      orders.push({ id: doc.id, ...order });
    }
  });

  document.getElementById("totalOrders").innerText = orders.length;
  document.getElementById("deliveredOrders").innerText =
    orders.filter(o => o.status === "Delivered").length;
  document.getElementById("pendingOrders").innerText =
    orders.filter(o => o.status !== "Delivered").length;
  document.getElementById("totalSpent").innerText =
    orders.reduce((sum, o) => sum + Number(o.total || 0), 0);

  if (orders.length === 0) {
    myOrdersList.innerHTML = `
      <div class="empty">
        <h2>No Orders Yet</h2>
        <p>You have not placed any orders.</p>
        <a href="index.html"><button>Start Shopping</button></a>
      </div>
    `;
    return;
  }

  orders.forEach((order, index) => {
    const items = order.items || [];

    let itemHTML = items.map(item => `
      <div class="item">
        <img src="${item.image}">
        <div>
          <b>${item.name}</b><br>
          <small>Qty: ${item.quantity || 1}</small>
        </div>
        <b>₹${item.price}</b>
      </div>
    `).join("");

    const statusClass = (order.status || "Pending").toLowerCase();

    myOrdersList.innerHTML += `
      <div class="order-card">
        <div class="order-head">
          <span class="order-id">Order ID: #ORD-${String(index + 1).padStart(5, "0")}</span>
          <span class="status ${statusClass}">${order.status}</span>
        </div>

        <div class="order-body">
          <div class="info">
            <h3>${order.customerName}</h3>
            <p>📅 ${order.orderDate}</p>
            <p><b>Payment</b><br>${order.paymentMethod || "Cash on Delivery"}</p>
            <p><b>Total Amount</b><br><span class="price">₹${order.total}</span></p>
            <p><b>Shipping Address</b><br>${order.address}, ${order.city} - ${order.pincode}</p>

            <div class="actions">
              <button onclick="trackOrder()">🚚 Track Order</button>
              <button onclick="downloadInvoice()">📄 Invoice</button>
            </div>
          </div>

          <div class="items">
            <h3>Items (${items.length})</h3>
            ${itemHTML || "<p>No items found</p>"}
          </div>

          <div class="timeline">
            <h3>Order Status</h3>

            <div class="step done">
              <span class="dot">✓</span>
              <div><b>Order Placed</b><br><small>${order.orderDate}</small></div>
            </div>

            <div class="step ${["Accepted","Delivered"].includes(order.status) ? "done" : "active"}">
              <span class="dot">✓</span>
              <div><b>Order Accepted</b><br><small>${order.status === "Pending" ? "Waiting" : "Confirmed"}</small></div>
            </div>

            <div class="step ${order.status === "Delivered" ? "done" : ""}">
              <span class="dot">✓</span>
              <div><b>Delivered</b><br><small>${order.status === "Delivered" ? "Completed" : "Pending"}</small></div>
            </div>
          </div>
        </div>
      </div>
    `;
  });
}

window.trackOrder = function() {
  alert("Tracking feature coming soon!");
};

window.downloadInvoice = function() {
  alert("Invoice download coming soon!");
};