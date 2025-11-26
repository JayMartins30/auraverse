const cartOverlay = document.getElementById("cartOverlay");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalElement = document.getElementById("cartTotal");
const closeCartBtn = document.getElementById("closeCart");
const checkoutBtn = document.getElementById("checkoutBtn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===== FUNCTIONS =====

// Open/close cart overlay
function toggleCart() {
  cartOverlay.classList.toggle("active");
}

// Add product to cart
function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  saveCart();
  renderCart();
}

// Remove an item
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
}

// Update localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Calculate total
function calculateTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// Render cart items
function renderCart() {
  if (!cartItemsContainer) return; // for safety
  
  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <p>₦${(item.price * item.quantity).toLocaleString()}</p>
        <div class="quantity-controls">
          <button class="decrease" data-id="${item.id}">-</button>
          <span>${item.quantity}</span>
          <button class="increase" data-id="${item.id}">+</button>
        </div>
      </div>
      <button class="remove" data-id="${item.id}">✕</button>
    </div>
  `).join('');

  cartTotalElement.textContent = `₦${calculateTotal().toLocaleString()}`;
}

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove")) {
    const id = Number(e.target.dataset.id);
    removeFromCart(id);
  }

  if (e.target.classList.contains("increase")) {
    const id = Number(e.target.dataset.id);
    const item = cart.find(i => i.id === id);
    item.quantity++;
    saveCart();
    renderCart();
  }

  if (e.target.classList.contains("decrease")) {
    const id = Number(e.target.dataset.id);
    const item = cart.find(i => i.id === id);
    if (item.quantity > 1) item.quantity--;
    else removeFromCart(id);
    saveCart();
    renderCart();
  }
});

closeCartBtn?.addEventListener("click", toggleCart);
checkoutBtn?.addEventListener("click", () => {
  alert("Proceeding to checkout...");
});

// Render existing cart on page load
renderCart();
