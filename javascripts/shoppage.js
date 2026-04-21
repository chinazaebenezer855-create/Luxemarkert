// ===== SHOP PAGE JS =====
let currentPage = 1;
const PER_PAGE = 12;
let activeCategory = "all";
let activeBadge = "";
let currentView = "grid";
let filteredProducts = [...PRODUCTS];

function initShopPage() {
  // Read URL params
  const params = new URLSearchParams(window.location.search);
  if (params.get("cat")) activeCategory = params.get("cat");
  if (params.get("filter")) activeBadge = params.get("filter");
  if (params.get("search")) {
    const s = params.get("search");
    document.getElementById("navSearch").value = s;
  }

  renderSidebarCategories();
  applyFilters();

  // Live search
  document.getElementById("navSearch")?.addEventListener("input", (e) => {
    currentPage = 1;
    applyFilters();
  });
}

function renderSidebarCategories() {
  const container = document.getElementById("sidebarCategories");
  if (!container) return;
  container.innerHTML = CATEGORIES.map(cat => `
    <div class="cat-filter-item ${cat.id === activeCategory ? 'active' : ''}"
         onclick="setCategoryFilter('${cat.id}', this)">
      <span>${cat.icon} ${cat.name}</span>
      <span class="cat-filter-count">${cat.count}</span>
    </div>
  `).join("");
}

function setCategoryFilter(catId, el) {
  activeCategory = catId;
  document.querySelectorAll(".cat-filter-item").forEach(e => e.classList.remove("active"));
  el.classList.add("active");
  currentPage = 1;
  applyFilters();
}

function toggleBadge(btn, badge) {
  activeBadge = badge;
  document.querySelectorAll(".tag-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentPage = 1;
  applyFilters();
}

function applyFilters() {
  let products = [...PRODUCTS];
  const searchTerm = (document.getElementById("navSearch")?.value || "").toLowerCase().trim();
  const minPrice = parseFloat(document.getElementById("priceMin")?.value) || 0;
  const maxPrice = parseFloat(document.getElementById("priceMax")?.value) || Infinity;
  const minRating = parseFloat(document.querySelector('input[name="rating"]:checked')?.value || 0);
  const sortVal = document.getElementById("sortSelect")?.value || "default";

  // Category
  if (activeCategory !== "all") {
    products = products.filter(p => p.category === activeCategory);
  }

  // Badge
  if (activeBadge) {
    products = products.filter(p => p.badge === activeBadge);
  }

  // Search
  if (searchTerm) {
    products = products.filter(p =>
      p.name.toLowerCase().includes(searchTerm) ||
      p.category.toLowerCase().includes(searchTerm) ||
      (p.description || "").toLowerCase().includes(searchTerm)
    );
  }

  // Price
  products = products.filter(p => p.price >= minPrice && p.price <= maxPrice);

  // Rating
  if (minRating > 0) products = products.filter(p => p.rating >= minRating);

  // Sort
  switch (sortVal) {
    case "price-low": products.sort((a, b) => a.price - b.price); break;
    case "price-high": products.sort((a, b) => b.price - a.price); break;
    case "rating": products.sort((a, b) => b.rating - a.rating); break;
    case "reviews": products.sort((a, b) => b.reviews - a.reviews); break;
    case "name": products.sort((a, b) => a.name.localeCompare(b.name)); break;
  }

  filteredProducts = products;
  renderProducts();
  renderPagination();
}

function resetFilters() {
  activeCategory = "all";
  activeBadge = "";
  document.getElementById("priceMin").value = "";
  document.getElementById("priceMax").value = "";
  document.querySelectorAll('input[name="rating"]')[0].checked = true;
  document.getElementById("sortSelect").value = "default";
  document.getElementById("navSearch").value = "";
  document.querySelectorAll(".cat-filter-item").forEach((el, i) => el.classList.toggle("active", i === 0));
  document.querySelectorAll(".tag-btn").forEach((btn, i) => btn.classList.toggle("active", i === 0));
  currentPage = 1;
  applyFilters();
}

function renderProducts() {
  const container = document.getElementById("shopGrid");
  if (!container) return;
  const start = (currentPage - 1) * PER_PAGE;
  const end = start + PER_PAGE;
  const page = filteredProducts.slice(start, end);
  const searchTerm = document.getElementById("navSearch")?.value.toLowerCase() || "";

  document.getElementById("productCount").textContent =
    `Showing ${Math.min(filteredProducts.length, start+1)}–${Math.min(filteredProducts.length, end)} of ${filteredProducts.length} products`;

  if (page.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <span class="no-results-icon">🔍</span>
        <h3>No products found</h3>
        <p>Try adjusting your filters or search term</p>
        <button class="btn-primary" style="margin-top:20px;display:inline-flex" onclick="resetFilters()">Clear Filters</button>
      </div>`;
    return;
  }

  container.innerHTML = page.map((p, i) => {
    let name = p.name;
    if (searchTerm) {
      const re = new RegExp(`(${searchTerm})`, "gi");
      name = name.replace(re, '<mark class="highlight">$1</mark>');
    }
    return `
    <div class="product-card" style="animation-delay:${i * 0.05}s" onclick="location.href='productdetailpage.html?id=${p.id}'">
      ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge.toUpperCase()}</span>` : ""}
      <button class="product-wish ${wishlist.includes(p.id) ? "active" : ""}" data-id="${p.id}"
        onclick="event.stopPropagation();toggleWishlist(${p.id})">♡</button>
      <div class="product-image"><img src="${p.image}" alt="${p.name}" onerror="this.parentElement.innerHTML='<span style=font-size:3rem>${p.emoji}</span>'"></div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${name}</div>
        <div class="product-rating">
          <span class="stars">${getStars(p.rating)}</span>
          <span class="rating-num">${p.rating} (${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price-row">
          <div>
            <span class="product-price">${formatPrice(p.price)}</span>
            ${p.original ? `<span class="product-original">${formatPrice(p.original)}</span>` : ""}
          </div>
          <button class="add-to-cart" onclick="event.stopPropagation();handleAddBtn(this,${p.id})">Add +</button>
        </div>
      </div>
    </div>`;
  }).join("");
}

