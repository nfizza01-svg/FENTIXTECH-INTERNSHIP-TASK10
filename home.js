document.addEventListener('DOMContentLoaded', function() {
  // Inject shared components
  document.getElementById('navbar-root').innerHTML = renderNavbar();
  document.getElementById('why-root').innerHTML = renderWhySection();
  document.getElementById('footer-root').innerHTML = renderFooter();
  updateCartCount();
  initSearch();

  var currentCategory = 'all';
  var searchQuery = '';

  // Check URL search param
  var urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('search')) {
    searchQuery = urlParams.get('search').toLowerCase();
    document.querySelectorAll('.search-input').forEach(function(el) { el.value = urlParams.get('search'); });
  }

  // Render category filters
  var filtersEl = document.getElementById('categoryFilters');
  CATEGORIES.forEach(function(cat) {
    var btn = document.createElement('button');
    btn.className = 'cat-btn' + (cat.id === 'all' ? ' cat-btn--active' : '');
    btn.textContent = cat.label;
    btn.dataset.cat = cat.id;
    btn.addEventListener('click', function() {
      currentCategory = cat.id;
      document.querySelectorAll('.cat-btn').forEach(function(b) { b.classList.remove('cat-btn--active'); });
      btn.classList.add('cat-btn--active');
      renderProducts();
    });
    filtersEl.appendChild(btn);
  });

  // Live search
  document.querySelectorAll('.search-input').forEach(function(input) {
    input.addEventListener('input', function() {
      searchQuery = input.value.toLowerCase().trim();
      updateSearchLabel();
      renderProducts();
    });
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        searchQuery = input.value.toLowerCase().trim();
        updateSearchLabel();
        renderProducts();
      }
    });
  });

  function updateSearchLabel() {
    var label = document.getElementById('search-results-label');
    if (searchQuery) {
      label.style.display = 'block';
      label.textContent = 'Results for "' + searchQuery + '"';
    } else {
      label.style.display = 'none';
    }
  }

  if (searchQuery) updateSearchLabel();

  function getFilteredProducts() {
    return PRODUCTS.filter(function(p) {
      var catMatch = currentCategory === 'all' || p.category === currentCategory;
      var searchMatch = !searchQuery || p.name.toLowerCase().includes(searchQuery) || p.category.includes(searchQuery);
      return catMatch && searchMatch;
    });
  }

  function renderProducts() {
    var filtered = getFilteredProducts();
    var grid = document.getElementById('productsGrid');
    var noResults = document.getElementById('no-results');

    if (filtered.length === 0) {
      grid.innerHTML = '';
      noResults.style.display = 'block';
      return;
    }
    noResults.style.display = 'none';
    grid.innerHTML = filtered.map(function(p) { return renderProductCard(p); }).join('');

    grid.querySelectorAll('.product-card__add-btn').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        addToCart(parseInt(btn.dataset.id));
      });
    });
  }

  function renderProductCard(p) {
    return '<div class="product-card" onclick="window.location.href=\'cart.html\'">' +
      '<div class="product-card__img-wrap">' +
      (p.badge ? '<span class="product-card__badge">' + p.badge + '</span>' : '') +
      '<img src="' + p.image + '" alt="' + p.name + '" class="product-card__img" loading="lazy">' +
      '</div>' +
      '<div class="product-card__body">' +
      '<div class="product-card__name">' + p.name + '</div>' +
      '<div class="product-card__stars">' + renderStars(p.rating) + '</div>' +
      '<div class="product-card__price">' +
      '<span class="product-card__price-current">$' + p.price.toFixed(2) + '</span>' +
      '<span class="product-card__price-orig">$' + p.originalPrice.toFixed(2) + '</span>' +
      '</div>' +
      '<button class="product-card__add-btn" data-id="' + p.id + '">Add to Cart</button>' +
      '</div></div>';
  }

  renderProducts();

  // Combined / recommended section
  var combined = PRODUCTS.slice(3, 6);
  document.getElementById('combinedGrid').innerHTML = combined.map(function(p) {
    return '<div class="product-card" onclick="window.location.href=\'cart.html\'">' +
      '<div class="product-card__img-wrap">' +
      '<img src="' + p.image + '" alt="' + p.name + '" class="product-card__img" loading="lazy">' +
      '</div>' +
      '<div class="product-card__body">' +
      '<div class="product-card__name">' + p.name + '</div>' +
      '<div class="product-card__stars">' + renderStars(p.rating) + '</div>' +
      '<div class="product-card__price"><span class="product-card__price-current">$' + p.price.toFixed(2) + '</span></div>' +
      '<button class="product-card__add-btn" data-id="' + p.id + '">Add to Cart</button>' +
      '</div></div>';
  }).join('');

  document.querySelectorAll('#combinedGrid .product-card__add-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      addToCart(parseInt(btn.dataset.id));
    });
  });
});
