// Dữ liệu sản phẩm
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        price: "29.990.000",
        description: "Màn hình 6.7 inch, chip A17 Pro, camera 48MP",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=contain&bg=white",
        brand: "Apple",
        category: "iPhone"
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        price: "24.990.000",
        description: "Màn hình 6.8 inch, chip Snapdragon 8 Gen 3, camera 200MP",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=contain&bg=white",
        brand: "Samsung",
        category: "Samsung"
    },
    {
        id: 3,
        name: "Xiaomi 14 Pro",
        price: "18.990.000",
        description: "Màn hình 6.73 inch, chip Snapdragon 8 Gen 3, camera 50MP",
        image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=contain&bg=white",
        brand: "Xiaomi",
        category: "Xiaomi"
    },
    {
        id: 4,
        name: "OnePlus 12",
        price: "16.990.000",
        description: "Màn hình 6.82 inch, chip Snapdragon 8 Gen 3, sạc nhanh 100W",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=contain&bg=white",
        brand: "OnePlus",
        category: "OnePlus"
    },
    {
        id: 5,
        name: "Google Pixel 8 Pro",
        price: "22.990.000",
        description: "Màn hình 6.7 inch, chip Tensor G3, AI camera",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=contain&bg=white",
        brand: "Google",
        category: "Google"
    },
    {
        id: 6,
        name: "iPhone 14 Pro",
        price: "24.990.000",
        description: "Màn hình 6.1 inch, chip A16 Bionic, camera 48MP",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=contain&bg=white",
        brand: "Apple",
        category: "iPhone"
    },
    {
        id: 7,
        name: "Samsung Galaxy S23 Ultra",
        price: "19.990.000",
        description: "Màn hình 6.8 inch, chip Snapdragon 8 Gen 2, camera 200MP",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=contain&bg=white",
        brand: "Samsung",
        category: "Samsung"
    },
    {
        id: 8,
        name: "Xiaomi 13 Pro",
        price: "15.990.000",
        description: "Màn hình 6.73 inch, chip Snapdragon 8 Gen 2, camera 50MP",
        image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=contain&bg=white",
        brand: "Xiaomi",
        category: "Xiaomi"
    },
    {
        id: 9,
        name: "iPhone 13 Pro",
        price: "20.990.000",
        description: "Màn hình 6.1 inch, chip A15 Bionic, camera 12MP",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=contain&bg=white",
        brand: "Apple",
        category: "iPhone"
    },
    {
        id: 10,
        name: "Samsung Galaxy A54",
        price: "12.990.000",
        description: "Màn hình 6.4 inch, chip Exynos 1380, camera 50MP",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=contain&bg=white",
        brand: "Samsung",
        category: "Samsung"
    },
    {
        id: 11,
        name: "Xiaomi Redmi Note 12",
        price: "6.990.000",
        description: "Màn hình 6.67 inch, chip Snapdragon 685, camera 50MP",
        image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=contain&bg=white",
        brand: "Xiaomi",
        category: "Xiaomi"
    },
    {
        id: 12,
        name: "OnePlus Nord 3",
        price: "10.990.000",
        description: "Màn hình 6.74 inch, chip MediaTek Dimensity 9000, camera 50MP",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=contain&bg=white",
        brand: "OnePlus",
        category: "OnePlus"
    }
];

// Biến global
let currentSlide = 0;
let cartCount = 0;
let cart = [];

// Khởi tạo khi trang load
document.addEventListener('DOMContentLoaded', function() {
    initializeBannerSlider();
    loadProducts();
    initializeEventListeners();
});

// Khởi tạo banner slider
function initializeBannerSlider() {
    const slides = document.querySelectorAll('.banner-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Auto slide mỗi 5 giây
    setInterval(() => {
        nextSlide();
    }, 5000);
    
    // Click vào indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            goToSlide(index);
        });
    });
}

// Chuyển slide tiếp theo
function nextSlide() {
    const slides = document.querySelectorAll('.banner-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = (currentSlide + 1) % slides.length;
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

// Chuyển đến slide cụ thể
function goToSlide(slideIndex) {
    const slides = document.querySelectorAll('.banner-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = slideIndex;
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

// Load sản phẩm
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    // Add event delegation for product clicks - scroll to products section
    productsGrid.addEventListener('click', function(e) {
        const productImage = e.target.closest('.product-image');
        const productName = e.target.closest('.product-name');
        
        if (productImage || productName) {
            e.preventDefault();
            e.stopPropagation();
            // Scroll to products section
            const productsSection = document.getElementById('products');
            if (productsSection) {
                productsSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
}

// Tạo thẻ sản phẩm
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
    
    // Add click event listeners for scrolling to products section
    const productImage = card.querySelector('.product-image');
    const productName = card.querySelector('.product-name');
    
    // Use capture phase to ensure this runs first
    productImage.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        console.log('Product image clicked, scrolling to products section');
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }, true);
    
    productName.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        console.log('Product name clicked, scrolling to products section');
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }, true);
    
    return card;
}

// Chuyển đến trang sản phẩm
function goToProductPage(productId) {
    console.log('Navigating to product page for ID:', productId);
    window.location.href = `products.html?id=${productId}`;
}

// Thêm vào giỏ hàng
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({...product, quantity: 1});
        }
        
        cartCount += 1;
        updateCartCount();
        showNotification(`${product.name} đã được thêm vào giỏ hàng!`);
    }
}

