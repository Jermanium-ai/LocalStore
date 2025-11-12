// DOM Elements
const productGrid = document.querySelector('.product-grid');
const modal = document.querySelector('.product-modal');
const closeModalBtn = document.querySelector('.close-modal');
const categories = document.querySelectorAll('.category');
const navItems = document.querySelectorAll('.nav-item');
const searchInput = document.querySelector('.search-container input');
const quantityBtns = document.querySelectorAll('.qty-btn');
const qtyDisplay = document.querySelector('.qty');
const cartPanel = document.querySelector('#cartPanel');
const cartIcon = document.querySelector('.cart-icon');
const closeCartBtn = document.querySelector('.close-cart');
const cartItemsList = document.querySelector('.cart-items');
const totalAmountDisplay = document.querySelector('.total-amount');
const cartCountDisplay = document.querySelector('.cart-count');
const checkoutBtn = document.querySelector('.checkout-btn');
const modalAddToCartBtn = document.querySelector('.modal-footer .add-to-cart-btn');
const userPanel = document.querySelector('#userPanel');
const mainThemeToggle = document.getElementById('mainThemeToggle');

// Cart state
let cart = [];
let total = 0;

// Animation configurations
const cardAppearanceAnimation = {
    targets: '.product-card',
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 600,
    delay: anime.stagger(100),
    easing: 'easeOutCubic'
};

const modalAnimation = {
    targets: '.modal-content',
    translateY: ['100%', 0],
    duration: 500,
    easing: 'easeOutCubic'
};

// Initialize animations
document.addEventListener('DOMContentLoaded', () => {
    anime(cardAppearanceAnimation);
    initializeDarkMode();
    setupDarkModeToggle();
    checkAuthStatus();
    loadProducts();
    renderUserOrders();
});

// Initialize Dark Mode from localStorage
function initializeDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.documentElement.classList.add('dark-mode');
        if (mainThemeToggle) {
            mainThemeToggle.innerHTML = '☀️';
        }
    } else {
        document.documentElement.classList.remove('dark-mode');
        if (mainThemeToggle) {
            mainThemeToggle.innerHTML = '🌙';
        }
    }
}

// Setup Dark Mode Toggle
function setupDarkModeToggle() {
    if (mainThemeToggle) {
        mainThemeToggle.addEventListener('click', toggleDarkMode);
    }
}

// Toggle Dark Mode
function toggleDarkMode() {
    const isDarkMode = document.documentElement.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    // Update button icon
    if (mainThemeToggle) {
        mainThemeToggle.innerHTML = isDarkMode ? '☀️' : '🌙';
    }
}

// Cart Functions
function updateCart() {
    cartItemsList.innerHTML = '';
    total = 0;
    
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        cartItemsList.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">₹${item.price}</p>
                    <div class="cart-item-controls">
                        <button class="cart-qty-btn minus" data-index="${index}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="cart-qty">${item.quantity}</span>
                        <button class="cart-qty-btn plus" data-index="${index}">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="remove-item" data-index="${index}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    totalAmountDisplay.textContent = `₹${total}`;
    cartCountDisplay.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Add event listeners to the new buttons
    document.querySelectorAll('.cart-qty-btn').forEach(btn => {
        btn.addEventListener('click', handleCartQuantity);
    });

    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', handleRemoveItem);
    });
}

function addToCart(name, price, image) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }
    
    updateCart();
    
    // Animate the cart icon
    anime({
        targets: '.cart-icon',
        scale: [1.2, 1],
        duration: 300,
        easing: 'easeOutElastic(1, .5)'
    });
}

function handleCartQuantity(e) {
    const index = e.currentTarget.dataset.index;
    const item = cart[index];
    
    if (e.currentTarget.classList.contains('plus')) {
        item.quantity++;
    } else {
        item.quantity = Math.max(0, item.quantity - 1);
        if (item.quantity === 0) {
            cart.splice(index, 1);
        }
    }
    
    updateCart();
}

function handleRemoveItem(e) {
    const index = e.currentTarget.dataset.index;
    cart.splice(index, 1);
    updateCart();
}

