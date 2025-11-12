# LocalShop Setup Guide

## Quick Start

### 1. File Structure
Ensure your project has this structure:
```
E_commerce/
├── index.html
├── login.html
├── style.css
├── login-style.css
├── cart.css
├── user.css
├── app.js
├── login.js
├── README.md
└── images/
```

### 2. Open the Application

**Start with Login Page:**
- Open `login.html` in your browser
- Create a new account or login with any credentials (demo mode)

**Go to Main Store:**
- After login, you'll be redirected to `index.html`
- Or directly open `index.html` if already logged in

### 3. Key Features to Test

#### 🔑 Authentication
- **Register**: Enter full name, email, phone, password
- **Login**: Use registered email and password
- **Password Toggle**: Click eye icon to show/hide password
- **Form Validation**: Try submitting empty fields or invalid data
- **Logout**: Click the logout button in navbar

#### 🛍️ Shopping
- **Browse Products**: Scroll through the product grid
- **Search**: Use search bar to find products
- **Categories**: Filter by Food, Daily, Drinks, Crafts
- **Quick Add**: Click plus button on product card
- **Detailed View**: Click product card to open modal
- **Quantity Selection**: Use +/- in modal
- **Add to Cart**: Add multiple items

#### 🛒 Cart Management
- **Open Cart**: Click cart icon in navbar
- **Adjust Quantity**: Use +/- buttons in cart
- **Remove Item**: Click trash icon
- **View Total**: See real-time total calculation
- **Checkout**: Click checkout button (demo alert)

#### ℹ️ About/User Page
- **Navigate**: Click user icon in bottom nav
- **Features**: View shop benefits
- **Contact**: See contact information
- **Social Links**: Social media buttons with hover effects

### 4. Browser DevTools Testing

#### Mobile View
1. Open DevTools (F12)
2. Click device toggle (mobile view)
3. Select iPhone or Android device
4. Test all features on mobile

#### Console Checks
- Open Console tab
- No errors should appear
- LocalStorage shows user data after login

### 5. localStorage Data

After logging in, check localStorage:
```javascript
// In browser console:
localStorage.getItem('userName')
localStorage.getItem('userEmail')
localStorage.getItem('isLoggedIn')
```

### 6. Adding Your Own Images

1. Create `images/` folder in project root
2. Add images with these filenames:
   - apple.jpeg
   - orange.jpeg
   - paumagranat.jpeg
   - Stawberry.jpeg
   - mango.jpeg
   - water.jpeg
   - juice.jpeg
   - pottery.jpeg
   - craft.jpeg
   - soap.jpeg

3. Recommended specs:
   - Size: 400x400px
   - Format: JPEG or PNG
   - Quality: High (for good mobile display)

### 7. Customization Tips

#### Change App Colors
Edit these color values in CSS files:
- **Primary**: `#228B8D` → your color
- **Dark**: `#1a6b6e` → darker shade
- **Light BG**: `#F9FAFB` → light shade

#### Change Company Name
Find and replace "LocalShop" with your name in:
- `index.html`
- `login.html`
- `login-style.css`
- `style.css`

#### Add More Products
Copy this template in `index.html`:
```html
<div class="product-card">
    <div class="product-image">
        <img src="images/product-name.jpeg" alt="Product">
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

### 8. Animation Effects Demonstration

| Feature | What to Look For |
|---------|------------------|
| Login Form | Smooth slide transitions |
| Password Toggle | Eye icon animation |
| Add to Cart | Cart icon bounce effect |
| Product Cards | Fade and slide animations |
| Farmer Illustration | Hat wobble, arms wave, legs walk |
| Notifications | Slide down from top |
| Form Focus | Input scale and shadow |

### 9. Testing Checklist

- [ ] Login with valid credentials
- [ ] Register new account
- [ ] Toggle password visibility
- [ ] Add products to cart
- [ ] Adjust quantities
- [ ] Remove items
- [ ] Search products
- [ ] Filter by category
- [ ] Open product modal
- [ ] View about page
- [ ] Logout successfully
- [ ] Mobile responsive view
- [ ] All animations smooth
- [ ] No console errors

### 10. Performance Tips

- Minimize images (use TinyPNG or ImageOptim)
- Images should be less than 100KB each
- Clear browser cache if styles don't update (Ctrl+Shift+R)
- Check console for performance issues

### 11. Troubleshooting

#### Images Not Showing
- Check file names match exactly (case-sensitive)
- Verify `images/` folder exists
- Check file format (JPEG or PNG)
- Use DevTools to check 404 errors

#### Styles Not Applied
- Clear cache: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Check CSS file paths in HTML
- Verify all CSS files are in same directory

#### JavaScript Not Working
- Check console for errors (F12)
- Verify all JS files are linked
- Check anime.js is loaded
- Check localStorage is enabled

#### Login Issues
- Use any email/password (demo mode)
- Check localStorage is not full
- Try different browser

### 12. Next Steps

1. **Add Database**: Connect to backend API
2. **Payment Gateway**: Integrate Stripe or Razorpay
3. **User Profile**: Add user dashboard
4. **Order History**: Track purchases
5. **Admin Panel**: Manage products and orders
6. **Push Notifications**: Alert users on orders
7. **Dark Mode**: Add theme switcher

---

**Need Help?** Check README.md for features documentation or inspect the code comments for implementation details.