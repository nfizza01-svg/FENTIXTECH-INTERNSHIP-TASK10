// =====================
// SHARED HTML COMPONENTS
// =====================

function renderNavbar() {
  return `
<nav class="navbar">
  <a href="index.html" class="navbar__logo">
    <span class="navbar__logo-text">FURNITUR</span>
    <span class="navbar__logo-sub">Your Future Interior</span>
  </a>
  <div class="navbar__search">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
    <input type="text" class="search-input" placeholder="Search something">
  </div>
  <ul class="navbar__nav">
    <li><a href="index.html">Home</a></li>
    <li><a href="index.html#shop">Shop ▾</a></li>
    <li><a href="#">Blog</a></li>
    <li><a href="#">About Us</a></li>
  </ul>
  <div class="navbar__actions">
    <button class="navbar__action-btn">♡ Love</button>
    <a href="cart.html" class="navbar__action-btn">
      🛒 Cart
      <span class="cart-count"></span>
    </a>
  </div>
  <button class="navbar__hamburger" onclick="toggleMobileNav()">
    <span></span><span></span><span></span>
  </button>
</nav>
<div class="mobile-nav" id="mobileNav">
  <a href="index.html">Home</a>
  <a href="index.html#shop">Shop</a>
  <a href="#">Blog</a>
  <a href="#">About Us</a>
  <a href="cart.html">🛒 Cart <span class="cart-count"></span></a>
</div>`;
}

function renderCheckoutSteps(activeStep) {
  // activeStep: 1=cart, 2=customer, 3=shipping, 4=review
  var steps = [
    { label: 'Cart', desc: 'Review all your product and edit the number.' },
    { label: 'Customer Information', desc: 'Add your name, phone number and address.' },
    { label: 'Shipping & Payment', desc: 'With many payment method, included yours.' },
    { label: 'Review', desc: 'View all your information before the confirmation.' }
  ];
  var icons = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
  ];
  var progressWidth = ((activeStep - 1) / 3) * 100;
  var html = '<div class="checkout-steps"><div class="steps-line"><div class="steps-line-progress" style="width:' + progressWidth + '%"></div></div>';
  for (var i = 0; i < steps.length; i++) {
    var cls = i + 1 < activeStep ? 'step--done' : (i + 1 === activeStep ? 'step--active' : '');
    html += '<div class="step ' + cls + '">';
    html += '<div class="step__icon">' + icons[i] + '</div>';
    html += '<div class="step__label">' + steps[i].label + '</div>';
    html += '<div class="step__desc">' + steps[i].desc + '</div>';
    html += '</div>';
  }
  html += '</div>';
  return html;
}

function renderOrderSidebar(showBtn, btnText, btnHref) {
  var cart = getCart();
  if (cart.length === 0) {
    return '<div class="order-sidebar"><div class="order-sidebar__title">Your Order</div><p style="color:var(--light-mid);margin-top:20px;font-size:13px;">Your cart is empty.</p></div>';
  }
  var subtotal = getCartTotal();
  var shippingCost = getShippingCost();
  var discount = getCartDiscount();
  var discountPercent = (getDiscountRate() * 100).toFixed(0);
  var total = getCartGrandTotal();

  var html = '<div class="order-sidebar">';
  html += '<div class="order-sidebar__title">Your Order</div>';
  html += '<div class="order-sidebar__sub">Review all the products you want to buy</div>';

  cart.forEach(function(item) {
    html += '<div class="order-item">';
    html += '<img src="' + item.image + '" alt="' + item.name + '" class="order-item__img">';
    html += '<div><div class="order-item__name">' + item.name + '</div>';
    html += '<div class="order-item__meta">' + item.qty + ' item' + (item.qty > 1 ? 's' : '') + '</div>';
    html += '<div class="order-item__price">$' + (item.price * item.qty).toFixed(2) + '</div>';
    html += '</div></div>';
  });

  html += '<div class="order-totals">';
  html += '<div class="order-total-row"><span>Subtotal</span><span>$' + subtotal.toFixed(2) + '</span></div>';
  
  var shippingText = shippingCost > 0 ? '$' + shippingCost.toFixed(2) : 'Free shipping';
  html += '<div class="order-total-row"><span>Shipping</span><span>' + shippingText + '</span></div>';
  
  html += '<div class="order-total-row"><span>Price</span><span>$' + (subtotal + shippingCost).toFixed(2) + '</span></div>';
  html += '<div class="order-total-row order-total-row--discount"><span>Discount ' + discountPercent + '%</span><span>-$' + discount.toFixed(2) + '</span></div>';
  html += '<div class="order-total-row order-total-row--total"><span>Total Price</span><span>$' + total.toFixed(2) + '</span></div>';
  html += '</div>';

  if (showBtn) {
    html += '<a href="' + btnHref + '" class="btn btn--primary btn--full" style="margin-top:24px">' + btnText + '</a>';
  }
  html += '</div>';
  return html;
}

