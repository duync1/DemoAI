// Products Page JavaScript
let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 8;

// Khởi tạo trang sản phẩm
document.addEventListener('DOMContentLoaded', function() {
    // Copy products từ script.js (sẽ được load trước)
    allProducts = [...products];
    filteredProducts = [...allProducts];
    
    // Load URL parameters
    loadUrlParameters();
    
    // Initialize filters
    initializeFilters();
    
    // Load products
    loadProducts();
    
    // Initialize event listeners
    initializeEventListeners();
});

// Load URL parameters
function loadUrlParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');
    
    if (category) {
        // support single or comma separated categories
        const categories = category.split(',');
        categories.forEach(cat => {
            const cb = document.querySelector(`.category-checkbox[value="${cat}"]`);
            if (cb) cb.checked = true;
        });
    }
    
    if (search) {
        document.getElementById('searchInput').value = search;
        performSearch();
    }

    // Apply filters after URL preload
    applyFilters();
}

// Initialize filters
function initializeFilters() {
    // Multi-select categories via checkboxes
    const categoryCheckboxes = document.querySelectorAll('.category-checkbox');
    categoryCheckboxes.forEach(cb => cb.addEventListener('change', applyFilters));

    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    priceFilter.addEventListener('change', applyFilters);
    sortFilter.addEventListener('change', applySorting);
}

// Apply filters
function applyFilters() {
    // Gather selected categories (multi-select)
    const selectedCategories = Array.from(document.querySelectorAll('.category-checkbox:checked')).map(cb => cb.value);
    const priceRange = document.getElementById('priceFilter').value;
    
    filteredProducts = allProducts.filter(product => {
        // Category filter (multi - AND across filters, OR within categories list)
        if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) return false;
        
        // Price filter
        if (priceRange) {
            const [min, max] = priceRange.split('-').map(Number);
            const productPrice = parseInt(product.price.replace(/\./g, ''));
            if (productPrice < min || productPrice > max) {
                return false;
            }
        }
        
        return true;
    });
    
    // Apply current sorting
    applySorting();
    updateResultsCount();
    loadProducts();
}

// Apply sorting
function applySorting() {
    const sortValue = document.getElementById('sortFilter').value;
    
    filteredProducts.sort((a, b) => {
        switch (sortValue) {
            case 'name-asc':
                return a.name.localeCompare(b.name);
            case 'name-desc':
                return b.name.localeCompare(a.name);
            case 'price-asc':
                return parseInt(a.price.replace(/\./g, '')) - parseInt(b.price.replace(/\./g, ''));
            case 'price-desc':
                return parseInt(b.price.replace(/\./g, '')) - parseInt(a.price.replace(/\./g, ''));
            default:
                return 0;
        }
    });
    
    updateResultsCount();
    loadProducts();
}

// Load products
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const startIndex = 0;
    const endIndex = currentPage * productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    if (productsToShow.length === 0) {
        showNoResults();
        return;
    }
    
    productsGrid.innerHTML = '';
    
    productsToShow.forEach((product, index) => {
        const productCard = createProductCard(product);
        productCard.style.animationDelay = `${index * 0.1}s`;
        productsGrid.appendChild(productCard);
    });
    
    // Add event delegation for product clicks
    productsGrid.addEventListener('click', function(e) {
        const productImage = e.target.closest('.product-image');
        const productName = e.target.closest('.product-name');
        
        if (productImage) {
            e.preventDefault();
            e.stopPropagation();
            const productId = productImage.getAttribute('data-product-id');
            console.log('Delegated click on product image:', productId);
            goToProductPage(parseInt(productId));
        } else if (productName) {
            e.preventDefault();
            e.stopPropagation();
            const productId = productName.getAttribute('data-product-id');
            console.log('Delegated click on product name:', productId);
            goToProductPage(parseInt(productId));
        }
    });
    
    // Show/hide load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (endIndex >= filteredProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-flex';
    }
}

// Tạo thẻ sản phẩm cho trang products
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image" data-product-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div style="display: none; width: 100%; height: 100%; align-items: center; justify-content: center; font-size: 4rem; color: #667eea;">
                <i class="fas fa-mobile-alt"></i>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-name" data-product-id="${product.id}">${product.name}</h3>
            <div class="product-price">${product.price} VNĐ</div>
            <p class="product-description">${product.description}</p>
            <div class="product-actions">
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Thêm vào giỏ
                </button>
                <button class="wishlist-btn" onclick="event.stopPropagation(); toggleWishlist(${product.id})">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
    `;
    
    // Add click event listeners with higher priority
    const productImage = card.querySelector('.product-image');
    const productName = card.querySelector('.product-name');
    
    // Use capture phase to ensure this runs first
    productImage.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        console.log('Product image clicked, navigating to:', product.id);
        goToProductPage(product.id);
    }, true);
    
    productName.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        console.log('Product name clicked, navigating to:', product.id);
        goToProductPage(product.id);
    }, true);
    
    return card;
}

// Chuyển đến trang sản phẩm
function goToProductPage(productId) {
    console.log('Navigating to product page for ID:', productId);
    window.location.href = `products.html?id=${productId}`;
}

// Show no results
function showNoResults() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = `
        <div class="no-results">
            <i class="fas fa-search"></i>
            <h3>Không tìm thấy sản phẩm nào</h3>
            <p>Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
            <button onclick="clearFilters()">Xóa bộ lọc</button>
        </div>
    `;
    
    document.getElementById('loadMoreBtn').style.display = 'none';
}

// Load more products
function loadMoreProducts() {
    currentPage++;
    loadProducts();
}

// Clear all filters
function clearFilters() {
    document.getElementById('categoryFilter').value = '';
    document.getElementById('priceFilter').value = '';
    document.getElementById('sortFilter').value = 'name-asc';
    document.getElementById('searchInput').value = '';
    
    filteredProducts = [...allProducts];
    currentPage = 1;
    updateResultsCount();
    loadProducts();
    
    // Update URL
    window.history.replaceState({}, '', 'products.html');
}

// Update results count
function updateResultsCount() {
    const resultsCount = document.getElementById('resultsCount');
    const count = filteredProducts.length;
    resultsCount.textContent = `Hiển thị ${count} sản phẩm`;
}

// Perform search
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        applyFilters();
        return;
    }
    
    filteredProducts = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    currentPage = 1;
    updateResultsCount();
    loadProducts();
    
    // Update URL
    const url = new URL(window.location);
    if (searchTerm) {
        url.searchParams.set('search', searchTerm);
    } else {
        url.searchParams.delete('search');
    }
    window.history.replaceState({}, '', url);
}

// Initialize event listeners
function initializeEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', debounce(performSearch, 300));
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Cart functionality (reuse from main script)
    const cartBtn = document.querySelector('.cart-btn');
    cartBtn.addEventListener('click', showCart);
    
    // Cart drawer events
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartCheckout = document.getElementById('cartCheckout');
    const cartClear = document.getElementById('cartClear');
    
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    cartCheckout.addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('Giỏ hàng trống!');
            return;
        }
        showNotification('Chức năng thanh toán đang được phát triển!');
    });
    cartClear.addEventListener('click', clearCart);
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Override the search function from main script
window.performSearch = performSearch;
