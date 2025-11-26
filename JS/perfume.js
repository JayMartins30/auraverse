function toggleMenu() {
  document.querySelector('nav').classList.toggle('active');
}

function toggleCart() {
  cartOverlay.classList.toggle('active');
}

// Example perfume data
const perfumes = [
  {
    name: "Ethereal Bloom",
    desc: "Floral and fresh with notes of rose and jasmine.",
    price: "$59.99",
    img: "images/perfume1.jpg"
  },
  {
    name: "Midnight Velvet",
    desc: "A deep, woody scent with amber and musk undertones.",
    price: "$69.99",
    img: "images/perfume2.jpg"
  },
  {
    name: "Citrus Whisper",
    desc: "Lively and refreshing with lemon and bergamot notes.",
    price: "$49.99",
    img: "images/perfume3.jpg"
  },
  {
    name: "Golden Hour",
    desc: "Warm vanilla with soft caramel accents for lasting allure.",
    price: "$74.99",
    img: "images/perfume4.jpg"
  }
];

// Load products
const container = document.getElementById('perfume-products');
perfumes.forEach(p => {
  const card = document.createElement('div');
  card.classList.add('product-card');
  card.innerHTML = `
    <img src="${p.img}" alt="${p.name}">
    <div class="product-info">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <p class="price">${p.price}</p>
      <a href="#" class="btn add-cart" data-name="${p.name}" data-price=${p.price}" data-img=${p.img}">Add to Cart</a>
    </div>
  `;
  container.appendChild(card);
});

// Handle Add to Cart clicks
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-cart')) {
    e.preventDefault();
    const item = {
      name: e.target.dataset.name,
      price: e.target.dataset.price,
      img: e.target.dataset.img
    };
    addToCart(item);
    toggleCart();
  }
});

// ===== HERO SLIDESHOW =====
let slideIndex = 0;
const slides = document.querySelectorAll('.slides img');

function showSlides() {
  slides.forEach(slide => slide.classList.remove('active'));
  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add('active');
}

// Run slideshow every 5 seconds
if (slides.length > 0) {
  slides[0].classList.add('active');
  setInterval(showSlides, 5000);
}