function renderWhySection() {
  var items = [
    { icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>', title: 'Global Delivery', desc: 'Experience Hassle-Free Shipping and Seamless Global Connectivity with Our Trustworthy and Efficient Delivery Service, Bringing the World to Your Fingertips!' },
    { icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5 3H19L21 9H3L5 3Z"/><path d="M3 9l2 11h14l2-11"/><path d="M9 14h6"/></svg>', title: 'Free Shipping', desc: 'Shop to Your Heart\'s Content Without Worrying About Shipping Costs. Our Free Shipping Service Delivers Your Purchases with a Smile, Straight to Your Doorstep!' },
    { icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>', title: '24/7 Supporting', desc: 'Shop with Confidence Anytime, Anywhere. Our Free Shipping Service Comes with 24/7 Support to Ensure Your Packages Arrive Safely and On Time!' },
    { icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>', title: 'Daily Email', desc: 'Stay Up-to-Date with Your Deliveries. Enjoy the Convenience of Daily Email Updates with Our Free Shipping Service, Making Your Online Shopping Experience Even More Enjoyable!' },
    { icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>', title: 'Easy Payment', desc: 'Shop and Pay with Ease. Our Free Shipping Service Not Only Delivers Your Packages for Free, but Also Offers Easy Payment Options, Making Your Shopping Experience a Breeze!' },
    { icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>', title: 'Monthly Voucher', desc: 'More Than Just Free Shipping. Our Service Rewards Your Loyalty with Monthly Vouchers, Giving You More Reasons to Shop and Save on Your Favorite Products!' }
  ];
  var html = '<section class="why-section"><div class="container"><h2 class="why-section__title">Why Choose Us?</h2><div class="why-grid">';
  items.forEach(function(item) {
    html += '<div class="why-item"><div class="why-item__icon">' + item.icon + '</div><div class="why-item__title">' + item.title + '</div><p class="why-item__desc">' + item.desc + '</p></div>';
  });
  html += '</div></div></section>';
  return html;
}

function renderFooter() {
  return `
<footer class="footer">
  <div class="footer__grid">
    <div class="footer__col">
      <div class="footer__col-title">Customer Service</div>
      <ul>
        <li>Help &amp; FAQs</li>
        <li>Return &amp; Refund</li>
        <li>Shipping Policy</li>
        <li>Customs and Taxes</li>
        <li>Customer's Reviews</li>
      </ul>
    </div>
    <div class="footer__col">
      <div class="footer__col-title">Company</div>
      <ul>
        <li>About Japan with love</li>
        <li>Contact Us</li>
        <li>Special Deals &amp; Offers</li>
        <li>Terms of Service</li>
        <li>Privacy Policy</li>
      </ul>
    </div>
    <div class="footer__col">
      <div class="footer__col-title">Help Center</div>
      <ul>
        <li>Order Information</li>
        <li>Shipping Options</li>
        <li>International Shipping</li>
        <li>Payment Options</li>
      </ul>
    </div>
    <div class="footer__col">
      <div class="footer__col-title">Return &amp; Warranty</div>
      <ul>
        <li>Returns &amp; Exchange Policy</li>
        <li>Returns Center</li>
        <li>Warranty Policy</li>
        <li>Warranty Registration</li>
        <li>Warranty Repair Center</li>
      </ul>
    </div>
  </div>
  <div class="footer__bottom">
    <span class="footer__copy">Furnitur © Copyright 2020, Inc. All rights reserved</span>
    <div class="footer__social">
      <a href="#">&#x1D453;</a>
      <a href="#">𝕏</a>
      <a href="#">◎</a>
      <a href="#">𝒫</a>
    </div>
  </div>
</footer>`;
}

function toggleMobileNav() {
  var nav = document.getElementById('mobileNav');
  nav.classList.toggle('open');
}
