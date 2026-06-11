document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('navbar-root').innerHTML = renderNavbar();
  document.getElementById('steps-root').innerHTML = renderCheckoutSteps(1);
  document.getElementById('why-root').innerHTML = renderWhySection();
  document.getElementById('footer-root').innerHTML = renderFooter();
  updateCartCount();
  initSearch();
  renderCart();

  // Combined
  var combined = PRODUCTS.slice(0, 3);
  document.getElementById('combinedMini').innerHTML = combined.map(function(p) {
    return '<div class="product-card">' +
      '<div class="product-card__img-wrap"><img src="' + p.image + '" alt="' + p.name + '" class="product-card__img" loading="lazy"></div>' +
      '<div class="product-card__body">' +
      '<div class="product-card__name">' + p.name + '</div>' +
      '<div class="product-card__stars">' + renderStars(p.rating) + '</div>' +
      '<div class="product-card__price"><span class="product-card__price-current">$' + p.price.toFixed(2) + '</span></div>' +
      '<button class="product-card__add-btn" onclick="addToCart(' + p.id + ');renderCart()">Add to Cart</button>' +
      '</div></div>';
  }).join('');
});

function renderCart() {
  var cart = getCart();
  var itemsEl = document.getElementById('cart-items');
  var emptyEl = document.getElementById('cart-empty');

  if (cart.length === 0) {
    itemsEl.innerHTML = '';
    emptyEl.style.display = 'block';
    renderSummary([]);
    return;
  }
  emptyEl.style.display = 'none';

  itemsEl.innerHTML = cart.map(function(item, idx) {
    var product = PRODUCTS.find(function(p) { return p.id === item.id; }) || {};
    return '<div class="cart-item" data-idx="' + idx + '">' +
      '<img src="' + item.image + '" alt="' + item.name + '" class="cart-item__img">' +
      '<div>' +
        '<div class="cart-item__name">' + item.name + '</div>' +
        '<div class="cart-item__stars">' + renderStars(product.rating || 5) + '</div>' +
        '<div class="cart-item__controls">' +
          '<select class="cart-item__type-select" onchange="updateType(' + idx + ',this.value)">' +
          (product.types || ['Standard']).map(function(t) {
            return '<option' + (t === item.type ? ' selected' : '') + '>' + t + '</option>';
          }).join('') +
          '</select>' +
          '<div class="qty-control">' +
            '<button class="qty-btn" onclick="changeQty(' + idx + ',-1)">−</button>' +
            '<div class="qty-num">' + item.qty + '</div>' +
            '<button class="qty-btn" onclick="changeQty(' + idx + ',1)">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-item__colors">' +
        (product.colors || [item.color]).map(function(c) {
          return '<div class="color-dot' + (c === item.color ? ' selected' : '') + '" style="background:' + c + '" onclick="updateColor(' + idx + ',\'' + c + '\')" title="' + c + '"></div>';
        }).join('') +
        '</div>' +
      '</div>' +
      '<div class="cart-item__price-col">' +
        '<div class="cart-item__price">$' + (item.price * item.qty).toFixed(2) + '</div>' +
        '<div class="cart-item__remove" onclick="removeItem(' + idx + ')">Remove</div>' +
      '</div>' +
    '</div>';
  }).join('');

  var voucher = localStorage.getItem('furnitur_voucher');
  if (voucher && document.getElementById('voucherInput')) {
    document.getElementById('voucherInput').value = voucher;
  }

  renderSummary(cart);
}

function renderSummary(cart) {
  var subtotal = cart.reduce(function(s, i) { return s + i.price * i.qty; }, 0);
  var discount = getCartDiscount();
  var discountPercent = (getDiscountRate() * 100).toFixed(0);
  var total = subtotal - discount;
  document.getElementById('summary-totals').innerHTML =
    '<div style="border-top:1px solid var(--border);margin-top:12px;padding-top:12px">' +
    '<div class="order-total-row"><span>Price</span><span>$' + subtotal.toFixed(2) + '</span></div>' +
    '<div class="order-total-row order-total-row--discount"><span>Discount ' + discountPercent + '%</span><span>-$' + discount.toFixed(2) + '</span></div>' +
    '<div class="order-total-row order-total-row--total"><span>Total Price</span><span>$' + total.toFixed(2) + '</span></div>' +
    '</div>';
}

function changeQty(idx, delta) {
  var cart = getCart();
  cart[idx].qty = Math.max(1, cart[idx].qty + delta);
  saveCart(cart);
  updateCartCount();
  renderCart();
}

function removeItem(idx) {
  var cart = getCart();
  cart.splice(idx, 1);
  saveCart(cart);
  updateCartCount();
  renderCart();
}

function updateColor(idx, color) {
  var cart = getCart();
  cart[idx].color = color;
  saveCart(cart);
  renderCart();
}

function updateType(idx, type) {
  var cart = getCart();
  cart[idx].type = type;
  saveCart(cart);
  renderCart();
}

function applyVoucher() {
  var code = document.getElementById('voucherInput').value.trim();
  if (code.toUpperCase() === 'SAVE10') {
    localStorage.setItem('furnitur_voucher', 'SAVE10');
    showToast('Voucher applied! Extra 10% off.');
    renderCart();
  } else if (code) {
    showToast('Invalid voucher code.');
  } else {
    localStorage.removeItem('furnitur_voucher');
    showToast('Voucher removed.');
    renderCart();
  }
}
