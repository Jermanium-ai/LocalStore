// DOM Elements
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const toggleAuthButtons = document.querySelectorAll('.toggle-auth');
const togglePasswordButtons = document.querySelectorAll('.toggle-password');
const themeToggle = document.getElementById('themeToggle');

// Initialize animations
document.addEventListener('DOMContentLoaded', () => {
    initializeDarkMode();
    setupEventListeners();
    addFormValidation();
});

// Initialize Dark Mode from localStorage
function initializeDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.documentElement.classList.add('dark-mode');
        if (themeToggle) {
            themeToggle.innerHTML = '☀️';
        }
    } else {
        document.documentElement.classList.remove('dark-mode');
        if (themeToggle) {
            themeToggle.innerHTML = '🌙';
        }
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Dark mode toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleDarkMode);
    }

    // Toggle between login and register forms
    toggleAuthButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            toggleForms();
        });
    });

    // Toggle password visibility
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            togglePasswordVisibility(button);
        });
    });

    // Form submissions
    loginForm.addEventListener('submit', handleLoginSubmit);
    registerForm.addEventListener('submit', handleRegisterSubmit);
}

// Toggle Dark Mode
function toggleDarkMode() {
    const isDarkMode = document.documentElement.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    // Update button icon
    if (themeToggle) {
        themeToggle.innerHTML = isDarkMode ? '☀️' : '🌙';
    }
}

// Toggle between Login and Register Forms
function toggleForms() {
    const loginFormEl = document.querySelector('.login-form');
    const registerFormEl = document.querySelector('.register-form');

    if (loginFormEl.classList.contains('active')) {
        // Switch to Register
        loginFormEl.classList.add('exit-left');
        loginFormEl.classList.remove('active');

        setTimeout(() => {
            loginFormEl.classList.remove('exit-left');
            registerFormEl.classList.add('active');
        }, 500);
    } else {
        // Switch to Login
        registerFormEl.classList.add('exit-right');
        registerFormEl.classList.remove('active');

        setTimeout(() => {
            registerFormEl.classList.remove('exit-right');
            loginFormEl.classList.add('active');
        }, 500);
    }
}

// Toggle Password Visibility
function togglePasswordVisibility(button) {
    const targetId = button.getAttribute('data-target');
    const input = document.getElementById(targetId);
    const icon = button.querySelector('i');

    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
        
        // Animate the icon
        anime({
            targets: button,
            scale: [0.8, 1],
            duration: 300,
            easing: 'easeOutCubic'
        });
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
        
        // Animate the icon
        anime({
            targets: button,
            scale: [0.8, 1],
            duration: 300,
            easing: 'easeOutCubic'
        });
    }
}

// Form Validation
function addFormValidation() {
    const inputs = document.querySelectorAll('.form-group input');
    
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            anime({
                targets: input,
                scale: [1, 1.02],
                duration: 300,
                easing: 'easeOutCubic'
            });
        });

        input.addEventListener('blur', () => {
            anime({
                targets: input,
                scale: [1.02, 1],
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
    });
}

// Handle Login Submit
function handleLoginSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        showError('Please fill in all fields', document.querySelector('.login-form'));
        return;
    }

    if (!isValidEmail(email)) {
        showError('Please enter a valid email', document.querySelector('.login-form'));
        return;
    }

    // Simulate login process
    const loginBtn = loginForm.querySelector('.btn-primary');
    animateButtonLoading(loginBtn);
    
    setTimeout(() => {
        // Store login info in localStorage
        localStorage.setItem('userEmail', email);
        localStorage.setItem('isLoggedIn', 'true');
        // If name/phone exist from registration keep them, otherwise prompt later in site
        // Ensure customer record exists (if user previously registered, register saved it)
        ensureCustomerRecord({ email });
        // If customer record exists but missing address, prompt for it now and save
        const customers = getArray('customers');
        const custIdx = customers.findIndex(c => c.email === email);
        if (custIdx > -1) {
            const existing = customers[custIdx];
            if (!existing.address) {
                const addr = prompt('Please enter your delivery address (so admin can contact/deliver):', existing.address || '');
                if (addr && addr.trim()) {
                    customers[custIdx].address = addr.trim();
                    customers[custIdx].updatedAt = new Date().toISOString();
                    saveArray('customers', customers);
                    localStorage.setItem('userAddress', addr.trim());
                }
            } else {
                // ensure local cache
                if (!localStorage.getItem('userAddress')) localStorage.setItem('userAddress', existing.address);
            }
        }
        
        showSuccess('Login successful! Redirecting...', document.querySelector('.login-form'));
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 1500);
}

