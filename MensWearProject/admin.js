import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const adminEmail = "admin@menswear.com";
const form = document.getElementById("productForm");
const productList = document.getElementById("productList");

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  if (user.email !== adminEmail) {
    alert("Only Admin Can Access This Page");
    window.location.href = "index.html";
    return;
  }

  loadProducts();
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  await addDoc(collection(db, "products"), {
    name: document.getElementById("name").value,
    price: document.getElementById("price").value,
    image: document.getElementById("image").value,
    stock: Number(document.getElementById("stock").value)
  });

  alert("Product Added Successfully");
  form.reset();
  loadProducts();
});

async function loadProducts() {
  productList.innerHTML = "";

  const snapshot = await getDocs(collection(db, "products"));

  snapshot.forEach((productDoc) => {
    const product = productDoc.data();
    const stock = Number(product.stock || 0);

    productList.innerHTML += `
      <div class="product-row">
        <img src="${product.image}">

        <div>
          <h3>${product.name}</h3>
          <small>ID : ${productDoc.id}</small>
        </div>

        <h3>₹${product.price}</h3>

        <div class="stock-box">
          <button onclick="decreaseStock('${productDoc.id}', ${stock})">−</button>
          <span>${stock}</span>
          <button onclick="increaseStock('${productDoc.id}', ${stock})">+</button>
        </div>

        <span class="${stock > 0 ? "stock" : "out-stock"}">
          ${stock > 0 ? stock + " Items Available" : "Out of Stock"}
        </span>

        <div class="actions">
          <button class="edit">✏ Edit</button>
          <button class="delete" onclick="deleteProduct('${productDoc.id}')">🗑 Delete</button>
        </div>
      </div>
    `;
  });
}

window.increaseStock = async function(id, stock) {
  await updateDoc(doc(db, "products", id), {
    stock: stock + 1
  });
  loadProducts();
};

window.decreaseStock = async function(id, stock) {
  if (stock <= 0) return;

  await updateDoc(doc(db, "products", id), {
    stock: stock - 1
  });
  loadProducts();
};

window.deleteProduct = async function(id) {
  if (!confirm("Delete this product?")) return;

  await deleteDoc(doc(db, "products", id));
  loadProducts();
};

window.logout = function() {
  signOut(auth).then(() => {
    window.location.href = "login.html";
  });
};