// Modal Functions
function showModal(product) {
    const modalImage = modal.querySelector('.product-image img');
    const modalTitle = modal.querySelector('.product-details h3');
    const modalPrice = modal.querySelector('.product-details .price');
    const addToCartBtn = modal.querySelector('.add-to-cart-btn');
    
    modalImage.src = product.querySelector('.product-image img').src;
    modalTitle.textContent = product.querySelector('h4').textContent;
    const price = product.querySelector('.price').textContent;
    modalPrice.textContent = price;
    addToCartBtn.textContent = `Add to Cart • ${price}`;
    
    // Reset quantity
    modal.querySelector('.qty').textContent = '1';
    
    modal.style.display = 'block';
    anime(modalAnimation);
}

function hideModal() {
    anime({
        targets: '.modal-content',
        translateY: '100%',
        duration: 300,
        easing: 'easeInCubic',
        complete: () => {
            modal.style.display = 'none';
        }
    });
}

// Cart Panel Functions
function toggleCart() {
    cartPanel.classList.toggle('open');
}

// Helper: get array from localStorage
function getArray(key) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

// Helper: save array to localStorage
function saveArray(key, arr) {
    localStorage.setItem(key, JSON.stringify(arr || []));
}

// Load products from localStorage or fallback to DOM-defined set
function loadProducts() {
    const persisted = getArray('products');
    if (persisted && persisted.length) {
        renderProductsFromData(persisted);
    } else {
        // Read existing DOM product cards to build default list
        const cards = document.querySelectorAll('.product-card');
        const products = [];
        cards.forEach(card => {
            products.push({
                id: card.dataset.id || Date.now() + Math.random(),
                name: card.querySelector('h4').textContent,
                price: parseFloat(card.querySelector('.price').textContent.replace(/[₹,\s]/g, '')) || 0,
                image: card.querySelector('.product-image img').src || ''
            });
        });
        saveArray('products', products);
        renderProductsFromData(products);
    }
}

function renderProductsFromData(products) {
    if (!productGrid) return;
    productGrid.innerHTML = '';
    products.forEach(p => {
        const el = document.createElement('div');
        el.className = 'product-card';
        el.dataset.id = p.id;
        el.innerHTML = `
            <div class="product-image"><img src="${p.image}" alt="${p.name}"></div>
            <h4>${p.name}</h4>
            <p class="price">₹${p.price}</p>
            <button class="add-to-cart">Add</button>
        `;
        productGrid.appendChild(el);
    });

    // wire up add-to-cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.currentTarget.closest('.product-card');
            const name = card.querySelector('h4').textContent;
            const price = parseFloat(card.querySelector('.price').textContent.replace(/[₹,\s]/g, '')) || 0;
            const image = card.querySelector('img').src || '';
            addToCart(name, price, image);
        });
    });
}

// Event Listeners
cartIcon.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', toggleCart);

// Search functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const name = product.querySelector('h4').textContent.toLowerCase();
        if (name.includes(searchTerm)) {
            product.style.display = '';
            anime({
                targets: product,
                opacity: [0, 1],
                duration: 300,
                easing: 'easeOutCubic'
            });
        } else {
            product.style.display = 'none';
        }
    });
});

// Modal quantity buttons
quantityBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const qty = parseInt(qtyDisplay.textContent);
        if (btn.classList.contains('plus')) {
            qtyDisplay.textContent = qty + 1;
        } else {
            qtyDisplay.textContent = Math.max(1, qty - 1);
        }
        
        // Update add to cart button price
        const price = parseInt(modal.querySelector('.price').textContent.replace('₹', ''));
        const totalPrice = price * parseInt(qtyDisplay.textContent);
        modalAddToCartBtn.textContent = `Add to Cart • ₹${totalPrice}`;
    });
});

// Modal add to cart button
modalAddToCartBtn.addEventListener('click', () => {
    const name = modal.querySelector('.product-details h3').textContent;
    const price = parseInt(modal.querySelector('.price').textContent.replace('₹', ''));
    const image = modal.querySelector('.product-image img').src;
    const quantity = parseInt(qtyDisplay.textContent);
    
    // Add to cart multiple times based on quantity
    for (let i = 0; i < quantity; i++) {
        addToCart(name, price, image);
    }
    
    hideModal();
});

productGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    if (card) {
        const addBtn = e.target.closest('.add-cart-btn');
        if (addBtn) {
            e.stopPropagation();
            const name = addBtn.closest('.product-info').querySelector('h4').textContent;
            const price = parseInt(addBtn.closest('.product-info').querySelector('.price').textContent.replace('₹', ''));
            const image = addBtn.closest('.product-card').querySelector('.product-image img').src;
            addToCart(name, price, image);
        } else {
            showModal(card);
        }
    }
});

closeModalBtn.addEventListener('click', hideModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        hideModal();
    }
});

// Category Selection with page content update
categories.forEach(category => {
    category.addEventListener('click', () => {
        categories.forEach(c => c.classList.remove('active'));
        category.classList.add('active');
        
        // Animate the category selection
        anime({
            targets: category,
            scale: [1.2, 1],
            duration: 300,
            easing: 'easeOutCubic'
        });
        
        // Here you would typically filter products based on category
        const categoryName = category.querySelector('span').textContent;
        filterProducts(categoryName);
    });
});

// Navigation Items with page content update
navItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        
        // Animate the nav item selection
        anime({
            targets: item,
            translateY: [-4, 0],
            duration: 300,
            easing: 'easeOutCubic'
        });
        
        // Handle navigation
        handleNavigation(index);
    });
});

function toggleUserPanel() {
    userPanel.classList.toggle('open');
    if (cartPanel.classList.contains('open')) {
        cartPanel.classList.remove('open');
    }
    // whenever user panel opens, render orders so it's fresh
    if (userPanel.classList.contains('open')) renderUserOrders();
}

// Render orders for the logged-in user inside the user panel
function renderUserOrders(){
    const list = document.getElementById('userOrdersList');
    if (!list) return;
    list.innerHTML = '';
    const userEmail = localStorage.getItem('userEmail');
    const ordersRaw = localStorage.getItem('orders');
    const orders = ordersRaw ? JSON.parse(ordersRaw) : [];
    const userOrders = orders.filter(o => !userEmail || o.email === userEmail);
    if (!userOrders.length){ list.innerHTML = '<div class="item">No orders yet.</div>'; return; }
    userOrders.reverse().forEach(o=>{
        const d = document.createElement('div'); d.className='item';
        d.innerHTML = `<div><strong>${o.name||o.email}</strong><div>${o.phone||''}</div><div>${new Date(o.createdAt).toLocaleString()}</div><div>Total: ₹${o.total}</div></div><div><button class="view-order" data-id="${o.createdAt}">View</button></div>`;
        list.appendChild(d);
    });
    list.querySelectorAll('.view-order').forEach(b=>b.addEventListener('click', (e)=>{
        const id = e.currentTarget.dataset.id; const orders = JSON.parse(localStorage.getItem('orders')||'[]'); const order = orders.find(x=>x.createdAt===id);
        if (order){
            let itemsHtml = order.items.map(it=>`<li>${it.name} × ${it.quantity} — ₹${it.price}</li>`).join('');
            alert(`Order details:\nName: ${order.name}\nPhone: ${order.phone}\nAddress: ${order.address||localStorage.getItem('userAddress')||'(not provided)'}\nTotal: ₹${order.total}\nItems:\n${order.items.map(i=>`- ${i.name} x${i.quantity} @ ₹${i.price}`).join('\n')}`);
        }
    }));
}

// keep user orders in sync across tabs/windows
window.addEventListener('storage', (e)=>{ if (e.key === 'orders' || e.key === 'userEmail') renderUserOrders(); });

function handleNavigation(index) {
    switch(index) {
        case 0: // Home
            if (userPanel.classList.contains('open')) {
                userPanel.classList.remove('open');
            }
            if (cartPanel.classList.contains('open')) {
                cartPanel.classList.remove('open');
            }
            break;
        case 1: // Categories
            document.querySelector('.categories').scrollIntoView({ behavior: 'smooth' });
            break;
        case 2: // Orders
            toggleCart();
            if (userPanel.classList.contains('open')) {
                userPanel.classList.remove('open');
            }
            break;
        case 3: // Profile/About
            toggleUserPanel();
            break;
    }
}

