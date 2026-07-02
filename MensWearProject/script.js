import { db, auth } from "./firebase.js";

import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
  signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const form = document.getElementById("productForm");
const productList = document.getElementById("productList");

if (form) {
  form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const image = document.getElementById("image").value;

    await addDoc(collection(db, "products"), {
      name,
      price,
      image
    });

    alert("Product Added Successfully!");
    form.reset();
    loadProducts();
  });
}

async function loadProducts() {
  if (!productList) return;

  productList.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "products"));

  querySnapshot.forEach((doc) => {
    const product = doc.data();

    productList.innerHTML += `
      <div class="product" data-category="${product.name}">
        <span class="badge">New</span>

        <img src="${product.image}" alt="${product.name}">

        <h3>${product.name}</h3>
        <p class="rating">⭐⭐⭐⭐☆</p>
        <p class="price">₹${product.price}</p>

        <button onclick='addToCart(${JSON.stringify(product)})'>Add To Cart</button>
        <button onclick='addToWishlist(${JSON.stringify(product)})'>❤️ Wishlist</button>
        <button onclick='viewProduct(${JSON.stringify(product)})'>View Details</button>
        <button onclick='buyNow(${JSON.stringify(product)})'>Buy Now</button>
      </div>
    `;
  });
}

loadProducts();

const searchBox = document.getElementById("searchBox");

if (searchBox) {
  searchBox.addEventListener("keyup", function () {
    const searchText = searchBox.value.toLowerCase();
    const products = document.querySelectorAll(".product");

    products.forEach((product) => {
      const name = product.querySelector("h3").innerText.toLowerCase();
      product.style.display = name.includes(searchText) ? "block" : "none";
    });
  });
}

window.filterProducts = function(category) {
  const products = document.querySelectorAll(".product");

  products.forEach((product) => {
    if (category === "all") {
      product.style.display = "block";
    } else {
      product.style.display =
        product.dataset.category.toLowerCase().includes(category.toLowerCase())
          ? "block"
          : "none";
    }
  });
};

window.addToCart = function(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Added to cart!");
};

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = document.getElementById("cartCount");

  if (cartCount) {
    cartCount.innerText = cart.length;
  }
}

updateCartCount();

window.buyNow = function(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "cart.html";
};

window.viewProduct = function(product) {
  localStorage.setItem("selectedProduct", JSON.stringify(product));
  window.location.href = "product.html";
};

window.addToWishlist = function(product) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  const exists = wishlist.some((item) => item.name === product.name);

  if (exists) {
    alert("This product is already in your wishlist!");
    return;
  }

  wishlist.push(product);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  alert("❤️ Added to Wishlist!");
};

window.logout = function() {
  signOut(auth).then(() => {
    alert("Logged out successfully");
    window.location.href = "login.html";
  });
}; 
const slides=document.querySelectorAll(".slide");
const next=document.querySelector(".next");
const prev=document.querySelector(".prev");

let index=0;

function showSlide(i){

    slides.forEach(slide=>slide.classList.remove("active"));

    slides[i].classList.add("active");
}

next.onclick=function(){

    index++;

    if(index>=slides.length)
        index=0;

    showSlide(index);
}

prev.onclick=function(){

    index--;

    if(index<0)
        index=slides.length-1;

    showSlide(index);
}

setInterval(()=>{

    index++;

    if(index>=slides.length)
        index=0;

    showSlide(index);

},4000);

