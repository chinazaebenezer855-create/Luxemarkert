// ===== PRODUCT PAGE JS =====
let productQty = 1;

function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    document.getElementById("productPage").innerHTML = `
      <div style="text-align:center;padding:100px 20px">
        <div style="font-size:3rem;margin-bottom:16px;color:var(--gold)">✦</div>
        <h2 style="font-family:'Cormorant Garamond',serif;font-weight:300;font-size:2rem">Product not found</h2>
        <a href="shop.html" class="btn-primary" style="display:inline-flex;margin-top:20px">Back to Shop</a>
      </div>`;
    return;
  }

  document.title = `${product.name} — LuxeMarket`;

  const discount = product.original
    ? Math.round((1 - product.price / product.original) * 100)
    : 0;

  const mainImgHTML = product.image
    ? `<img src="${product.image}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
    : '';

  document.getElementById("productPage").innerHTML = `
    <div class="product-detail">
      <div class="product-gallery">
        <div class="product-main-image" id="mainImage">
          ${mainImgHTML}
          <span style="font-size:6rem;display:${product.image ? 'none' : 'flex'}">${product.emoji}</span>
        </div>
        <div class="product-thumbs">
          <div class="product-thumb active" onclick="selectThumb(this, '${product.image}', false)">
            ${product.image ? `<img src="${product.image}" style="width:100%;height:100%;object-fit:cover;border-radius:2px;">` : product.emoji}
          </div>
          ${['📦','⭐','✨'].map((e, i) => `
            <div class="product-thumb" onclick="selectThumb(this, '${e}', true)">${e}</div>
          `).join("")}
        </div>
      </div>
      <div class="product-info-detail">
        <div class="product-breadcrumb">
          <a href="index.html">Home</a> / 
          <a href="shop.html?cat=${product.category}">${product.category}</a> / 
          <span>${product.name}</span>
        </div>
        ${product.badge ? `<span class="product-badge-detail ${product.badge}">${product.badge.toUpperCase()}</span>` : ""}
        <h1 class="product-title">${product.name}</h1>
        <div class="product-rating-detail">
          <span class="rating-stars-big">${getStars(product.rating)}</span>
          <span class="rating-score">${product.rating}</span>
          <span class="rating-reviews">(${product.reviews.toLocaleString()} reviews)</span>
          <span class="in-stock">✦ In Stock</span>
        </div>
        <div class="price-section">
          <div class="price-big">
            ${formatPrice(product.price)}
            ${product.original ? `<span class="price-old">${formatPrice(product.original)}</span>` : ""}
            ${discount > 0 ? `<span class="discount-badge">−${discount}%</span>` : ""}
          </div>
        </div>
        <p class="product-desc">${product.description || "Premium quality product with exceptional craftsmanship and attention to detail. Backed by our 30-day satisfaction guarantee."}</p>
        
        <div class="qty-section">
          <div class="qty-selector">
            <button onclick="changeQty(-1)">−</button>
            <span id="qtyDisplay">1</span>
            <button onclick="changeQty(1)">+</button>
          </div>
          <button class="add-to-cart-big" onclick="addProductToCart(${product.id})">
            Add to Cart
          </button>
          <button class="wishlist-btn-big ${wishlist.includes(product.id) ? 'active' : ''}" 
                  id="wishBtn" onclick="toggleWishlist(${product.id});this.classList.toggle('active')">♡</button>
        </div>
        
        <div style="display:flex;gap:12px;margin-bottom:24px;flex-wrap:wrap">
          <a href="checkoutpage.html" class="btn-secondary" onclick="addProductToCart(${product.id})" style="flex:1;min-width:160px;text-align:center;justify-content:center;display:flex;align-items:center">Buy Now →</a>
        </div>

        <div class="product-meta">
          <div class="meta-item">
            <div class="meta-label">Category</div>
            <div class="meta-value">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">SKU</div>
            <div class="meta-value">LM-${String(product.id).padStart(4,'0')}</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Rating</div>
            <div class="meta-value">${product.rating} / 5.0</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Delivery</div>
            <div class="meta-value">${product.price > 50000 ? "Complimentary" : "₦2,500"}</div>
          </div>
        </div>
      </div>
    </div>`;

  renderRelatedProducts(product);
}

function changeQty(delta) {
  productQty = Math.max(1, productQty + delta);
  document.getElementById("qtyDisplay").textContent = productQty;
}

function addProductToCart(id) {
  addToCart(id, productQty);
  openCart();
}

function selectThumb(el, src, isEmoji) {
  document.querySelectorAll(".product-thumb").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
  const mainImage = document.getElementById("mainImage");
  if (isEmoji) {
    mainImage.innerHTML = `<span style="font-size:6rem">${src}</span>`;
  } else {
    mainImage.innerHTML = `<img src="${src}" style="width:100%;height:100%;object-fit:cover;">`;
  }
}

function renderRelatedProducts(product) {
  const related = PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const container = document.getElementById("relatedGrid");
  if (!container) return;

  container.innerHTML = related.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.07}s" onclick="location.href='productdetailpage.html?id=${p.id}'">
      ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge.toUpperCase()}</span>` : ""}
      <button class="product-wish ${wishlist.includes(p.id) ? "active" : ""}" data-id="${p.id}"
        onclick="event.stopPropagation();toggleWishlist(${p.id})">♡</button>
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
          <span class="product-price">${formatPrice(p.price)}</span>
          <button class="add-to-cart" onclick="event.stopPropagation();addToCart(${p.id});this.textContent='✓';setTimeout(()=>this.textContent='Add +',1500)">Add +</button>
        </div>
      </div>
    </div>`).join("");
}

document.addEventListener("DOMContentLoaded", initProductPage);


// Mobile menu toggle
function toggleMobileMenu() {
  const m = document.getElementById("mobileMenu");
  const h = document.querySelector(".hamburger");
  const isOpen = m.style.display !== "none";
  m.style.display = isOpen ? "none" : "block";
  if (h) h.classList.toggle("open", !isOpen);
}
