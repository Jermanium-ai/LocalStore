# 🗺️ LocalShop - Site Map & Navigation Flow

## 📍 Complete Site Map

```
LocalShop
│
├── 🔐 Authentication Pages
│   ├── login.html (Entry Point)
│   │   ├── Login Form
│   │   │   ├── Email Input
│   │   │   ├── Password Input
│   │   │   ├── Remember Me Checkbox
│   │   │   ├── Forgot Password Link
│   │   │   └── Sign In Button
│   │   ├── Register Form (Hidden/Switched)
│   │   │   ├── Full Name Input
│   │   │   ├── Email Input
│   │   │   ├── Phone Input
│   │   │   ├── Password Input
│   │   │   ├── Confirm Password Input
│   │   │   ├── Terms Checkbox
│   │   │   └── Create Account Button
│   │   ├── Animated Farmer Illustration
│   │   └── Animation Assets
│   │
│   └── Redirect to index.html on successful login/register
│
├── 🛍️ Main Shopping Pages
│   └── index.html (Main Application)
│       ├── Header (Fixed Top)
│       │   ├── Logo
│       │   ├── Cart Icon (with badge count)
│       │   ├── Login Link (if not logged in)
│       │   └── Logout Button (if logged in)
│       │
│       ├── Search Section
│       │   └── Search Bar (Real-time filtering)
│       │
│       ├── Categories Section
│       │   ├── Food Category
│       │   ├── Daily Category
│       │   ├── Drinks Category
│       │   └── Crafts Category
│       │
│       ├── Main Content Area
│       │   ├── Product Grid (10 items)
│       │   │   ├── Product Card 1 (Apples)
│       │   │   ├── Product Card 2 (Oranges)
│       │   │   ├── Product Card 3 (Pomegranate)
│       │   │   ├── Product Card 4 (Strawberry)
│       │   │   ├── Product Card 5 (Mango)
│       │   │   ├── Product Card 6 (Water)
│       │   │   ├── Product Card 7 (Juice)
│       │   │   ├── Product Card 8 (Pottery)
│       │   │   ├── Product Card 9 (Craft Set)
│       │   │   └── Product Card 10 (Soap Set)
│       │   │
│       │   └── Product Modal (Overlay)
│       │       ├── Product Image
│       │       ├── Product Name
│       │       ├── Product Price
│       │       ├── Product Description
│       │       ├── Quantity Selector
│       │       └── Add to Cart Button
│       │
│       ├── Bottom Navigation (Fixed Bottom)
│       │   ├── Home Tab
│       │   ├── Categories Tab
│       │   ├── Orders Tab (Cart)
│       │   └── Profile Tab (About)
│       │
│       └── Side Panels (Overlays)
│           ├── Cart Panel
│           │   ├── Cart Header (with close button)
│           │   ├── Cart Items List
│           │   │   └── Cart Item (repeating)
│           │   │       ├── Item Image
│           │   │       ├── Item Name
│           │   │       ├── Item Price
│           │   │       ├── Quantity Controls
│           │   │       └── Remove Button
│           │   └── Cart Footer
│           │       ├── Total Amount
│           │       └── Checkout Button
│           │
│           └── User/About Panel
│               ├── User Header
│               │   ├── Profile Icon
│               │   ├── Welcome Message
│               │   └── Tagline
│               ├── User Content
│               │   ├── About Us Section
│               │   ├── Features Section
│               │   ├── Contact Section
│               │   └── Social Links
│               └── Close Button
│
└── 📊 Data & State Management
    ├── LocalStorage
    │   ├── userName
    │   ├── userEmail
    │   ├── userPhone
    │   ├── isLoggedIn
    │   ├── isNewUser
    │   └── cart items
    │
    └── Cart State (JavaScript)
        ├── cart array
        ├── total price
        └── item quantities
```

---

## 🔄 Navigation Flow Diagram

```
┌─────────────────┐
│   login.html    │  ← User Starts Here
│  (Auth Page)    │
└────────┬────────┘
         │
         │ Login/Register
         │ Success
         │
         ▼
┌─────────────────┐
│  index.html     │  ← Main Shopping Page
│  (Home)         │
└────────┬────────┘
         │
    ┌────┴────┬────────┬──────────┐
    │          │        │          │
    ▼          ▼        ▼          ▼
┌───────┐  ┌──────┐  ┌─────┐  ┌─────────┐
│Search │  │Filter│  │ Add │  │ Profile │
│       │  │      │  │Cart │  │ (About) │
└───────┘  └──────┘  └─────┘  └─────────┘
    │          │        │          │
    │          │        ▼          │
    │          │    ┌────────┐     │
    │          │    │  Cart  │     │
    │          │    │ Panel  │     │
    │          │    └────────┘     │
    │          │        │          │
    └──────────┼────────┼──────────┘
               │        │
               │        ▼
               │    ┌──────────┐
               │    │ Checkout │
               │    └──────────┘
               │        │
               │        ▼
               │    ┌──────────┐
               │    │  Alert   │
               │    │ Message  │
               │    └──────────┘
               │
               ▼
         ┌─────────────┐
         │  Logout     │
         └─────────────┘
              │
              ▼
         ┌─────────────┐
         │ login.html  │
         └─────────────┘
```

