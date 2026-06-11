// =====================
// PRODUCTS DATA
// =====================
const PRODUCTS = [
  {
    id: 1,
    name: "Mordern Black Standing Metal Light",
    category: "lighting",
    price: 235.41,
    originalPrice: 280.00,
    rating: 5,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80",
    colors: ["#b0c4de", "#2d6a4f", "#888888", "#5c1a1a"],
    types: ["Long", "Short"],
    badge: null
  },
  {
    id: 2,
    name: "Mordern Black Hanging Light",
    category: "lighting",
    price: 35.73,
    originalPrice: 45.00,
    rating: 4,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&q=80",
    colors: ["#cccccc", "#aaaaaa", "#333333"],
    types: ["Long", "Short"],
    badge: null
  },
  {
    id: 3,
    name: "Mordern Black Circle Clock",
    category: "decor",
    price: 352.41,
    originalPrice: 400.00,
    rating: 5,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400&q=80",
    colors: ["#111111", "#2d6a4f", "#5c1a1a"],
    types: ["Circle", "Square"],
    badge: "HOT"
  },
  {
    id: 4,
    name: "Urban Lux High Chair",
    category: "chairs",
    price: 2668.15,
    originalPrice: 3000.00,
    rating: 5,
    reviews: 201,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
    colors: ["#111111", "#8B4513", "#333333"],
    types: ["Standard", "Bar Height"],
    badge: "NEW"
  },
  {
    id: 5,
    name: "Metro Fusion Table",
    category: "tables",
    price: 2238.30,
    originalPrice: 2500.00,
    rating: 5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80",
    colors: ["#222222", "#888888", "#5c3d2e"],
    types: ["Small", "Large"],
    badge: null
  },
  {
    id: 6,
    name: "Nordic Lounge Sofa",
    category: "sofas",
    price: 1899.00,
    originalPrice: 2200.00,
    rating: 4,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80",
    colors: ["#c8a96e", "#5a7a6b", "#888888"],
    types: ["2-Seater", "3-Seater"],
    badge: "SALE"
  },
  {
    id: 7,
    name: "Brass Dome Pendant Light",
    category: "lighting",
    price: 1595.60,
    originalPrice: 1800.00,
    rating: 5,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    colors: ["#b8860b", "#888888", "#333333"],
    types: ["Small", "Large"],
    badge: "HOT"
  },
  {
    id: 8,
    name: "Minimal Oak Bookshelf",
    category: "storage",
    price: 875.00,
    originalPrice: 1000.00,
    rating: 4,
    reviews: 95,
    image: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=400&q=80",
    colors: ["#8B6914", "#5c3d2e", "#222222"],
    types: ["3-Tier", "5-Tier"],
    badge: null
  },
  {
    id: 9,
    name: "Velvet Accent Armchair",
    category: "chairs",
    price: 1125.00,
    originalPrice: 1350.00,
    rating: 5,
    reviews: 183,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80",
    colors: ["#5c1a5c", "#1a3a5c", "#5c3d2e"],
    types: ["Standard", "Ottoman Set"],
    badge: "SALE"
  },
  {
    id: 10,
    name: "Glass Top Coffee Table",
    category: "tables",
    price: 649.00,
    originalPrice: 750.00,
    rating: 4,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80",
    colors: ["#c0c0c0", "#b8860b", "#222222"],
    types: ["Round", "Oval"],
    badge: null
  },
  {
    id: 11,
    name: "Rattan Hanging Chair",
    category: "chairs",
    price: 785.00,
    originalPrice: 900.00,
    rating: 4,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&q=80",
    colors: ["#c8a96e", "#8B6914", "#5c3d2e"],
    types: ["Small", "Large"],
    badge: "NEW"
  },
  {
    id: 12,
    name: "Geometric Wall Mirror",
    category: "decor",
    price: 445.00,
    originalPrice: 520.00,
    rating: 5,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=400&q=80",
    colors: ["#b8860b", "#222222", "#c0c0c0"],
    types: ["Hexagon", "Circle"],
    badge: null
  }
];

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "lighting", label: "Lighting" },
  { id: "chairs", label: "Chairs" },
  { id: "tables", label: "Tables" },
  { id: "sofas", label: "Sofas" },
  { id: "decor", label: "Decor" },
  { id: "storage", label: "Storage" }
];

// =====================
// CART UTILITIES
// =====================
function getCart() {
  return JSON.parse(localStorage.getItem("furnitur_cart") || "[]");
}
function saveCart(cart) {
  localStorage.setItem("furnitur_cart", JSON.stringify(cart));
}
function addToCart(productId, qty, color, type) {
  qty = qty || 1;
  const cart = getCart();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  color = color || product.colors[0];
  type = type || product.types[0];
  const existing = cart.find(item => item.id === productId && item.color === color && item.type === type);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, name: product.name, price: product.price, image: product.image, color: color, type: type, qty: qty });
  }
  saveCart(cart);
  updateCartCount();
  showToast('"' + product.name + '" added to cart!');
}
function removeFromCart(productId, color, type) {
  let cart = getCart().filter(item => !(item.id === productId && item.color === color && item.type === type));
  saveCart(cart);
  updateCartCount();
}
function updateCartItemQty(productId, color, type, qty) {
  if (qty <= 0) { removeFromCart(productId, color, type); return; }
  const cart = getCart();
  const item = cart.find(i => i.id === productId && i.color === color && i.type === type);
  if (item) item.qty = qty;
  saveCart(cart);
  updateCartCount();
}
function getCartCount() {
  return getCart().reduce(function(sum, item) { return sum + item.qty; }, 0);
}
function getCartTotal() {
  return getCart().reduce(function(sum, item) { return sum + item.price * item.qty; }, 0);
}
function getDiscountRate() {
  var baseRate = 0.10;
  var voucher = localStorage.getItem("furnitur_voucher");
  if (voucher && voucher.toUpperCase() === "SAVE10") {
    return baseRate + 0.10;
  }
  return baseRate;
}
function getCartDiscount() {
  return getCartTotal() * getDiscountRate();
}
function getShippingCost() {
  var shipping = JSON.parse(localStorage.getItem("furnitur_shipping") || "{}");
  var method = shipping.shippingMethod || "dhl";
  if (method === "fedex") return 25.00;
  if (method === "express" || method === "jne" || method === "pos") return 35.00;
  return 0.00;
}
function getCartGrandTotal() {
  return getCartTotal() - getCartDiscount() + getShippingCost();
}
function updateCartCount() {
  var count = getCartCount();
  document.querySelectorAll(".cart-count").forEach(function(el) {
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}

// =====================
// TOAST
// =====================
function showToast(message) {
  var existing = document.querySelector(".toast");
  if (existing) existing.remove();
  var toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(function() { toast.classList.add("toast--visible"); }, 50);
  setTimeout(function() {
    toast.classList.remove("toast--visible");
    setTimeout(function() { toast.remove(); }, 300);
  }, 2500);
}

// =====================
// STARS
// =====================
function renderStars(rating) {
  var html = "";
  for (var i = 0; i < 5; i++) {
    html += '<span class="star' + (i < rating ? " star--filled" : "") + '">★</span>';
  }
  return html;
}

// =====================
// SEARCH
// =====================
function initSearch() {
  document.querySelectorAll(".search-input").forEach(function(input) {
    input.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        var q = input.value.trim();
        if (q) window.location.href = "index.html?search=" + encodeURIComponent(q);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", function() {
  updateCartCount();
  initSearch();
});