function renderPagination() {
  const container = document.getElementById("pagination");
  if (!container) return;
  const total = Math.ceil(filteredProducts.length / PER_PAGE);
  if (total <= 1) { container.innerHTML = ""; return; }

  let html = "";
  if (currentPage > 1) html += `<button class="page-btn" onclick="goPage(${currentPage-1})">← Prev</button>`;

  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - currentPage) <= 2) {
      html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goPage(${i})">${i}</button>`;
    } else if (Math.abs(i - currentPage) === 3) {
      html += `<button class="page-btn" disabled>…</button>`;
    }
  }
  if (currentPage < total) html += `<button class="page-btn" onclick="goPage(${currentPage+1})">Next →</button>`;
  container.innerHTML = html;
}

function goPage(page) {
  currentPage = page;
  renderProducts();
  renderPagination();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleAddBtn(btn, id) {
  addToCart(id);
  btn.classList.add("added");
  btn.textContent = "✓ Added";
  setTimeout(() => { btn.classList.remove("added"); btn.textContent = "Add +"; }, 1500);
}

function setView(type) {
  currentView = type;
  const grid = document.getElementById("shopGrid");
  const gBtn = document.getElementById("gridView");
  const lBtn = document.getElementById("listView");
  if (type === "list") {
    grid.classList.add("list-view");
    lBtn.classList.add("active");
    gBtn.classList.remove("active");
  } else {
    grid.classList.remove("list-view");
    gBtn.classList.add("active");
    lBtn.classList.remove("active");
  }
}

function toggleMobileMenu() {
  const m = document.getElementById("mobileMenu");
  const h = document.querySelector(".hamburger");
  const isOpen = m.style.display !== "none";
  m.style.display = isOpen ? "none" : "block";
  if (h) h.classList.toggle("open", !isOpen);
}

document.addEventListener("DOMContentLoaded", initShopPage);