---

## 📱 Page Structure

### Login Page (login.html)
```
┌─────────────────────────────────┐
│  Background Decorations         │  Animated floating elements
├─────────────────────────────────┤
│  Logo Section                   │  ✨ Rotating leaf icon
│  "LocalShop"                    │
├─────────────────────────────────┤
│  Form Container                 │
│  ┌───────────────────────────┐  │
│  │  Login / Register Form    │  │  Slide transition between forms
│  │  (Content changes)        │  │
│  └───────────────────────────┘  │
├─────────────────────────────────┤
│  Farmer Illustration (Desktop)  │  🎭 Animated character
│  "Support local farmers..."     │
└─────────────────────────────────┘
```

### Main Shopping Page (index.html)
```
┌──────────────────────────────────────┐
│  Header (Fixed)                      │  Logo | Cart | Logout
├──────────────────────────────────────┤
│  Search Bar                          │  Search icon + input
├──────────────────────────────────────┤
│  Categories                          │  Scrollable filter buttons
├──────────────────────────────────────┤
│  Product Grid                        │  Multiple rows
│  ┌──────┐  ┌──────┐  ┌──────┐      │  3 columns on desktop
│  │ Card │  │ Card │  │ Card │      │  1 column on mobile
│  └──────┘  └──────┘  └──────┘      │
│  ┌──────┐  ┌──────┐  ┌──────┐      │
│  │ Card │  │ Card │  │ Card │      │
│  └──────┘  └──────┘  └──────┘      │
│  ...                               │
├──────────────────────────────────────┤
│  Side Panels (on top when open)      │
│  [Cart Panel] or [About Panel]       │
│                                      │
├──────────────────────────────────────┤
│  Bottom Navigation (Fixed)           │  4 nav items
│  [Home] [Categories] [Orders] [Menu]│
└──────────────────────────────────────┘
```

---

## 🔗 Page Links & Transitions

### From Login Page
```
login.html
    ├── Register Form
    │   └── After successful registration
    │       └── Redirect to index.html
    │
    └── Login Form
        └── After successful login
            └── Redirect to index.html
```

### From Main Page
```
index.html
    ├── Cart Icon
    │   └── Opens Cart Panel
    │       └── View/Edit Cart
    │           └── Checkout Button
    │
    ├── Product Card
    │   └── Opens Product Modal
    │       └── Add to Cart
    │           └── Updates Cart Count
    │
    ├── Search Bar
    │   └── Filter Products in Real-time
    │
    ├── Category Button
    │   └── Filter by Category
    │
    ├── User Icon (Bottom Nav)
    │   └── Opens About Panel
    │       └── View Business Info
    │
    └── Logout Button
        └── Clear Session
            └── Redirect to login.html
```

---

## 🧩 Component Structure

### Header Component
```html
<header class="navbar">
    <div class="logo">LocalShop</div>
    <div class="navbar-right">
        <div class="cart-icon"></div>
        <button class="logout-btn"></button>
        <a class="login-link"></a>
    </div>
</header>
```

### Product Card Component
```html
<div class="product-card">
    <div class="product-image">
        <img src="...">
    </div>
    <div class="product-info">
        <h4>Product Name</h4>
        <p class="price">₹Price</p>
        <button class="add-cart-btn">+</button>
    </div>
</div>
```

### Cart Item Component
```html
<div class="cart-item">
    <div class="cart-item-image"></div>
    <div class="cart-item-details">
        <h4>Product Name</h4>
        <p>Price</p>
        <div class="cart-item-controls">
            <button class="cart-qty-btn minus">-</button>
            <span class="cart-qty">Qty</span>
            <button class="cart-qty-btn plus">+</button>
            <button class="remove-item">🗑️</button>
        </div>
    </div>
</div>
```

---

## 📊 Data Flow Diagram

```
User Action
    │
    ▼
Event Listener
    │
    ▼
JavaScript Function
    │
    ├─→ Update DOM
    ├─→ Update Cart State
    └─→ Save to localStorage
    │
    ▼
Visual Update
    │
    ├─→ Animate
    ├─→ Re-render
    └─→ Update Badge
    │
    ▼
Display to User
```

---

## 🎬 Animation Routes

### On Page Load
```
1. Background elements float
2. Logo slides down
3. Content slides up
4. Farmer illustration animates
5. Farmer blinks and waves
```