// Handle Register Submit
function handleRegisterSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const phone = document.getElementById('register-phone').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm').value;

    if (!name || !email || !phone || !password || !confirmPassword) {
        showError('Please fill in all fields', document.querySelector('.register-form'));
        return;
    }

    if (!isValidEmail(email)) {
        showError('Please enter a valid email', document.querySelector('.register-form'));
        return;
    }

    if (!isValidPhone(phone)) {
        showError('Please enter a valid phone number', document.querySelector('.register-form'));
        return;
    }

    if (password.length < 6) {
        showError('Password must be at least 6 characters', document.querySelector('.register-form'));
        return;
    }

    if (password !== confirmPassword) {
        showError('Passwords do not match', document.querySelector('.register-form'));
        return;
    }

    // Simulate registration process
    const registerBtn = registerForm.querySelector('.btn-primary');
    animateButtonLoading(registerBtn);
    
    setTimeout(() => {
        // Store user info in localStorage
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userPhone', phone);
        // Optional: prompt for address during registration
        const addr = prompt('Enter your delivery address (optional):', '');
        if (addr && addr.trim()) {
            localStorage.setItem('userAddress', addr.trim());
        }
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('isNewUser', 'true');

        // Add or update customer record
        ensureCustomerRecord({ name, email, phone });
        // attach address to customer record if provided
        if (localStorage.getItem('userAddress')) {
            const customers = getArray('customers');
            const idx = customers.findIndex(c=>c.email===email);
            if (idx>-1) { customers[idx].address = localStorage.getItem('userAddress'); saveArray('customers', customers); }
        }

        showSuccess('Account created successfully! Redirecting...', document.querySelector('.register-form'));
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 1500);
}

// Validate Email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate Phone
function isValidPhone(phone) {
    const phoneRegex = /^\+?[0-9\s\-()]{10,}$/;
    return phoneRegex.test(phone);
}

// Animate Button Loading
function animateButtonLoading(button) {
    const originalText = button.innerHTML;
    button.disabled = true;

    anime({
        targets: button,
        scale: [1, 0.95, 1],
        duration: 200,
        easing: 'easeInOutQuad'
    });

    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
}

// Show Error Message
function showError(message, form) {
    const notification = createNotification(message, 'error');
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

// Show Success Message
function showSuccess(message, form) {
    const notification = createNotification(message, 'success');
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

// Create Notification Element
function createNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'check-circle'}"></i>
        <span>${message}</span>
    `;

    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            padding: 16px 24px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 14px;
            font-weight: 500;
            z-index: 9999;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }

        .notification-error {
            background: #FEE2E2;
            color: #DC2626;
        }

        .notification-error i {
            color: #DC2626;
        }

        .notification-success {
            background: #DCFCE7;
            color: #16A34A;
        }

        .notification-success i {
            color: #16A34A;
        }

        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        .fa-spin {
            animation: spin 1s linear infinite;
        }
    `;

    if (!document.querySelector('style[data-notification-style]')) {
        style.setAttribute('data-notification-style', 'true');
        document.head.appendChild(style);
    }

    return notification;
}

// Check if user is already logged in
function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        // Optionally redirect to home page if already logged in
        // window.location.href = 'index.html';
    }
}

// Logout function (for use in main site)
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userPhone');
    localStorage.removeItem('isNewUser');
    window.location.href = 'login.html';
}

checkAuthStatus();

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

// Ensure a customer record exists (and update it if email matches)
function ensureCustomerRecord({ name = '', email = '', phone = '' } = {}) {
    if (!email) return;
    const customers = getArray('customers');
    const idx = customers.findIndex(c => c.email === email);
    const now = new Date().toISOString();
    if (idx === -1) {
        customers.push({ name, email, phone, createdAt: now });
    } else {
        // update existing
        customers[idx].name = name || customers[idx].name;
        customers[idx].phone = phone || customers[idx].phone;
        customers[idx].updatedAt = now;
    }
    saveArray('customers', customers);
}

// When an order is placed (app.js will call this), store order record
function recordOrder(order) {
    // order: { email, name, phone, items: [{id,title,qty,price}], total }
    const orders = getArray('orders');
    orders.push(Object.assign({ createdAt: new Date().toISOString() }, order));
    saveArray('orders', orders);
}