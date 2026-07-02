import { db, auth } from "./firebase.js";

import {
  collection,
  getDocs,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const ordersList = document.getElementById("ordersList");

onAuthStateChanged(auth, (user) => {
  if (!user || user.email !== "admin@menswear.com") {
    alert("Only admin can access orders");
    window.location.href = "login.html";
    return;
  }

  loadOrders();
});

async function loadOrders() {
  ordersList.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "orders"));

  if (querySnapshot.empty) {
    ordersList.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center;padding:30px;">
          No orders found
        </td>
      </tr>
    `;
    return;
  }

  querySnapshot.forEach((orderDoc) => {

    const order = orderDoc.data();

    ordersList.innerHTML += `
      <tr>
        <td>${order.customerName}</td>

        <td>${order.phone}</td>

        <td>₹${order.total}</td>

        <td>
          <span class="${order.status.toLowerCase()}">
            ${order.status}
          </span>
        </td>

        <td>${order.orderDate}</td>

        <td>
          <button
            class="accept-btn"
            onclick="updateStatus('${orderDoc.id}','Accepted')">
            Accept
          </button>

          <button
            class="deliver-btn"
            onclick="updateStatus('${orderDoc.id}','Delivered')">
            Deliver
          </button>
        </td>
      </tr>
    `;
  });
}

async function updateStatus(id, status) {
  try {
    await updateDoc(doc(db, "orders", id), {
      status: status
    });

    alert("Order status updated!");

    loadOrders();

  } catch (error) {
    console.error(error);
    alert("Failed to update order.");
  }
}

// Make function available to HTML buttons
window.updateStatus = updateStatus;