// =============================================
// NEXTECH STORE - MAIN STORE LOGIC
// =============================================

// ---- STATE ----
let cart = JSON.parse(localStorage.getItem('nt_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('nt_wishlist') || '[]');
let currentFilter = { cat: 'all', brands: [], minPrice: 0, maxPrice: 5000, rating: 0, inStock: false, sort: 'default' };
let displayedCount = 8;
const PAGE_SIZE = 8;
let filteredProducts = [...PRODUCTS];
let currentProductModal = null;
let qtyInModal = 1;

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initSearch();
  initTheme();
  initCart();
  initWishlist();
  initProducts();
  initFlashDeals();
  initCountdown();
  initFilters();
  initCategoryCards();
  initScrollReveal();
  initCounterAnimation();
  initNewsletter();
  initBackToTop();
  updateBadges();
});

// ---- LOADER ----
function initLoader() {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 1800);
  document.body.style.overflow = 'hidden';
}

// ---- NAVBAR ----
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    document.getElementById('back-to-top').classList.toggle('visible', window.scrollY > 400);
  });

  document.getElementById('mobile-menu-btn').addEventListener('click', openMobileNav);
  document.getElementById('close-mobile').addEventListener('click', closeMobileNav);
  document.getElementById('overlay').addEventListener('click', () => { closeMobileNav(); closeSidebars(); });

  document.getElementById('cart-btn').addEventListener('click', toggleCart);
  document.getElementById('wishlist-btn').addEventListener('click', toggleWishlist);
  document.getElementById('close-cart').addEventListener('click', closeSidebars);
  document.getElementById('close-wishlist').addEventListener('click', closeSidebars);
  document.getElementById('back-to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Category nav
  document.querySelectorAll('.cat-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.cat-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      currentFilter.cat = link.dataset.cat;
      displayedCount = PAGE_SIZE;
      applyFilters();
      document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function openMobileNav() {
  document.getElementById('mobile-nav').classList.add('open');
  document.getElementById('overlay').classList.add('active');
}
function closeMobileNav() {
  document.getElementById('mobile-nav').classList.remove('open');
  document.getElementById('overlay').classList.remove('active');
}

// ---- SEARCH ----
function initSearch() {
  const input = document.getElementById('search-input');
  const dropdown = document.getElementById('search-dropdown');

  input.addEventListener('input', debounce(() => {
    const q = input.value.trim().toLowerCase();
    if (!q) { dropdown.classList.add('hidden'); return; }
    const results = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)).slice(0, 6);
    if (!results.length) { dropdown.innerHTML = '<div class="search-item"><div class="search-item-info"><strong>No results found</strong></div></div>'; dropdown.classList.remove('hidden'); return; }
    dropdown.innerHTML = results.map(p => `
      <div class="search-item" onclick="openProductModal(${p.id}); document.getElementById('search-dropdown').classList.add('hidden'); document.getElementById('search-input').value='';">
        <img src="${p.img}" alt="${p.name}"/>
        <div class="search-item-info">
          <strong>${p.name}</strong>
          <span>$${p.price.toLocaleString()}</span>
        </div>
      </div>
    `).join('');
    dropdown.classList.remove('hidden');
  }, 250));

  document.getElementById('search-btn').addEventListener('click', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) return;
    currentFilter.cat = 'all';
    filteredProducts = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
    displayedCount = PAGE_SIZE;
    renderProducts();
    dropdown.classList.add('hidden');
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') document.getElementById('search-btn').click(); });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-search')) dropdown.classList.add('hidden');
  });
}

// ---- THEME ----
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('nt_theme');
  if (saved === 'light') { document.body.classList.add('light-theme'); btn.innerHTML = '<i class="fas fa-sun"></i>'; }
  btn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-theme');
    btn.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('nt_theme', isLight ? 'light' : 'dark');
  });
}

// ---- PRODUCTS RENDERING ----
function initProducts() {
  filteredProducts = [...PRODUCTS];
  renderProducts();
  initSortFilter();
  document.getElementById('load-more-btn').addEventListener('click', loadMore);
  document.getElementById('grid-view').addEventListener('click', () => { document.getElementById('products-grid').classList.remove('list-mode'); setViewActive('grid'); });
  document.getElementById('list-view').addEventListener('click', () => { document.getElementById('products-grid').classList.add('list-mode'); setViewActive('list'); });
}

