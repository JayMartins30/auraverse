function toggleMenu() {
  document.querySelector('nav').classList.toggle('active');
}
document.addEventListener("DOMContentLoaded", () => {


const cartOverlay = document.getElementById("cartOverlay");

function toggleCart() {
  cartOverlay.classList.toggle('active');
}

// ===== PRODUCTS =====
const clothes = [
  { id: 1, name: "Urban Hoodie", price: 25000, image: "images/male/hoodie.jpg", category: "male" },
  { id: 2, name: "Classic Denim Jacket", price: 30000, image: "images/male/denim.jpg", category: "male" },
  { id: 3, name: "Elegant Dress", price: 28000, image: "images/female/dress.jpg", category: "female" },
  { id: 4, name: "Casual Crop Top", price: 18000, image: "images/female/croptop.jpg", category: "female" },
  { id: 5, name: "Neutral Sweatshirt", price: 22000, image: "images/unisex/sweatshirt.jpg", category: "unisex" },
  { id: 6, name: "Everyday Joggers", price: 24000, image: "images/unisex/joggers.jpg", category: "unisex" },
  { id: 7, name: "Essential Tee", price: 5499, image: "images/clothing2.jpg", category: "male" },
  { id: 8, name: "Layered Denim Jacket", price: 8999, image: "images/clothing3.jpg", category: "male" },
  { id: 9, name: "Minimal Hoodie", price: 5999, image: "images/clothing4.jpg", category: "female" }
];

const productContainer = document.getElementById("clothing-products");
const buttons = document.querySelectorAll(".category-btn");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

let currentCategory = "all";
let filteredList = [...clothes];

function displayProducts(filteredProducts) {
  productContainer.innerHTML = filteredProducts.map(product => `
    <div class="product-card" data-name="${product.name.toLowerCase()}">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₦${product.price.toLocaleString()}</p>
      <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
    </div>
  `).join('');
}

// Default display
displayProducts(clothes);

// ===== CATEGORY FILTER =====
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    currentCategory = btn.getAttribute("data-category");
    filterProducts();
  });
});

// ===== SEARCH FILTER =====
function filterProducts() {
  const query = searchInput.value.toLowerCase();
  
  filteredList = clothes.filter(product => {
    const matchCategory = currentCategory === "all" || product.category === currentCategory;
    const matchSearch = product.name.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  sortProducts();
}

// ===== SORTING =====
function sortProducts() {
  const sortOption = sortSelect.value;

  let sorted = [...filteredList];
  switch (sortOption) {
    case "low-high":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "high-low":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "a-z":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "z-a":
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
  }

  displayProducts(sorted);
}

// ===== ADD TO CART =====
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-to-cart')) {
    const id = Number(e.target.dataset.id);
    const item = clothes.find(p => p.id === id);
    addToCart(item);
    toggleCart();
  }
});

// ===== HERO SLIDESHOW =====
let fashionIndex = 0;
const fashionSlides = document.querySelectorAll('.slides img');

function cycleFashionSlides() {
  fashionSlides.forEach(slide => slide.classList.remove('active'));
  fashionIndex = (fashionIndex + 1) % fashionSlides.length;
  fashionSlides[fashionIndex].classList.add('active');
}

if (fashionSlides.length > 0) {
  fashionSlides[0].classList.add('active');
  setInterval(cycleFashionSlides, 5000);
}
});
