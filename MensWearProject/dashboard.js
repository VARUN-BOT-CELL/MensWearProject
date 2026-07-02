import { db } from "./firebase.js";
import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

async function loadDashboard() {

  const products = await getDocs(collection(db, "products"));
  const orders = await getDocs(collection(db, "orders"));

  document.getElementById("productCount").innerText = products.size;
  document.getElementById("orderCount").innerText = orders.size;

  // We are using Authentication, so for now we show the number of orders as a placeholder.
  // Later we'll create a "users" collection and count customers from there.
  document.getElementById("customerCount").innerText = orders.size;

  let revenue = 0;

  orders.forEach((orderDoc) => {
    const order = orderDoc.data();
    revenue += Number(order.total || 0);
  });

  document.getElementById("revenue").innerText = "₹" + revenue;
}

loadDashboard();