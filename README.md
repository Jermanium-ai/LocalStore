# LocalShop - E-Commerce Website

A modern, minimalistic e-commerce platform with smooth animations and a user-friendly interface.

## Features

### 🎨 Design & Theme
- **Color Scheme**: Teal (#228B8D) primary color with white backgrounds
- **Mobile-First**: Fully responsive design
- **Modern Animations**: Smooth transitions using Anime.js
- **Minimalistic UI**: Clean and intuitive interface

### 🛒 Shopping Features
- **Product Grid**: Display products with images, names, and prices
- **Add to Cart**: Quick add from product cards or detailed modal
- **Shopping Cart Panel**: 
  - View all items in cart
  - Adjust quantities
  - Remove items
  - Real-time total calculation
  - Checkout functionality
- **Product Categories**: Filter by Food, Daily, Drinks, and Crafts
- **Search Function**: Real-time product search
- **Product Details Modal**: Detailed product view with quantity selector

### 👥 User Authentication
- **Login Page**: 
  - Email and password fields
  - "Remember me" checkbox
  - "Forgot password" link
  - Smooth transitions between login and register
  - Password visibility toggle with animations
  
- **Register Page**:
  - Full name, email, phone number, password fields
  - Password confirmation
  - Terms & conditions checkbox
  - Form validation
  
- **Features**:
  - Form validation (email, phone, password matching)
  - Error and success notifications
  - Automatic redirect after successful login/registration
  - User session management with localStorage
  - Welcome message for new users
  - Logout functionality

### 🎭 Animated Farmer Illustration
- Animated farmer with rotating hat
- Blinking eyes
- Waving arms
- Walking legs animation
- Bouncing basket with rotating fruits

### 📱 Navigation
- **Bottom Navigation Bar**: Home, Categories, Orders, Profile/About
- **Header**: Logo, cart icon with counter, login/logout button
- **Cart Panel**: Slide-in from right side
- **User/About Panel**: Information about the shop, features, and contact details

### ✨ Animations & Effects
- Card appearance animations
- Modal slide-up/down
- Button hover effects with gradient overlays
- Form input focus animations
- Icon animations (eye toggle, cart bounce)
- Notification animations
- Scroll-triggered animations
- Password visibility toggle animations

### 📋 Products Included
1. Organic Apples - ₹120
2. Organic Oranges - ₹100
3. Organic Pomegranate - ₹200
4. Organic Strawberry - ₹300
5. Organic Mango - ₹250
6. Mineral Water - ₹20
7. Fresh Orange Juice - ₹80
8. Handmade Pottery - ₹450
9. Craft Decor Set - ₹600
10. Handmade Soap Set - ₹350

## File Structure

```
E_commerce/
├── index.html           # Main shopping page
├── login.html           # Login & Register page
├── style.css            # Main styles
├── login-style.css      # Login page styles
├── cart.css             # Cart panel styles
├── user.css             # User/About panel styles
├── app.js               # Main functionality
├── login.js             # Authentication logic
└── images/              # Product images folder
    ├── apple.jpeg
    ├── orange.jpeg
    ├── paumagranat.jpeg
    ├── Stawberry.jpeg
    ├── mango.jpeg
    ├── water.jpeg
    ├── juice.jpeg
    ├── pottery.jpeg
    ├── craft.jpeg
    └── soap.jpeg
```

## Usage

### 1. **Login/Register**
   - Open `login.html` to access the authentication page
   - Click "Create one" to switch to registration
   - Click "Sign in" to switch back to login
   - Password visibility can be toggled with the eye icon

### 2. **Shopping**
   - Browse products on the main page
   - Click on a product card to view details
   - Use the search bar to find specific products
   - Filter by categories using the category buttons
   - Add items to cart using the plus button

### 3. **Cart Management**
   - Click the cart icon to open the cart panel
   - Adjust quantities using +/- buttons
   - Remove items with the trash icon
   - View real-time total calculation
   - Click "Checkout" to proceed

### 4. **Navigation**
   - Use the bottom navigation bar to switch between sections
   - Home: Main shopping page
   - Categories: Filter products
   - Orders: View shopping cart
   - Profile: View about us page

## Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **JavaScript (ES6+)**: Core functionality
- **Anime.js**: Animation library
- **Font Awesome**: Icon library
- **LocalStorage**: User session management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Features Coming Soon

- Payment integration
- Order history
- Wishlist functionality
- Product reviews and ratings
- User profile management
- Push notifications
- Dark mode theme

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Teal | #228B8D | Buttons, accents, icons |
| Dark Teal | #1a6b6e | Hover states, gradients |
| Light Gray | #F9FAFB | Background |
| Dark Gray | #1F2937 | Text, headings |
| Medium Gray | #9CA3AF | Placeholders, secondary text |
| Border Gray | #E5E7EB | Borders, dividers |

## Notes for Image Addition

Replace placeholder images with actual product images:
- Keep images in `images/` folder
- Use the specified filenames
- Recommended image size: 400x400px
- Use JPEG or PNG format

## Customization

### Change Primary Color
1. Open `style.css` and `login-style.css`
2. Replace `#228B8D` with your desired color
3. Replace `#1a6b6e` with a darker shade for hover states

### Add More Products
Edit `index.html` and add more product cards following the same structure:
```html
<div class="product-card">
    <div class="product-image">
        <img src="images/product.jpeg" alt="Product">
    </div>
    <div class="product-info">
        <h4>Product Name</h4>
        <p class="price">₹Price</p>
        <button class="add-cart-btn">
            <i class="fas fa-plus"></i>
        </button>
    </div>
</div>
```

## Author Notes

This is a fully functional e-commerce frontend with smooth animations, user authentication, and a modern design. The backend integration (payment, database) can be added as needed for production use.

---

**Enjoy your LocalShop experience!** 🌿🛒