function setViewActive(v) {
  document.getElementById('grid-view').classList.toggle('active', v === 'grid');
  document.getElementById('list-view').classList.toggle('active', v === 'list');
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  const visible = filteredProducts.slice(0, displayedCount);
  document.getElementById('results-count').textContent = `Showing ${visible.length} of ${filteredProducts.length} products`;
  document.getElementById('load-more-btn').style.display = filteredProducts.length > displayedCount ? '' : 'none';

  if (!visible.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text2)"><i class="fas fa-search" style="font-size:3rem;margin-bottom:16px;display:block"></i>No products found. Try adjusting your filters.</div>';
    return;
  }

  grid.innerHTML = visible.map((p, i) => renderProductCard(p, i)).join('');
  grid.querySelectorAll('.product-card').forEach((c, i) => { c.style.animationDelay = `${i * 0.05}s`; });
  bindProductCardEvents();
}

function renderProductCard(p) {
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const wishlisted = wishlist.includes(p.id);
  const outOfStock = p.stock === 0;
  const badge = outOfStock ? 'Out of Stock' : p.badge;
  const badgeClass = outOfStock ? 'badge-out' : { 'New': 'badge-new', 'Sale': 'badge-sale', 'Hot': 'badge-hot' }[badge] || '';
  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img-wrap" onclick="openProductModal(${p.id})">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        <div class="product-badges">
          ${badge ? `<span class="badge-tag ${badgeClass}">${badge}</span>` : ''}
          ${discount > 0 && !outOfStock ? `<span class="badge-tag badge-sale">-${discount}%</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="action-btn wishlist-toggle ${wishlisted ? 'wishlisted' : ''}" data-id="${p.id}" title="Wishlist">
            <i class="${wishlisted ? 'fas' : 'far'} fa-heart"></i>
          </button>
          <button class="action-btn quick-view" data-id="${p.id}" title="Quick View"><i class="fas fa-eye"></i></button>
          <button class="action-btn" onclick="shareProduct(${p.id})" title="Share"><i class="fas fa-share-alt"></i></button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name" onclick="openProductModal(${p.id})">${p.name}</div>
        <div class="product-rating">
          <span class="stars">${starHTML(p.rating)}</span>
          <span class="rating-count">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price">
          <span class="price-current">$${p.price.toLocaleString()}</span>
          ${p.oldPrice ? `<span class="price-old">$${p.oldPrice.toLocaleString()}</span>` : ''}
          ${discount > 0 ? `<span class="price-save">Save $${(p.oldPrice - p.price).toLocaleString()}</span>` : ''}
        </div>
        <button class="btn-add-cart ${outOfStock ? 'out-of-stock' : ''}" data-id="${p.id}" ${outOfStock ? 'disabled' : ''}>
          <i class="fas fa-shopping-cart"></i> ${outOfStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  `;
}

function bindProductCardEvents() {
  document.querySelectorAll('.btn-add-cart:not(.out-of-stock)').forEach(btn => {
    btn.addEventListener('click', () => addToCart(+btn.dataset.id));
  });
  document.querySelectorAll('.wishlist-toggle').forEach(btn => {
    btn.addEventListener('click', () => toggleWishlistItem(+btn.dataset.id));
  });
  document.querySelectorAll('.quick-view').forEach(btn => {
    btn.addEventListener('click', () => openProductModal(+btn.dataset.id));
  });
}

function loadMore() {
  displayedCount += PAGE_SIZE;
  renderProducts();
}

function starHTML(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) html += '<i class="fas fa-star"></i>';
    else if (rating >= i - 0.5) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="far fa-star"></i>';
  }
  return html;
}

