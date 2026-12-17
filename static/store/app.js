const sectionsContainer = document.getElementById("sectionsContainer");
const cartCountEl = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

const ordersCountEl = document.getElementById("ordersCount");
const ordersListEl = document.getElementById("ordersList");
const ordersTotalValueEl = document.getElementById("ordersTotalValue");
const ordersDrawer = document.getElementById("ordersDrawer");
const ordersOverlay = document.getElementById("ordersOverlay");

const shoprStage = document.getElementById("shoprStage");
const shoprBackdrop = document.getElementById("shoprBackdrop");
const fallingItemImg = document.getElementById("fallingItemImg");
const shoprItemTitle = document.getElementById("shoprItemTitle");
const shoprItemPrice = document.getElementById("shoprItemPrice");
const bagDropCount = document.getElementById("bagDropCount");

const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");
const toastEl = document.getElementById("toast");

let cart = [];
let aliHaiderOrders = [];
let toastTimer = null;

function formatPKR(value) {
  return "PKR " + value.toLocaleString("en-PK");
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function getAllProducts() {
  return STORE_SECTIONS.flatMap((section) => section.items);
}

function openOrdersDrawer() {
  ordersDrawer.classList.add("open");
  ordersOverlay.classList.add("open");
}

function closeOrdersDrawer() {
  ordersDrawer.classList.remove("open");
  ordersOverlay.classList.remove("open");
}

function openCartDrawer() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

function closeShopr() {
  shoprStage.classList.remove("open", "dropping");
}

function triggerShoprDrop(product) {
  fallingItemImg.src = product.image;
  fallingItemImg.alt = product.name;
  shoprItemTitle.textContent = product.name;
  shoprItemPrice.textContent = formatPKR(product.price);
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  bagDropCount.textContent = totalQty + (totalQty === 1 ? " Item" : " Items");

  // Reset animation classes so it replays every time
  shoprStage.classList.remove("dropping");
  shoprStage.classList.add("open");
  void shoprStage.offsetWidth; // force reflow
  shoprStage.classList.add("dropping");
}

function addToCart(productId) {
  const product = getAllProducts().find((p) => p.id === productId);
  if (!product) return;

  // Add to Cart
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();

  // Log order into Ali Haider Orders
  const orderTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  aliHaiderOrders.unshift({
    ...product,
    orderId: "AH-" + Math.floor(1000 + Math.random() * 9000),
    time: orderTime
  });
  renderOrders();

  // Trigger the animated "Ali Haider" shopping bag ("shopr") drop popup
  triggerShoprDrop(product);
}

function updateQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  renderCart();
}

