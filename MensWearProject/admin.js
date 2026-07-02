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
  doc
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

window.logout = function () {

  signOut(auth).then(() => {
    window.location.href = "login.html";
  });

};

form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
 const image = document.getElementById("image").value;
const stock = document.getElementById("stock").value;

await addDoc(collection(db, "products"), {
  name,
  price,
  image,
  stock
});

  alert("✅ Product Added Successfully");

  form.reset();

  loadProducts();

});

async function loadProducts() {

  productList.innerHTML = "";

  const snapshot = await getDocs(collection(db, "products"));

  snapshot.forEach((productDoc) => {

    const product = productDoc.data();

    productList.innerHTML += `

      <div class="product-row">

        <img src="${product.image}">

        <div>

          <h3>${product.name}</h3>

          <small>ID : ${productDoc.id}</small>

        </div>

        <h3>₹${product.price}</h3>

     <span class="${product.stock > 0 ? 'stock' : 'out-stock'}">
    ${product.stock > 0 ? product.stock + ' Items' : 'Out of Stock'}
</span>

        <div>

          <button class="edit"
          onclick="editProduct('${productDoc.id}',
          '${product.name}',
          '${product.price}',
          '${product.image}')">

          ✏ Edit

          </button>

          <button class="delete"
          onclick="deleteProduct('${productDoc.id}')">

          🗑 Delete

          </button>

        </div>

      </div>

    `;

  });

}

window.deleteProduct = async function (id) {

  if (!confirm("Delete this product?")) return;

  await deleteDoc(doc(db, "products", id));

  alert("Product Deleted");

  loadProducts();

};

window.editProduct = function (id, name, price, image) {

  document.getElementById("name").value = name;
  document.getElementById("price").value = price;
  document.getElementById("image").value = image;

  alert("Edit the values and click Add Product.\n\n(Next we'll make it save changes automatically.)");

};