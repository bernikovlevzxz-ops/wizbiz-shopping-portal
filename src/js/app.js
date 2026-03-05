// WizBiz Shopping Portal - Main Application
// Sprint 1: Core shopping functionality

class WizBizApp {
    constructor() {
        this.cart = [];
        this.products = [];
        this.init();
    }

    async init() {
        console.log('WizBiz Shopping Portal v1.0 initialized');
        this.loadFeaturedProducts();
        this.setupEventListeners();
    }

    loadFeaturedProducts() {
        // Sample product data - will be replaced with API calls
        const sampleProducts = [
            { id: 1, name: 'Gaming Mouse', price: 59.99, category: 'Peripherals', stock: 150 },
            { id: 2, name: 'Mechanical Keyboard', price: 129.99, category: 'Peripherals', stock: 80 },
            { id: 3, name: 'RTX 4070 Graphics Card', price: 599.99, category: 'Components', stock: 25 },
            { id: 4, name: '32GB DDR5 RAM', price: 189.99, category: 'Components', stock: 60 },
            { id: 5, name: '1TB NVMe SSD', price: 89.99, category: 'Storage', stock: 200 },
            { id: 6, name: '27" 4K Monitor', price: 449.99, category: 'Displays', stock: 35 }
        ];
        this.products = sampleProducts;
        this.renderProducts(sampleProducts);
    }

    renderProducts(products) {
        const grid = document.getElementById('featured-grid');
        if (!grid) return;

        grid.innerHTML = products.map(p => `
            <div class="product-card" data-id="${p.id}">
                <h4>${p.name}</h4>
                <span class="category">${p.category}</span>
                <span class="price">$${p.price.toFixed(2)}</span>
                <span class="stock">${p.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
                <button onclick="app.addToCart(${p.id})" ${p.stock === 0 ? 'disabled' : ''}>
                    Add to Cart
                </button>
            </div>
        `).join('');
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (product && product.stock > 0) {
            const existingItem = this.cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                this.cart.push({ ...product, quantity: 1 });
            }
            this.updateCartBadge();
            console.log(`Added ${product.name} to cart. Total items: ${this.getCartCount()}`);
        }
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCartBadge();
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCartCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    updateCartBadge() {
        const badge = document.getElementById('cart-badge');
        if (badge) {
            badge.textContent = this.getCartCount();
        }
    }

    setupEventListeners() {
        // Search functionality
        const searchBtn = document.querySelector('.search-bar button');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.handleSearch());
        }
    }

    handleSearch() {
        const input = document.querySelector('.search-bar input');
        if (input && input.value.trim()) {
            const query = input.value.toLowerCase();
            const filtered = this.products.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            );
            this.renderProducts(filtered);
        }
    }
}

// Initialize the application
const app = new WizBizApp();