// Cập nhật số lượng giỏ hàng
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    cartCountElement.textContent = cartCount;
}

// Toggle wishlist
function toggleWishlist(productId) {
    const wishlistBtn = event.target.closest('.wishlist-btn');
    const icon = wishlistBtn.querySelector('i');
    
    if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        wishlistBtn.style.background = '#ff4757';
        wishlistBtn.style.color = 'white';
        showNotification('Đã thêm vào danh sách yêu thích!');
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        wishlistBtn.style.background = 'transparent';
        wishlistBtn.style.color = '#667eea';
        showNotification('Đã xóa khỏi danh sách yêu thích!');
    }
}

// Hiển thị thông báo
function showNotification(message) {
    // Tạo element thông báo
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2ecc71;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Hiển thị thông báo
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Ẩn thông báo sau 3 giây
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Khởi tạo event listeners
function initializeEventListeners() {
    // Search functionality
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // If it's a link to another page, don't prevent default
            if (href.includes('.html') || href.startsWith('http')) {
                return; // Let the browser handle the navigation
            }
            
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
            
            // Scroll to section
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Cart button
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
    
    // User button
    const userBtn = document.querySelector('.user-btn');
    userBtn.addEventListener('click', showUserMenu);
}

// Thực hiện tìm kiếm
function performSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        showNotification('Vui lòng nhập từ khóa tìm kiếm!');
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    
    if (filteredProducts.length === 0) {
        showNotification('Không tìm thấy sản phẩm nào!');
    } else {
        showNotification(`Tìm thấy ${filteredProducts.length} sản phẩm!`);
        displaySearchResults(filteredProducts);
    }
}

// Hiển thị kết quả tìm kiếm
function displaySearchResults(filteredProducts) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                <h3>Không tìm thấy sản phẩm nào</h3>
                <p>Hãy thử từ khóa khác hoặc kiểm tra chính tả</p>
            </div>
        `;
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Hiển thị giỏ hàng drawer
function showCart() {
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('show');
    
    updateCartDrawer();
}

// Đóng giỏ hàng drawer
function closeCart() {
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('show');
}

// Cập nhật nội dung drawer giỏ hàng
function updateCartDrawer() {
    const cartContent = document.getElementById('cartContent');
    const cartTotal = document.getElementById('cartTotal');
    const cartFooter = document.getElementById('cartFooter');
    
    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <p>Giỏ hàng trống</p>
                <p>Hãy thêm sản phẩm vào giỏ hàng</p>
            </div>
        `;
        cartFooter.style.display = 'none';
        return;
    }
    
    cartFooter.style.display = 'block';
    
    let total = 0;
    cartContent.innerHTML = '';
    
    cart.forEach(item => {
        const price = parseInt(item.price.replace(/\./g, ''));
        const itemTotal = price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div style="display: none; width: 100%; height: 100%; align-items: center; justify-content: center; font-size: 1.5rem; color: #667eea;">
                    <i class="fas fa-mobile-alt"></i>
                </div>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price} VNĐ</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartContent.appendChild(cartItem);
    });
    
    cartTotal.textContent = `${total.toLocaleString('vi-VN')} VNĐ`;
}

// Cập nhật số lượng sản phẩm trong giỏ hàng
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        
        cartCount += change;
        updateCartCount();
        updateCartDrawer();
        showNotification(`Đã cập nhật số lượng ${item.name}`);
    }
}

// Xóa sản phẩm khỏi giỏ hàng
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex !== -1) {
        const item = cart[itemIndex];
        cartCount -= item.quantity;
        cart.splice(itemIndex, 1);
        
        updateCartCount();
        updateCartDrawer();
        showNotification(`Đã xóa ${item.name} khỏi giỏ hàng`);
    }
}

// Xóa tất cả sản phẩm trong giỏ hàng
function clearCart() {
    cart = [];
    cartCount = 0;
    updateCartCount();
    updateCartDrawer();
    showNotification('Đã xóa tất cả sản phẩm khỏi giỏ hàng');
}

// Hiển thị menu người dùng
function showUserMenu() {
    const userOptions = [
        'Đăng nhập',
        'Đăng ký',
        'Tài khoản của tôi',
        'Đơn hàng',
        'Đăng xuất'
    ];
    
    const choice = prompt('Chọn tùy chọn:\n' + userOptions.map((option, index) => `${index + 1}. ${option}`).join('\n'));
    
    if (choice && choice >= 1 && choice <= userOptions.length) {
        const selectedOption = userOptions[choice - 1];
        showNotification(`Bạn đã chọn: ${selectedOption}`);
    }
}

// Smooth scroll cho các liên kết
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Hiệu ứng scroll cho header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(102, 126, 234, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        header.style.backdropFilter = 'none';
    }
});

// Animation cho các thẻ sản phẩm khi scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Áp dụng animation cho các thẻ sản phẩm
document.addEventListener('DOMContentLoaded', function() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});