function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartCountEl.textContent = totalCount;
  cartTotalEl.textContent = formatPKR(totalPrice);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" loading="lazy" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>${formatPKR(item.price)}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty('${item.id}', -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function renderOrders() {
  ordersCountEl.textContent = aliHaiderOrders.length;
  const totalOrdersPrice = aliHaiderOrders.reduce((sum, o) => sum + o.price, 0);
  ordersTotalValueEl.textContent = formatPKR(totalOrdersPrice);

  if (aliHaiderOrders.length === 0) {
    ordersListEl.innerHTML =
      '<p class="empty-cart">No orders placed yet. Add any item to your cart to see it here.</p>';
    return;
  }

  ordersListEl.innerHTML = aliHaiderOrders
    .map(
      (order) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${order.image}" alt="${order.name}" loading="lazy" />
        <div class="cart-item-info">
          <h4>${order.name}</h4>
          <span>${formatPKR(order.price)} • ${order.orderId} (${order.time})</span>
          <div class="order-status">Order Entered ✓</div>
        </div>
      </div>
    `
    )
    .join("");
}

function openQuickView(productId) {
  const product = getAllProducts().find((p) => p.id === productId);
  if (!product) return;

  modalContent.innerHTML = `
    <div style="text-align:center;">
      <img class="modal-img" src="${product.image}" alt="${product.name}" />
      <span class="section-tag" style="color:${product.themeColor};">${product.colorName} • ${product.badge}</span>
      <h2 style="margin:8px 0;">${product.name}</h2>
      <p style="color:#9aa3b2;margin-bottom:14px;">${product.description}</p>
      <p style="font-size:1.25rem;font-weight:800;color:${product.themeColor};margin-bottom:18px;">${formatPKR(product.price)}</p>
      <button class="btn-primary full-width" style="background:${product.themeColor};" onclick="addToCart('${product.id}'); closeModal();">
        Add to Cart & Drop in Bag
      </button>
    </div>
  `;
  modalOverlay.classList.add("open");
}

function closeModal() {
  modalOverlay.classList.remove("open");
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function create3DSection(section) {
  const ringItems = section.items.slice(0, 5);
  const count = ringItems.length;
  const angleStep = 360 / count;
  const radius = window.innerWidth < 720 ? 210 : 300;
  let activeIndex = 0;
  let currentRotation = 0;

  const sectionEl = document.createElement("section");
  sectionEl.id = section.id;
  sectionEl.className = "showcase-section";

  sectionEl.innerHTML = `
    <div class="section-inner">
      <div class="section-header">
        <span class="section-tag">3D Showcase • ${section.title}</span>
        <h2>${section.title}</h2>
        <p>${section.subtitle}</p>
      </div>

      <div class="carousel-stage">
        <div class="carousel-ring">
          ${ringItems
            .map(
              (item, idx) => `
              <div class="carousel-card" data-index="${idx}"
                   style="transform: rotateY(${idx * angleStep}deg) translateZ(${radius}px);">
                <div class="card-visual">
                  <span class="card-badge">${item.badge}</span>
                  <img class="card-img" src="${item.image}" alt="${item.name}" loading="lazy" />
                </div>
                <div class="card-meta">
                  <h3>${item.name}</h3>
                  <div class="price">${formatPKR(item.price)}</div>
                  <div class="card-color-name">${item.colorName}</div>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>

      <div class="carousel-controls">
        <button class="arrow-btn prev-btn" aria-label="Previous ${section.title}">&#8249;</button>
        <div class="dots">
          ${ringItems.map((_, i) => `<button class="dot" data-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}
        </div>
        <button class="arrow-btn next-btn" aria-label="Next ${section.title}">&#8250;</button>
      </div>

      <div class="spotlight">
        <div class="spotlight-info">
          <h3 class="spot-title"></h3>
          <p class="spot-desc"></p>
        </div>
        <div class="spotlight-actions">
          <button class="btn-ghost spot-view">Quick View</button>
          <button class="btn-primary spot-add">Add to Cart</button>
        </div>
      </div>

      <div class="grid-heading">
        <h3>More ${section.title} Collection</h3>
        <span>${section.items.length} Premium Items</span>
      </div>

      <div class="product-grid">
        ${section.items
          .map(
            (item) => `
            <article class="grid-card">
              <div class="grid-img-wrap" onclick="openQuickView('${item.id}')">
                <span class="card-badge">${item.badge}</span>
                <img src="${item.image}" alt="${item.name}" loading="lazy" />
              </div>
              <div class="grid-body">
                <h4>${item.name}</h4>
                <div class="grid-price-row">
                  <span class="price">${formatPKR(item.price)}</span>
                  <span class="tag-mini">${item.colorName}</span>
                </div>
                <button class="grid-add-btn" onclick="addToCart('${item.id}')">Add to Cart</button>
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    </div>
  `;

  sectionsContainer.appendChild(sectionEl);

  const ring = sectionEl.querySelector(".carousel-ring");
  const cards = Array.from(sectionEl.querySelectorAll(".carousel-card"));
  const dots = Array.from(sectionEl.querySelectorAll(".dot"));
  const spotTitle = sectionEl.querySelector(".spot-title");
  const spotDesc = sectionEl.querySelector(".spot-desc");
  const spotView = sectionEl.querySelector(".spot-view");
  const spotAdd = sectionEl.querySelector(".spot-add");
  const prevBtn = sectionEl.querySelector(".prev-btn");
  const nextBtn = sectionEl.querySelector(".next-btn");
  const stage = sectionEl.querySelector(".carousel-stage");

  function updateView() {
    const activeItem = ringItems[activeIndex];
    ring.style.transform = `rotateY(${currentRotation}deg)`;

    sectionEl.style.setProperty("--section-accent", activeItem.themeColor);
    sectionEl.style.setProperty("--section-glow", hexToRgba(activeItem.themeColor, 0.28));
    document.documentElement.style.setProperty("--accent", activeItem.themeColor);

    cards.forEach((card, i) => {
      card.classList.toggle("is-active", i === activeIndex);
      card.style.opacity = i === activeIndex ? "1" : "0.74";
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === activeIndex);
    });

    spotTitle.textContent = `${activeItem.name} — ${formatPKR(activeItem.price)}`;
    spotDesc.textContent = activeItem.description;
    spotAdd.onclick = () => addToCart(activeItem.id);
    spotView.onclick = () => openQuickView(activeItem.id);
  }

  function step(dir) {
    activeIndex = (activeIndex + dir + count) % count;
    currentRotation -= dir * angleStep;
    updateView();
  }

  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      const diff = i - activeIndex;
      activeIndex = i;
      currentRotation -= diff * angleStep;
      updateView();
    });
  });

  cards.forEach((card, i) => {
    card.addEventListener("click", () => {
      if (i === activeIndex) {
        openQuickView(ringItems[i].id);
      } else {
        const diff = i - activeIndex;
        activeIndex = i;
        currentRotation -= diff * angleStep;
        updateView();
      }
    });
  });

  let startX = null;
  stage.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
  });
  stage.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const delta = e.clientX - startX;
    if (Math.abs(delta) > 40) {
      step(delta < 0 ? 1 : -1);
    }
    startX = null;
  });

  updateView();
}

// Initialize all 4 3D + Grid sections
STORE_SECTIONS.forEach(create3DSection);

// Shopr Popup bindings
document.getElementById("closeShoprBtn").addEventListener("click", closeShopr);
document.getElementById("continueShoppingBtn").addEventListener("click", closeShopr);
shoprBackdrop.addEventListener("click", closeShopr);
document.getElementById("viewOrdersFromShoprBtn").addEventListener("click", () => {
  closeShopr();
  openOrdersDrawer();
});

// Drawer & Modal bindings
document.getElementById("openCartBtn").addEventListener("click", openCartDrawer);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.getElementById("openOrdersBtn").addEventListener("click", openOrdersDrawer);
document.getElementById("closeOrdersBtn").addEventListener("click", closeOrdersDrawer);
ordersOverlay.addEventListener("click", closeOrdersDrawer);

document.getElementById("clearOrdersBtn").addEventListener("click", () => {
  aliHaiderOrders = [];
  renderOrders();
  showToast("Order log cleared!");
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Cart is empty!");
    return;
  }
  cart = [];
  renderCart();
  closeCart();
  showToast("Order confirmed in Ali Haider!");
  openOrdersDrawer();
});

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
