// ===== HOME PAGE JS =====

function renderHeroCards() {
  const hot = PRODUCTS.filter(p => p.badge === "hot").slice(0, 4);
  const container = document.getElementById("heroCards");
  if (!container) return;
  container.innerHTML = hot.map(p => `
    <div class="hero-card" onclick="location.href='shop.html?id=${p.id}'">
      <img class="hero-card-img" src="${p.image}" alt="${p.name}" onerror="this.style.display='none'">
      <div class="hero-card-name">${p.name.split(" ").slice(0,3).join(" ")}</div>
      <div class="hero-card-price">${formatPrice(p.price)}</div>
    </div>
  `).join("");
}

function renderCategoriesGrid() {
  const container = document.getElementById("categoriesGrid");
  if (!container) return;
  container.innerHTML = CATEGORIES.filter(c => c.id !== "all").map(cat => `
    <a href="shop.html?cat=${cat.id}" class="category-card">
      <span class="cat-icon">${cat.icon}</span>
      <div class="cat-name">${cat.name}</div>
      <div class="cat-count">${cat.count} items</div>
    </a>
  `).join("");
}

function renderFeaturedProducts() {
  const container = document.getElementById("featuredGrid");
  if (!container) return;
  const featured = [...PRODUCTS]
    .filter(p => p.badge === "hot" || p.rating >= 4.8)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  container.innerHTML = featured.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.07}s" onclick="location.href='productdetailpage.html?id=${p.id}'">
      ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge.toUpperCase()}</span>` : ""}
      <button class="product-wish ${wishlist.includes(p.id) ? "active" : ""}" data-id="${p.id}" onclick="event.stopPropagation();toggleWishlist(${p.id})">♡</button>
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" onerror="this.parentElement.innerHTML='<span style=font-size:3rem>${p.emoji}</span>'">
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="stars">${getStars(p.rating)}</span>
          <span class="rating-num">(${p.reviews})</span>
        </div>
        <div class="product-price-row">
          <div>
            <span class="product-price">${formatPrice(p.price)}</span>
            ${p.original ? `<span class="product-original">${formatPrice(p.original)}</span>` : ""}
          </div>
          <button class="add-to-cart" onclick="event.stopPropagation();handleAddToCart(this,${p.id})">Add +</button>
        </div>
      </div>
    </div>
  `).join("");
}

function handleAddToCart(btn, id) {
  addToCart(id);
  btn.classList.add("added");
  btn.textContent = "✓ Added";
  setTimeout(() => {
    btn.classList.remove("added");
    btn.textContent = "Add +";
  }, 1500);
}

function searchRedirect(query) {
  if (query.trim()) window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
}

function subscribeNewsletter() {
  const input = document.querySelector(".newsletter-input");
  if (input && input.value.includes("@")) {
    showToast("Subscribed! Welcome to LuxeMarket ✦", "success");
    input.value = "";
  } else {
    showToast("Please enter a valid email", "error");
  }
}

function toggleMobileMenu() {
  const m = document.getElementById("mobileMenu");
  const h = document.querySelector(".hamburger");
  const isOpen = m.style.display !== "none";
  m.style.display = isOpen ? "none" : "block";
  if (h) h.classList.toggle("open", !isOpen);
}

// INIT
document.addEventListener("DOMContentLoaded", () => {
  renderHeroCards();
  renderCategoriesGrid();
  renderFeaturedProducts();
});
