// Sweet Crumbs Bakery - JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initCategoryFilters();
    initCakeCustomizer();
    initAddToCart();
    initNewsletter();
});

// Category Filter Functionality
function initCategoryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter products
            productCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Cake Customizer Functionality
function initCakeCustomizer() {
    const optionButtons = document.querySelectorAll('.option-btn');
    const totalPriceElement = document.querySelector('.total-price');
    const cakePreview = document.getElementById('cakePreview');
    const cakePlaceholder = document.getElementById('cakePlaceholder');
    
    // Base price
    let basePrice = 35.99;
    let decorationPrice = 5.00;
    let totalPrice = basePrice + decorationPrice;
    
    // Update total price display
    function updateTotalPrice() {
        totalPriceElement.textContent = `$${totalPrice.toFixed(2)}`;
    }
    
    // Cake images mapping (in a real app, these would be actual image URLs)
    const cakeImages = {
        'vanilla-buttercream-flowers': 'path/to/vanilla-buttercream-flowers.jpg',
        'chocolate-ganache-fruit': 'path/to/chocolate-ganache-fruit.jpg',
        // Add more mappings as needed
    };
    
    // Current selections
    let currentSelections = {
        size: '6round',
        flavor: 'vanilla',
        frosting: 'buttercream',
        decoration: 'flowers'
    };
    
    optionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const optionType = this.getAttribute('data-option');
            const optionValue = this.getAttribute('data-value');
            const optionPrice = parseFloat(this.getAttribute('data-price') || 0);
            
            // Remove active class from siblings
            const siblings = Array.from(this.parentElement.children);
            siblings.forEach(sibling => sibling.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update current selections
            currentSelections[optionType] = optionValue;
            
            // Update price if it's a size or decoration option
            if (optionType === 'size') {
                basePrice = optionPrice;
            } else if (optionType === 'decoration') {
                decorationPrice = optionPrice;
            }
            
            // Calculate total price
            totalPrice = basePrice + decorationPrice;
            updateTotalPrice();
            
            // Update cake preview (in a real app, this would show an actual image)
            updateCakePreview();
        });
    });
    
    function updateCakePreview() {
        // In a real application, this would update the cake image
        // based on the current selections
        const { flavor, frosting, decoration } = currentSelections;
        
        // For demo purposes, we'll just show a message
        cakePlaceholder.textContent = `${flavor.charAt(0).toUpperCase() + flavor.slice(1)} Cake with ${frosting.charAt(0).toUpperCase() + frosting.slice(1)} Frosting and ${decoration.charAt(0).toUpperCase() + decoration.slice(1)}`;
        
        // In a real app, you would set the image source:
        // cakePreview.src = cakeImages[`${flavor}-${frosting}-${decoration}`];
        // cakePreview.style.display = 'block';
        // cakePlaceholder.style.display = 'none';
    }
    
    // Add custom cake to cart
    const addCustomCakeBtn = document.querySelector('.add-custom-cake');
    addCustomCakeBtn.addEventListener('click', function() {
        const { size, flavor, frosting, decoration } = currentSelections;
        
        // Create cake description
        const cakeDescription = `Custom ${size.replace('round', '" Round').replace('sheet', 'Sheet')} ${flavor} cake with ${frosting} frosting and ${decoration} decoration`;
        
        // Add to cart
        addToCart('Custom Cake', totalPrice, cakeDescription);
        
        // Show confirmation
        showNotification('Your custom cake has been added to cart!');
    });
    
    // Initialize with default values
    updateTotalPrice();
    updateCakePreview();
}

// Add to Cart Functionality
function initAddToCart() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart-count');
    let count = 3; // Starting count
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = parseFloat(productCard.querySelector('.price').textContent.replace('$', ''));
            
            // Add to cart
            addToCart(productName, productPrice);
            
            // Update cart count with animation
            count++;
            cartCount.textContent = count;
            
            // Button animation
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            
            // Show notification
            showNotification(`${productName} added to cart!`);
        });
    });
}

// Generic Add to Cart Function
function addToCart(name, price, description = '') {
    // In a real application, this would add the item to a cart array
    // and potentially save to localStorage or send to a server
    
    console.log('Added to cart:', {
        name: name,
        price: price,
        description: description,
        timestamp: new Date().toISOString()
    });
    
    // For a real implementation, you would:
    // 1. Get current cart from localStorage
    // 2. Add new item
    // 3. Save updated cart to localStorage
    // 4. Update cart UI
}

// Newsletter Subscription
function initNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (validateEmail(email)) {
            // In a real application, this would send the email to a server
            console.log('Newsletter subscription:', email);
            
            // Show success message
            showNotification('Thank you for subscribing to our newsletter!');
            
            // Reset form
            emailInput.value = '';
        } else {
            showNotification('Please enter a valid email address.', 'error');
        }
    });
}

// Utility Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'error' ? '#f44336' : '#4CAF50'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Smooth scrolling for anchor links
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