// ---- FILTERS ----
function initFilters() {
  const filterToggle = document.getElementById('filter-toggle');
  const sidebar = document.getElementById('filters-sidebar');

  filterToggle.addEventListener('click', () => {
    filterToggle.classList.toggle('active');
    if (window.innerWidth <= 1024) {
      sidebar.classList.toggle('mobile-open');
      document.getElementById('overlay').classList.toggle('active');
    } else {
      const layout = document.querySelector('.products-layout');
      sidebar.classList.toggle('hidden');
      layout.classList.toggle('no-sidebar');
    }
  });

  document.getElementById('apply-filters').addEventListener('click', () => {
    currentFilter.brands = [...document.querySelectorAll('#brand-filters input:checked')].map(i => i.value);
    currentFilter.minPrice = +document.getElementById('price-min').value;
    currentFilter.maxPrice = +document.getElementById('price-max').value;
    const ratingInput = document.querySelector('#rating-filters input:checked');
    currentFilter.rating = ratingInput ? +ratingInput.value : 0;
    currentFilter.inStock = document.getElementById('in-stock-filter').checked;
    displayedCount = PAGE_SIZE;
    applyFilters();
    if (window.innerWidth <= 1024) { sidebar.classList.remove('mobile-open'); document.getElementById('overlay').classList.remove('active'); }
    showToast('Filters applied', 'success');
  });

  document.getElementById('reset-filters').addEventListener('click', () => {
    document.querySelectorAll('#brand-filters input').forEach(i => i.checked = false);
    document.getElementById('price-min').value = 0;
    document.getElementById('price-max').value = 5000;
    document.getElementById('min-price').textContent = '0';
    document.getElementById('max-price').textContent = '5000';
    document.querySelector('#rating-filters input[value="0"]').checked = true;
    document.getElementById('in-stock-filter').checked = false;
    currentFilter = { ...currentFilter, brands: [], minPrice: 0, maxPrice: 5000, rating: 0, inStock: false };
    displayedCount = PAGE_SIZE;
    applyFilters();
    showToast('Filters reset', 'info');
  });

  document.getElementById('price-min').addEventListener('input', (e) => {
    let v = Math.min(+e.target.value, +document.getElementById('price-max').value - 50);
    e.target.value = v;
    document.getElementById('min-price').textContent = v;
  });
  document.getElementById('price-max').addEventListener('input', (e) => {
    let v = Math.max(+e.target.value, +document.getElementById('price-min').value + 50);
    e.target.value = v;
    document.getElementById('max-price').textContent = v;
  });
}

function initSortFilter() {
  document.getElementById('sort-select').addEventListener('change', (e) => {
    currentFilter.sort = e.target.value;
    applyFilters();
  });
}

function applyFilters() {
  let result = [...PRODUCTS];
  if (currentFilter.cat !== 'all') result = result.filter(p => p.category === currentFilter.cat);
  if (currentFilter.brands.length) result = result.filter(p => currentFilter.brands.includes(p.brand));
  result = result.filter(p => p.price >= currentFilter.minPrice && p.price <= currentFilter.maxPrice);
  if (currentFilter.rating > 0) result = result.filter(p => p.rating >= currentFilter.rating);
  if (currentFilter.inStock) result = result.filter(p => p.stock > 0);

  switch (currentFilter.sort) {
    case 'price-asc': result.sort((a, b) => a.price - b.price); break;
    case 'price-desc': result.sort((a, b) => b.price - a.price); break;
    case 'rating': result.sort((a, b) => b.rating - a.rating); break;
    case 'newest': result.sort((a, b) => b.id - a.id); break;
    case 'popular': result.sort((a, b) => b.reviews - a.reviews); break;
  }

  filteredProducts = result;
  renderProducts();
}

// ---- CATEGORY CARDS ----
function initCategoryCards() {
  document.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.cat || 'all';
      currentFilter.cat = cat;
      document.querySelectorAll('.cat-link').forEach(l => { l.classList.toggle('active', l.dataset.cat === cat); });
      displayedCount = PAGE_SIZE;
      applyFilters();
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// ---- FLASH DEALS ----
function initFlashDeals() {
  const container = document.getElementById('flash-products');
  container.innerHTML = FLASH_DEALS.map(p => `
    <div class="product-card">
      <div class="product-img-wrap" onclick="openProductModal(${p.id})" style="height:160px">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        <div class="product-badges"><span class="badge-tag badge-sale">Flash Deal</span></div>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name" onclick="openProductModal(${p.id})">${p.name}</div>
        <div class="product-rating"><span class="stars">${starHTML(p.rating)}</span></div>
        <div class="product-price">
          <span class="price-current">$${p.flashPrice.toLocaleString()}</span>
          <span class="price-old">$${p.price.toLocaleString()}</span>
        </div>
        <div class="progress-bar" style="margin-bottom:10px"><div class="progress-fill" style="width:${Math.floor(Math.random()*60)+20}%"></div></div>
        <button class="btn-add-cart" onclick="addToCart(${p.id}, ${p.flashPrice})"><i class="fas fa-shopping-cart"></i> Add to Cart</button>
      </div>
    </div>
  `).join('');
}

// ---- COUNTDOWN ----
function initCountdown() {
  const end = new Date();
  end.setHours(end.getHours() + 8, end.getMinutes() + 45, end.getSeconds() + 30);
  setInterval(() => {
    const diff = end - new Date();
    if (diff <= 0) return;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('hours').textContent = String(h).padStart(2, '0');
    document.getElementById('minutes').textContent = String(m).padStart(2, '0');
    document.getElementById('seconds').textContent = String(s).padStart(2, '0');
  }, 1000);
}

// ---- CART ----
function initCart() {
  renderCart();
}

function addToCart(id, customPrice = null) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const price = customPrice || product.price;
  const existing = cart.find(i => i.id === id);
  if (existing) { existing.qty++; }
  else { cart.push({ id, qty: 1, price }); }
  saveCart();
  updateBadges();
  renderCart();
  showToast(`${product.name.slice(0, 30)}... added to cart`, 'success');
  animateBadge('cart-count');
  openCartSidebar();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateBadges();
  renderCart();
}

function updateCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); updateBadges(); renderCart(); }
}

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const cartFooter = document.getElementById('cart-footer');
  document.getElementById('cart-item-count').textContent = cart.reduce((s, i) => s + i.qty, 0);

  if (!cart.length) {
    cartItems.innerHTML = `<div class="empty-cart"><i class="fas fa-shopping-cart"></i><p>Your cart is empty</p><button onclick="closeSidebars()">Start Shopping</button></div>`;
    cartFooter.style.display = 'none';
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img src="${p.img}" alt="${p.name}"/>
        <div class="cart-item-info">
          <h4>${p.name.slice(0, 40)}${p.name.length > 40 ? '...' : ''}</h4>
          <span>${p.brand}</span>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateCartQty(${item.id},-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="updateCartQty(${item.id},1)">+</button>
          </div>
        </div>
        <div class="cart-item-price">
          <strong>$${(item.price * item.qty).toLocaleString()}</strong>
          <button class="remove-btn" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    `;
  }).join('');
  cartFooter.style.display = '';

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cart-subtotal').textContent = `$${subtotal.toLocaleString()}`;
  document.getElementById('cart-total').textContent = `$${subtotal.toLocaleString()}`;

  // Promo apply
  document.getElementById('apply-promo').onclick = () => {
    const code = document.getElementById('promo-input').value.trim().toUpperCase();
    if (code === 'NEXTECH10') {
      const disc = subtotal * 0.1;
      document.getElementById('cart-total').textContent = `$${(subtotal - disc).toLocaleString()}`;
      showToast('10% discount applied!', 'success');
    } else {
      showToast('Invalid promo code', 'error');
    }
  };
}

function saveCart() { localStorage.setItem('nt_cart', JSON.stringify(cart)); }

// ---- WISHLIST ----
function initWishlist() { renderWishlist(); }

function toggleWishlistItem(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(i => i !== id);
    showToast('Removed from wishlist', 'info');
  } else {
    wishlist.push(id);
    showToast('Added to wishlist', 'success');
    animateBadge('wishlist-count');
  }
  localStorage.setItem('nt_wishlist', JSON.stringify(wishlist));
  updateBadges();
  renderWishlist();
  renderProducts(); // refresh heart icons
}

function renderWishlist() {
  const container = document.getElementById('wishlist-items');
  document.getElementById('wishlist-item-count').textContent = wishlist.length;
  if (!wishlist.length) {
    container.innerHTML = `<div class="empty-cart"><i class="fas fa-heart"></i><p>Your wishlist is empty</p></div>`;
    return;
  }
  container.innerHTML = wishlist.map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img src="${p.img}" alt="${p.name}"/>
        <div class="cart-item-info">
          <h4>${p.name.slice(0, 36)}...</h4>
          <span style="color:var(--accent)">$${p.price.toLocaleString()}</span>
          <div class="cart-item-controls">
            <button class="qty-btn" style="width:auto;padding:0 12px" onclick="addToCart(${p.id});toggleWishlistItem(${p.id})"><i class="fas fa-cart-plus"></i> Move to Cart</button>
          </div>
        </div>
        <div class="cart-item-price">
          <button class="remove-btn" onclick="toggleWishlistItem(${p.id})"><i class="fas fa-times"></i></button>
        </div>
      </div>
    `;
  }).join('');
}

