import { products } from './products.js';
import { setupComboBuilder, triggerToast, startDeliverySimulation } from './components.js';
import { initTheme } from './theme.js';

// Application State
let state = {
  cart: [],
  activeCategory: 'all',
  searchQuery: '',
  maxPrice: 200
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  loadCartFromStorage();
  initTheme();
  setupEventListeners();
  setupComboBuilder(addComboToCart);
  
  // Initial Catalog Render
  renderProducts();
  updateCartUI();
});

// Load cart state
function loadCartFromStorage() {
  const stored = localStorage.getItem('bac-cart');
  if (stored) {
    try {
      state.cart = JSON.parse(stored);
    } catch (e) {
      state.cart = [];
    }
  }
}

function saveCartToStorage() {
  localStorage.setItem('bac-cart', JSON.stringify(state.cart));
}

// Render Products Grid
function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const filtered = products.filter(product => {
    const matchesCategory = state.activeCategory === 'all' || product.category === state.activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(state.searchQuery.toLowerCase());
    const matchesPrice = product.price <= state.maxPrice;
    return matchesCategory && matchesSearch && matchesPrice;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full py-12 text-center text-gray-500">
        <span class="text-3xl mb-2 block">🍽️</span>
        <p class="font-medium text-sm">No munchies found matching your filters.</p>
        <button id="reset-filters-btn" class="mt-4 px-4 py-2 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white rounded-lg transition">
          Clear Filters
        </button>
      </div>
    `;
    document.getElementById('reset-filters-btn')?.addEventListener('click', resetFilters);
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <div class="glass-card rounded-2xl overflow-hidden p-5 flex flex-col justify-between relative group">
      <!-- Product Header -->
      <div class="flex items-start justify-between gap-4 mb-4">
        <div class="w-12 h-12 bg-white/[0.03] border border-white/5 rounded-xl flex items-center justify-center text-rose-500 transition-colors duration-300 group-hover:bg-rose-500/10 group-hover:text-rose-400">
          ${product.icon}
        </div>
        <div class="flex items-center gap-1 text-[10px] text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
          ★ ${product.rating} <span class="text-gray-500 font-normal">(${product.reviewsCount})</span>
        </div>
      </div>

      <!-- Product Meta -->
      <div class="flex-1">
        <h4 class="text-md font-bold text-white mb-1 tracking-tight group-hover:text-rose-400 transition-colors">${product.name}</h4>
        <p class="text-xs text-gray-400 line-clamp-2 mb-4 h-8">${product.description}</p>
      </div>

      <!-- Footer / Buy Action -->
      <div class="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
        <div class="flex flex-col">
          <span class="text-[10px] text-gray-500 font-semibold uppercase tracking-widest">Price</span>
          <span class="text-xl font-black text-white">₹${product.price}</span>
        </div>
        <button class="add-to-cart-btn px-4 py-2 bg-white/5 hover:bg-rose-500 hover:text-white border border-white/10 hover:border-rose-500 text-xs font-bold rounded-xl text-rose-400 transition duration-300 transform active:scale-95" data-id="${product.id}">
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');

  // Attach Add to Cart Listeners
  grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-id');
      const product = products.find(p => p.id === id);
      addToCart(product);
    });
  });
}

// Add Item to Cart
function addToCart(product) {
  const existing = state.cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({
      ...product,
      quantity: 1
    });
  }
  
  saveCartToStorage();
  updateCartUI();
  triggerToast(`Added ${product.name} to cart!`);
}

// Add Custom Combo bundle to Cart
function addComboToCart(comboItem) {
  state.cart.push(comboItem);
  saveCartToStorage();
  updateCartUI();
  triggerToast('Assembled & added custom Midnight Combo to cart! 🍔');
}

// Update Cart Drawer UI
function updateCartUI() {
  const cartList = document.getElementById('cart-items-list');
  const cartBadge = document.getElementById('cart-badge-count');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartDelivery = document.getElementById('cart-delivery');
  const cartTotal = document.getElementById('cart-total');
  const deliveryProgressMsg = document.getElementById('delivery-progress-msg');
  const deliveryProgressBar = document.getElementById('delivery-progress-bar');
  const checkoutBtn = document.getElementById('checkout-drawer-btn');

  // Count items
  const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartBadge) {
    cartBadge.innerText = totalCount;
    cartBadge.style.display = totalCount > 0 ? 'flex' : 'none';
  }

  if (!cartList) return;

  if (state.cart.length === 0) {
    cartList.innerHTML = `
      <div class="flex flex-col items-center justify-center h-[280px] text-center text-gray-500">
        <span class="text-4xl mb-2">🛒</span>
        <p class="font-bold text-sm text-white">Your Cart is Empty</p>
        <p class="text-xs text-gray-500 mt-1 max-w-[200px]">Add munchies or use the Combo Builder to fuel your night!</p>
      </div>
    `;
    if (cartSubtotal) cartSubtotal.innerText = '₹0';
    if (cartDelivery) cartDelivery.innerText = '₹0';
    if (cartTotal) cartTotal.innerText = '₹0';
    if (deliveryProgressMsg) deliveryProgressMsg.innerText = 'Add ₹200 for free delivery!';
    if (deliveryProgressBar) deliveryProgressBar.style.width = '0%';
    if (checkoutBtn) {
      checkoutBtn.disabled = true;
      checkoutBtn.classList.add('opacity-50', 'cursor-not-allowed');
    }
    return;
  }

  // Calculate pricing
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal >= 200 ? 0 : 40;
  const total = subtotal + deliveryFee;

  // Render items
  cartList.innerHTML = state.cart.map(item => `
    <div class="flex items-start gap-4 p-4 bg-white/[0.02] border border-white/5 rounded-xl mb-3 relative group">
      <div class="w-10 h-10 bg-white/[0.04] border border-white/5 rounded-lg flex items-center justify-center text-rose-400 shrink-0">
        ${item.icon}
      </div>
      <div class="flex-1 min-w-0">
        <h5 class="text-xs font-bold text-white truncate pr-6">${item.name}</h5>
        ${item.isCombo ? `
          <div class="text-[9px] text-rose-400 mt-0.5">
            ${item.items.map(subItem => subItem.name.split(' (')[0]).join(' + ')}
          </div>
        ` : `
          <p class="text-[10px] text-gray-500 mt-0.5">₹${item.price} each</p>
        `}
        <div class="flex items-center gap-3 mt-3">
          <div class="flex items-center border border-white/10 rounded-lg overflow-hidden bg-black/40">
            <button class="cart-qty-btn px-2 py-0.5 text-gray-400 hover:text-white hover:bg-white/5 transition" data-id="${item.id}" data-action="dec">-</button>
            <span class="px-2 text-xs font-bold text-white">${item.quantity}</span>
            <button class="cart-qty-btn px-2 py-0.5 text-gray-400 hover:text-white hover:bg-white/5 transition" data-id="${item.id}" data-action="inc">+</button>
          </div>
          <button class="cart-remove-btn text-[10px] text-gray-500 hover:text-rose-400 transition" data-id="${item.id}">Remove</button>
        </div>
      </div>
      <span class="text-xs font-black text-white shrink-0">₹${item.price * item.quantity}</span>
    </div>
  `).join('');

  // Update numbers
  if (cartSubtotal) cartSubtotal.innerText = `₹${subtotal}`;
  if (cartDelivery) cartDelivery.innerText = deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`;
  if (cartTotal) cartTotal.innerText = `₹${total}`;

  // Update delivery progress bar (Target ₹200)
  if (deliveryProgressMsg && deliveryProgressBar) {
    if (subtotal >= 200) {
      deliveryProgressMsg.innerHTML = `🎉 <span class="text-emerald-400 font-bold">Midnight Delivery is FREE!</span>`;
      deliveryProgressBar.style.width = '100%';
      deliveryProgressBar.className = 'h-full bg-emerald-500 transition-all duration-500';
    } else {
      const remaining = 200 - subtotal;
      deliveryProgressMsg.innerHTML = `Add <span class="text-white font-bold">₹${remaining}</span> more for free delivery!`;
      deliveryProgressBar.style.width = `${(subtotal / 200) * 100}%`;
      deliveryProgressBar.className = 'h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-500';
    }
  }

  // Enable Checkout button
  if (checkoutBtn) {
    checkoutBtn.disabled = false;
    checkoutBtn.classList.remove('opacity-50', 'cursor-not-allowed');
  }

  // Bind cart modifiers
  cartList.querySelectorAll('.cart-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const action = btn.getAttribute('data-action');
      updateCartQuantity(id, action);
    });
  });

  cartList.querySelectorAll('.cart-remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      removeFromCart(id);
    });
  });
}

