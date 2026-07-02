let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const wishlistItems = document.getElementById("wishlistItems");

function displayWishlist() {
  wishlistItems.innerHTML = "";

  wishlist.forEach((item, index) => {
    wishlistItems.innerHTML += `
      <div class="product">
        <img src="${item.image}">
        <h3>${item.name}</h3>
        <p class="price">₹${item.price}</p>
        <button onclick="removeWishlist(${index})">Remove</button>
      </div>
    `;
  });
}

window.removeWishlist = function(index) {
  wishlist.splice(index, 1);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  displayWishlist();
};

displayWishlist();