// ---- SIDEBAR HELPERS ----
function toggleCart() { document.getElementById('cart-sidebar').classList.toggle('open'); document.getElementById('overlay').classList.toggle('active'); document.getElementById('wishlist-sidebar').classList.remove('open'); }
function toggleWishlist() { document.getElementById('wishlist-sidebar').classList.toggle('open'); document.getElementById('overlay').classList.toggle('active'); document.getElementById('cart-sidebar').classList.remove('open'); }
function openCartSidebar() { document.getElementById('cart-sidebar').classList.add('open'); document.getElementById('overlay').classList.add('active'); }
function closeSidebars() { document.getElementById('cart-sidebar').classList.remove('open'); document.getElementById('wishlist-sidebar').classList.remove('open'); document.getElementById('overlay').classList.remove('active'); }

// ---- PRODUCT MODAL ----
function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  currentProductModal = p;
  qtyInModal = 1;
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  document.getElementById('modal-content').innerHTML = `
    <div class="modal-product">
      <div class="modal-gallery">
        <div class="modal-main-img"><img id="modal-main-img" src="${p.img}" alt="${p.name}"/></div>
        <div class="modal-thumbs">
          ${p.imgs.map((img, i) => `<div class="modal-thumb ${i === 0 ? 'active' : ''}" onclick="setModalImg('${img}',this)"><img src="${img}" alt=""/></div>`).join('')}
        </div>
      </div>
      <div class="modal-info">
        <div class="product-brand">${p.brand}</div>
        <h1>${p.name}</h1>
        <div class="product-rating"><span class="stars">${starHTML(p.rating)}</span><span class="rating-count">${p.rating} (${p.reviews.toLocaleString()} reviews)</span></div>
        <div class="modal-price-row">
          <span class="modal-current">$${p.price.toLocaleString()}</span>
          ${p.oldPrice ? `<span class="modal-old">$${p.oldPrice.toLocaleString()}</span>` : ''}
          ${discount > 0 ? `<span class="modal-save">-${discount}% OFF</span>` : ''}
        </div>
        <p class="modal-desc">${p.desc}</p>
        <div class="modal-specs">
          ${Object.entries(p.specs).map(([k, v]) => `<div class="spec-item"><span>${k}</span><strong>${v}</strong></div>`).join('')}
        </div>
        <div class="qty-selector">
          <label>Qty:</label>
          <div class="qty-control">
            <button class="qty-ctrl-btn" onclick="changeModalQty(-1)">−</button>
            <span id="modal-qty">1</span>
            <button class="qty-ctrl-btn" onclick="changeModalQty(1)">+</button>
          </div>
          <span style="font-size:0.8rem;color:var(--text2)">${p.stock} in stock</span>
        </div>
        <div class="modal-actions">
          <button class="btn-primary" onclick="addToCart(${p.id});closeModal()">
            <i class="fas fa-shopping-cart"></i> Add to Cart
          </button>
          <button class="action-btn" onclick="toggleWishlistItem(${p.id})" title="Wishlist" style="width:48px;height:48px;border-radius:12px">
            <i class="${wishlist.includes(p.id) ? 'fas' : 'far'} fa-heart" style="color:${wishlist.includes(p.id) ? 'var(--danger)' : ''}"></i>
          </button>
          <button class="action-btn" onclick="shareProduct(${p.id})" title="Share" style="width:48px;height:48px;border-radius:12px">
            <i class="fas fa-share-alt"></i>
          </button>
        </div>
        <div style="margin-top:16px;padding:12px;background:var(--surface);border-radius:8px;font-size:0.8rem;color:var(--text2);display:flex;gap:16px;flex-wrap:wrap">
          <span><i class="fas fa-truck" style="color:var(--accent);margin-right:6px"></i>Free shipping</span>
          <span><i class="fas fa-shield-alt" style="color:var(--accent);margin-right:6px"></i>2-Year Warranty</span>
          <span><i class="fas fa-undo" style="color:var(--accent);margin-right:6px"></i>30-Day Returns</span>
        </div>
      </div>
    </div>
  `;
  document.getElementById('product-modal').classList.add('active');
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-close').onclick = closeModal;
  document.getElementById('product-modal').onclick = (e) => { if (e.target === document.getElementById('product-modal')) closeModal(); };
}