### On User Interaction
```
1. Button hover
   └─→ Scale + Gradient overlay
   
2. Add to cart
   └─→ Cart icon bounces
   
3. Switch forms
   └─→ Form slides left/right
   
4. Toggle password
   └─→ Eye icon scales
   
5. Form submit
   └─→ Button loads animation
```

### On Panel Open/Close
```
1. Panel slides in from right
   └─→ Smooth opacity transition
   
2. Panel slides out to right
   └─→ Smooth opacity transition
```

---

## 🔐 Authentication States

```
┌─────────────────────────┐
│ Not Authenticated       │
│ (Initial State)         │
├─────────────────────────┤
│ - Show login.html       │
│ - Show login link       │
│ - Hide logout button    │
└────────────┬────────────┘
             │
             │ User registers
             │ or logs in
             │
             ▼
┌─────────────────────────┐
│ Authenticated           │
│ (User Logged In)        │
├─────────────────────────┤
│ - Show index.html       │
│ - Hide login link       │
│ - Show logout button    │
│ - Show welcome message  │
│ - Enable shopping       │
└────────────┬────────────┘
             │
             │ User clicks
             │ logout
             │
             ▼
┌─────────────────────────┐
│ Not Authenticated       │
│ (Session Cleared)       │
├─────────────────────────┤
│ - Redirect to login     │
│ - Clear all data        │
└─────────────────────────┘
```

---

## 🛒 Shopping Cart State

```
┌────────────────────┐
│ Empty Cart         │
├────────────────────┤
│ - Count: 0         │
│ - Total: ₹0        │
│ - Items: None      │
└─────────┬──────────┘
          │
          │ Add item
          │
          ▼
┌────────────────────┐
│ Item in Cart       │
├────────────────────┤
│ - Count: 1         │
│ - Total: ₹X        │
│ - Items: [item1]   │
└─────────┬──────────┘
          │
      ┌───┴───┐
      │       │
      │ Add   │ Remove
      │ item  │ item
      │       │
      ▼       ▼
   Multiple  Back to
    Items    Empty
```

---

## 📋 User Journey Map

### New User
```
1. Visit login.html
   └─→ See login page
   
2. Click "Create one"
   └─→ Switch to register form
   
3. Fill registration form
   └─→ Name, email, phone, password
   
4. Accept terms
   └─→ Check terms checkbox
   
5. Click "Create Account"
   └─→ Form validation
   └─→ Store in localStorage
   └─→ Redirect to index.html
   
6. See welcome message
   └─→ "Welcome, [Name]!"
   
7. Start shopping
   └─→ Browse products
   └─→ Add to cart
   └─→ Checkout
```

### Returning User
```
1. Visit login.html
   └─→ See login page
   
2. Enter email & password
   └─→ Form validation
   
3. Check "Remember me"
   └─→ Optional
   
4. Click "Sign In"
   └─→ Verify credentials
   └─→ Store in localStorage
   └─→ Redirect to index.html
   
5. Continue shopping
   └─→ Cart restored
   └─→ Previous state retained
```

---

## 🎯 Key Interaction Points

### 1. Login Form
- Email input field
- Password input field (with toggle)
- Remember me checkbox
- Submit button
- Link to register

### 2. Register Form
- Name input field
- Email input field
- Phone input field
- Password input field (with toggle)
- Confirm password field (with toggle)
- Terms checkbox
- Submit button
- Link to login

### 3. Product Card
- Click to open modal
- Plus button to quick add
- Hover effect

### 4. Shopping Cart
- View items
- Adjust quantities
- Remove items
- View total
- Checkout

### 5. Search & Filter
- Search by name
- Filter by category
- Combine both

---

## 📞 User Support Paths

```
User Issue
    │
    ├─→ Can't login
    │   └─→ Check credentials
    │   └─→ Check localStorage
    │
    ├─→ Can't find product
    │   └─→ Use search
    │   └─→ Change category
    │
    ├─→ Cart not updating
    │   └─→ Refresh page
    │   └─→ Check console
    │
    ├─→ Images not showing
    │   └─→ Check image files
    │   └─→ Check file names
    │   └─→ Clear cache
    │
    └─→ Other issues
        └─→ Check documentation
        └─→ Check console errors
```

---

## ✅ Complete Site Map Verification

- [x] Login/Register pages
- [x] Main shopping page
- [x] Product grid (10+ items)
- [x] Search functionality
- [x] Category filtering
- [x] Product modal
- [x] Shopping cart
- [x] User/About panel
- [x] Bottom navigation
- [x] Header navbar
- [x] Authentication flow
- [x] Data persistence
- [x] Animations
- [x] Responsive layout

---

*This site map provides a complete overview of LocalShop's structure, navigation, and user flows.*