# Sweet Crumbs Bakery - E-commerce Website

## 📋 Project Overview

A beautiful, responsive e-commerce website for Sweet Crumbs Bakery built with HTML, CSS, and JavaScript. This template is designed to be easily integrated with WordPress and WooCommerce for small business use.

## 🎯 Features

- **Elegant Design**: Warm, appetizing color scheme (cream, pink, brown)
- **Product Catalog**: Filterable product gallery with categories (cakes, pastries, cupcakes)
- **Custom Cake Builder**: Interactive "Build Your Cake" customization feature
- **Customer Reviews**: Product review section with star ratings
- **Blog Section**: Baking tips and recipes content area
- **Responsive Design**: Mobile-friendly across all devices
- **E-commerce Ready**: Shopping cart functionality and checkout preparation

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Fonts**: Google Fonts (Dancing Script, Open Sans)
- **Icons**: Font Awesome 6.4.0
- **Images**: Unsplash (placeholder images)
- **Platform Ready**: WordPress/WooCommerce compatible

## 📁 File Structure

```
sweet-crumbs-bakery/
│
├── index.html              # Main HTML file
├── css/
│   └── style.css           # All styles and responsive design
├── js/
│   └── script.js           # Interactive functionality
├── images/                 # Image assets directory
└── README.md              # This file
```

## 🚀 Installation & Setup

### Option 1: Direct Browser Usage
1. Download all files maintaining the folder structure
2. Open `index.html` in any modern web browser
3. The website will work immediately with CDN resources

### Option 2: Local Development Server
1. Clone or download the project files
2. Set up a local server (recommended for full functionality):
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js http-server
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```
3. Open `http://localhost:8000` in your browser

### Option 3: WordPress Integration
1. Convert HTML structure to WordPress theme templates
2. Integrate WooCommerce for product management
3. Set up payment gateways (PayPal/Stripe)
4. Configure blog functionality using WordPress posts

## 🎨 Customization Guide

### Colors (CSS Variables)
```css
:root {
    --cream: #FFF8F0;
    --light-pink: #F9E4E4;
    --pink: #E8B4B8;
    --brown: #8B5A2B;
    --dark-brown: #5D4037;
    --light-brown: #A67B5B;
    --text: #4A4A4A;
}
```

### Fonts
- Headings: 'Dancing Script', cursive
- Body: 'Open Sans', sans-serif

### Adding Products
Edit the products grid in `index.html`:
```html
<div class="product-card" data-category="cakes">
    <div class="product-img" style="background-image: url('your-image.jpg');"></div>
    <div class="product-info">
        <h3>Product Name</h3>
        <p>Product description</p>
        <div class="product-price">
            <span class="price">$XX.XX</span>
            <div class="add-to-cart">
                <i class="fas fa-plus"></i>
            </div>
        </div>
    </div>
</div>
```

## 🔧 WordPress/WooCommerce Integration Steps

### 1. Theme Conversion
- Convert HTML to WordPress theme files
- Create `header.php`, `footer.php`, `index.php`, `page.php`
- Implement WordPress loop for dynamic content

### 2. WooCommerce Setup
- Install WooCommerce plugin
- Convert product cards to WooCommerce shortcodes or templates
- Set up payment gateways (PayPal, Stripe)
- Configure shipping options

### 3. Custom Cake Builder
- Create custom product type for customizable cakes
- Use product add-ons or custom fields
- Implement pricing calculation hooks

### 4. Blog Integration
- Use WordPress native posts for blog section
- Create custom post type for recipes if needed
- Implement categories and tags

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🌐 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📞 Support & Documentation

### Key JavaScript Functions
- `initCategoryFilters()` - Product category filtering
- `initCakeCustomizer()` - Cake customization with price calculation
- `initAddToCart()` - Shopping cart functionality
- `initNewsletter()` - Email subscription form

### CSS Architecture
- Mobile-first responsive design
- CSS Grid and Flexbox layouts
- BEM-inspired naming convention
- CSS custom properties for theming

## 🔄 Future Enhancements

- [ ] User authentication system
- [ ] Product search functionality
- [ ] Advanced filtering (price, ratings)
- [ ] Wishlist feature
- [ ] Product comparison
- [ ] Real-time inventory management
- [ ] Customer account dashboard
- [ ] Order tracking system
- [ ] Multi-language support
- [ ] Dark mode theme

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Contact

For questions or support regarding this template:
- Email: development@sweetcrumbsbakery.com
- Website: www.sweetcrumbsbakery.com

---

**Note**: This is a frontend template. For full e-commerce functionality, integration with WordPress and WooCommerce is required. Payment processing, user accounts, and inventory management would be handled through the WooCommerce platform.

**Last Updated**: October 2023