function setModalImg(src, el) {
  document.getElementById('modal-main-img').src = src;
  document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

function changeModalQty(delta) {
  if (!currentProductModal) return;
  qtyInModal = Math.max(1, Math.min(qtyInModal + delta, currentProductModal.stock || 10));
  document.getElementById('modal-qty').textContent = qtyInModal;
}

function closeModal() {
  document.getElementById('product-modal').classList.remove('active');
  document.body.style.overflow = '';
}

// ---- CHECKOUT ----
function openCheckout() {
  closeSidebars();
  buildReviewItems();
  document.getElementById('checkout-modal').classList.add('active');
  document.body.style.overflow = 'hidden';
  nextStep(1);
}

function closeCheckout() {
  document.getElementById('checkout-modal').classList.remove('active');
  document.body.style.overflow = '';
}

function buildReviewItems() {
  const container = document.getElementById('review-items');
  container.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    return `
      <div class="review-item">
        <img src="${p.img}" alt="${p.name}"/>
        <div class="review-item-info">
          <h4>${p.name.slice(0, 40)}...</h4>
          <span>Qty: ${item.qty}</span>
        </div>
        <strong>$${(item.price * item.qty).toLocaleString()}</strong>
      </div>
    `;
  }).join('');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('review-subtotal').textContent = `$${total.toLocaleString()}`;
  document.getElementById('review-total').textContent = `$${total.toLocaleString()}`;
}

function nextStep(n) {
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById(`step-${i}`);
    const stepEl = document.querySelector(`.step[data-step="${i}"]`);
    if (el) el.classList.toggle('hidden', i !== n);
    if (stepEl) { stepEl.classList.toggle('active', i === n); stepEl.classList.toggle('done', i < n); }
  }
  if (n === 3) buildReviewItems();
}

function placeOrder() {
  const orderId = '#NT-' + String(Math.floor(Math.random() * 90000) + 10000);
  document.getElementById('order-id').textContent = orderId;
  closeCheckout();
  document.getElementById('success-modal').classList.add('active');
  cart = [];
  saveCart();
  updateBadges();
  renderCart();
}

function closeSuccess() {
  document.getElementById('success-modal').classList.remove('active');
  document.body.style.overflow = '';
}

// ---- NEWSLETTER ----
function initNewsletter() {
  document.getElementById('newsletter-btn').addEventListener('click', () => {
    const email = document.getElementById('newsletter-email').value;
    if (!email || !email.includes('@')) { showToast('Please enter a valid email', 'error'); return; }
    showToast('🎉 Subscribed! Welcome to NexTech family', 'success');
    document.getElementById('newsletter-email').value = '';
  });
}

// ---- SHARE ----
function shareProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  if (navigator.share) {
    navigator.share({ title: p.name, text: `Check out ${p.name} on NexTech Store for $${p.price}!`, url: window.location.href });
  } else {
    navigator.clipboard.writeText(window.location.href);
    showToast('Link copied to clipboard!', 'success');
  }
}

// ---- UTILS ----
function updateBadges() {
  const cartTotal = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-count').textContent = cartTotal;
  document.getElementById('wishlist-count').textContent = wishlist.length;
}

function animateBadge(id) {
  const el = document.getElementById(id);
  el.classList.remove('cart-bounce');
  void el.offsetWidth;
  el.classList.add('cart-bounce');
}

function showToast(msg, type = 'info') {
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icons[type]}"></i><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('hiding'); setTimeout(() => toast.remove(), 300); }, 3000);
}

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

function scrollToProducts() { document.getElementById('products').scrollIntoView({ behavior: 'smooth' }); }
function openDeals() { document.getElementById('deals').scrollIntoView({ behavior: 'smooth' }); }

// ---- SCROLL REVEAL ----
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.why-card, .cat-card, .newsletter-inner').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// ---- COUNTER ANIMATION ----
function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = +e.target.dataset.target;
        let count = 0;
        const step = target / 60;
        const timer = setInterval(() => {
          count = Math.min(count + step, target);
          e.target.textContent = Math.floor(count).toLocaleString();
          if (count >= target) clearInterval(timer);
        }, 16);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

// ---- BACK TO TOP ----
function initBackToTop() {
  document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Expose globals for inline onclick
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQty = updateCartQty;
window.toggleWishlistItem = toggleWishlistItem;
window.openProductModal = openProductModal;
window.closeModal = closeModal;
window.openCheckout = openCheckout;
window.closeCheckout = closeCheckout;
window.placeOrder = placeOrder;
window.closeSuccess = closeSuccess;
window.closeSidebars = closeSidebars;
window.nextStep = nextStep;
window.changeModalQty = changeModalQty;
window.setModalImg = setModalImg;
window.scrollToProducts = scrollToProducts;
window.openDeals = openDeals;
window.shareProduct = shareProduct;