function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        // Get product category from name or data attribute
        // For now, we'll use a simple mapping:
        // Food: products with "Organic" in name
        // Daily: all products
        // Drinks: products with "Juice" or "Water" in name
        // Crafts: products with "Handmade" or "Craft" in name
        const name = product.querySelector('h4').textContent;
        let shouldShow = false;
        
        switch(category.toLowerCase()) {
            case 'food':
                shouldShow = name.includes('Organic');
                break;
            case 'daily':
                shouldShow = true;
                break;
            case 'drinks':
                shouldShow = name.includes('Juice') || name.includes('Water');
                break;
            case 'crafts':
                shouldShow = name.includes('Handmade') || name.includes('Craft');
                break;
            default:
                shouldShow = true;
        }
        
        anime({
            targets: product,
            opacity: shouldShow ? [0, 1] : [1, 0],
            duration: 300,
            easing: 'easeOutCubic',
            complete: () => {
                product.style.display = shouldShow ? '' : 'none';
            }
        });
    });
}

// Checkout functionality
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Build order object
    const userEmail = localStorage.getItem('userEmail') || '';
    const userName = localStorage.getItem('userName') || '';
    const userPhone = localStorage.getItem('userPhone') || '';

    const order = {
        email: userEmail,
        name: userName,
        phone: userPhone,
        items: cart.map(i => ({ name: i.name, price: i.price, quantity: i.quantity })),
        total
    };

    // Record order (login.js exposes recordOrder)
    if (typeof recordOrder === 'function') {
        try { recordOrder(order); } catch (e) { console.warn('recordOrder failed', e); }
    } else {
        // fallback: write directly to localStorage
        const ordersRaw = localStorage.getItem('orders');
        const orders = ordersRaw ? JSON.parse(ordersRaw) : [];
        orders.push(Object.assign({ createdAt: new Date().toISOString() }, order));
        localStorage.setItem('orders', JSON.stringify(orders));
    }

    alert('Order placed! Total: ₹' + total + '\nWe saved your order details for admin review.');

    // Clear cart
    cart = [];
    updateCart();
});

// Add scroll animations
const scrollAnimations = () => {
    const cards = document.querySelectorAll('.product-card');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        },
        { threshold: 0.1 }
    );
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        observer.observe(card);
    });
};

scrollAnimations();

// Authentication Functions
function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userName = localStorage.getItem('userName');
    const loginLink = document.getElementById('loginLink');
    const logoutBtn = document.getElementById('logoutBtn');

    if (isLoggedIn === 'true') {
        if (loginLink) loginLink.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'flex';

        // Show welcome message if new user
        const isNewUser = localStorage.getItem('isNewUser');
        if (isNewUser === 'true') {
            showWelcomeMessage(userName);
            localStorage.removeItem('isNewUser');
        }

        // Add logout functionality
        if (logoutBtn) {
            logoutBtn.addEventListener('click', handleLogout);
        }
    } else {
        if (loginLink) loginLink.style.display = 'inline-block';
        if (logoutBtn) logoutBtn.style.display = 'none';
    }
}

function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userPhone');
    localStorage.removeItem('cart');
    
    anime({
        targets: '.navbar',
        opacity: [1, 0],
        duration: 300,
        easing: 'easeOutCubic',
        complete: () => {
            window.location.href = 'login.html';
        }
    });
}

function showWelcomeMessage(userName) {
    const message = `Welcome, ${userName}!`;
    const notification = document.createElement('div');
    notification.className = 'welcome-notification';
    notification.innerHTML = `
        <i class="fas fa-smile"></i>
        <span>${message}</span>
    `;

    const style = document.createElement('style');
    style.textContent = `
        .welcome-notification {
            position: fixed;
            top: 70px;
            left: 50%;
            transform: translateX(-50%);
            padding: 16px 24px;
            background: linear-gradient(135deg, #228B8D 0%, #1a6b6e 100%);
            color: white;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 14px;
            font-weight: 500;
            z-index: 999;
            box-shadow: 0 10px 25px rgba(34, 139, 141, 0.3);
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(notification);

    anime({
        targets: notification,
        translateY: ['-100px', 0],
        opacity: [0, 1],
        duration: 400,
        easing: 'easeOutCubic'
    });

    setTimeout(() => {
        anime({
            targets: notification,
            translateY: [0, '-100px'],
            opacity: [1, 0],
            duration: 400,
            easing: 'easeInCubic',
            complete: () => notification.remove()
        });
    }, 3000);
}