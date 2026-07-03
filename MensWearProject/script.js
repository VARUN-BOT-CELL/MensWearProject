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
    const stock = document.getElementById("stock")
      ? Number(document.getElementById("stock").value)
      : 0;

    await addDoc(collection(db, "products"), {
      name,
      price,
      image,
      stock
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

  querySnapshot.forEach((productDoc) => {
    const product = productDoc.data();
    const stock = Number(product.stock || 0);

    productList.innerHTML += `
      <div class="product" data-category="${product.name}">
        <img src="${product.image}" alt="${product.name}">

        <h3>${product.name}</h3>

        <p class="price">₹${product.price}</p>

        <p class="${stock > 0 ? 'stock' : 'out-stock'}">
          ${stock > 0 ? `Only ${stock} Left` : "Out of Stock"}
        </p>

        <button
          ${stock <= 0 ? "disabled" : ""}
          onclick='addToCart(${JSON.stringify(product)})'>
          ${stock > 0 ? "Add To Cart" : "Out of Stock"}
        </button>

        <button onclick='viewProduct(${JSON.stringify(product)})'>
          View Details
        </button>

        <button
          ${stock <= 0 ? "disabled" : ""}
          onclick='buyNow(${JSON.stringify(product)})'>
          Buy Now
        </button>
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
      product.style.display = name.includes(searchText) ? "" : "none";
    });
  });
}

window.filterProducts = function(category) {
  const products = document.querySelectorAll(".product");

  products.forEach((product) => {
    if (category === "all") {
      product.style.display = "";
    } else {
      product.style.display =
        product.dataset.category.toLowerCase().includes(category.toLowerCase())
          ? ""
          : "none";
    }
  });
};

window.addToCart = function(product) {
  const stock = Number(product.stock || 0);

  if (stock <= 0) {
    alert("This product is out of stock!");
    return;
  }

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
  const stock = Number(product.stock || 0);

  if (stock <= 0) {
    alert("This product is out of stock!");
    return;
  }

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

/* HERO SLIDER */
const heroSlides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.querySelector(".nextBtn");
const prevBtn = document.querySelector(".prevBtn");

let current = 0;

function showHeroSlide(index) {
  if (heroSlides.length === 0) return;

  heroSlides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active-dot"));

  heroSlides[index].classList.add("active");

  if (dots[index]) {
    dots[index].classList.add("active-dot");
  }
}

if (heroSlides.length > 0 && nextBtn && prevBtn) {
  nextBtn.onclick = function() {
    current++;
    if (current >= heroSlides.length) current = 0;
    showHeroSlide(current);
  };

  prevBtn.onclick = function() {
    current--;
    if (current < 0) current = heroSlides.length - 1;
    showHeroSlide(current);
  };

  setInterval(function() {
    current++;
    if (current >= heroSlides.length) current = 0;
    showHeroSlide(current);
  }, 5000);

  dots.forEach((dot, index) => {
    dot.onclick = function() {
      current = index;
      showHeroSlide(current);
    };
  });
}