function updateCartQuantity(id, action) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;

  if (action === 'inc') {
    item.quantity += 1;
  } else {
    item.quantity -= 1;
    if (item.quantity <= 0) {
      removeFromCart(id);
      return;
    }
  }

  saveCartToStorage();
  updateCartUI();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(item => item.id !== id);
  saveCartToStorage();
  updateCartUI();
}

// Reset Filters
function resetFilters() {
  state.activeCategory = 'all';
  state.searchQuery = '';
  state.maxPrice = 200;

  // Sync with UI elements
  document.querySelectorAll('.category-pill').forEach(pill => {
    pill.classList.toggle('active', pill.getAttribute('data-cat') === 'all');
  });

  const searchInput = document.getElementById('catalog-search-input');
  if (searchInput) searchInput.value = '';

  const rangeInput = document.getElementById('price-range-input');
  const rangeDisplay = document.getElementById('price-range-display');
  if (rangeInput && rangeDisplay) {
    rangeInput.value = 200;
    rangeDisplay.innerText = '₹200';
  }

  renderProducts();
}

// Set up UI event listeners
function setupEventListeners() {
  // Category Pill Filter
  document.querySelectorAll('.category-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.activeCategory = pill.getAttribute('data-cat');
      renderProducts();
    });
  });

  // Search Input
  const searchInput = document.getElementById('catalog-search-input');
  searchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderProducts();
  });

  // Price Range Filter
  const rangeInput = document.getElementById('price-range-input');
  const rangeDisplay = document.getElementById('price-range-display');
  if (rangeInput && rangeDisplay) {
    rangeInput.addEventListener('input', (e) => {
      state.maxPrice = Number(e.target.value);
      rangeDisplay.innerText = `₹${state.maxPrice}`;
      renderProducts();
    });
  }

  // Cart Drawer open/close
  const cartBtn = document.getElementById('header-cart-btn');
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const closeBtn = document.getElementById('close-drawer-btn');

  function openCart() {
    drawer?.classList.add('open');
    overlay?.classList.add('active');
  }

  function closeCart() {
    drawer?.classList.remove('open');
    overlay?.classList.remove('active');
  }

  cartBtn?.addEventListener('click', openCart);
  closeBtn?.addEventListener('click', closeCart);
  overlay?.addEventListener('click', closeCart);

  // Checkout button inside drawer -> triggers checkout modal
  const checkoutDrawerBtn = document.getElementById('checkout-drawer-btn');
  const checkoutModal = document.getElementById('checkout-modal');
  const closeCheckoutBtn = document.getElementById('close-checkout-btn');

  checkoutDrawerBtn?.addEventListener('click', () => {
    closeCart();
    checkoutModal?.classList.add('active');
    updateCheckoutSummary();
  });

  closeCheckoutBtn?.addEventListener('click', () => {
    checkoutModal?.classList.remove('active');
  });

  // Handle Checkout submission
  const checkoutForm = document.getElementById('checkout-form');
  checkoutForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    // Gather checkout details
    const name = document.getElementById('checkout-name').value;
    const address = document.getElementById('checkout-address').value;
    const phone = document.getElementById('checkout-phone').value;

    if (!name || !address || !phone) {
      alert('Please fill out all delivery fields.');
      return;
    }

    // Hide checkout modal
    checkoutModal?.classList.remove('active');

    // Show delivery simulation screen
    const trackingModal = document.getElementById('tracking-modal');
    trackingModal?.classList.add('active');

    const trackingRoot = document.getElementById('tracking-root');
    startDeliverySimulation(trackingRoot, () => {
      // Clear Cart
      state.cart = [];
      saveCartToStorage();
      updateCartUI();
      
      // Close simulation
      trackingModal?.classList.remove('active');
      triggerToast('Thank you! Enjoy your late-night munchies!');
    });
  });
}

// Update Checkout Summary inside checkout dialog
function updateCheckoutSummary() {
  const listEl = document.getElementById('checkout-items-summary');
  const totalEl = document.getElementById('checkout-total-bill');

  if (!listEl) return;

  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal >= 200 ? 0 : 40;
  const total = subtotal + deliveryFee;

  listEl.innerHTML = state.cart.map(item => `
    <div class="flex justify-between items-center text-xs py-1 border-b border-white/5">
      <span class="text-gray-400">${item.name} <strong class="text-white">x${item.quantity}</strong></span>
      <span class="text-white font-semibold">₹${item.price * item.quantity}</span>
    </div>
  `).join('');

  if (totalEl) {
    totalEl.innerHTML = `
      <div class="flex justify-between items-center text-xs text-gray-500 mb-1">
        <span>Subtotal</span>
        <span>₹${subtotal}</span>
      </div>
      <div class="flex justify-between items-center text-xs text-gray-500 mb-2">
        <span>Midnight Delivery Fee</span>
        <span>${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
      </div>
      <div class="flex justify-between items-center text-sm font-black border-t border-white/10 pt-2 text-white">
        <span>Grand Total</span>
        <span class="text-rose-500 text-base">₹${total}</span>
      </div>
    `;
  }
}
