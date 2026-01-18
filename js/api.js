// BAIUST E-CAFE API Handler
// This file handles all API calls to the PHP backend

class BAIUSTECafeAPI {
    constructor() {
        this.baseURL = window.location.origin + window.location.pathname.replace(/\/[^\/]*$/, '') + '/php/api';
        this.user = JSON.parse(localStorage.getItem('user')) || null;
    }

    // Generic API call method
    async apiCall(endpoint, method = 'GET', data = null) {
        const url = `${this.baseURL}${endpoint}`;
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (data && (method === 'POST' || method === 'PUT')) {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(url, options);
            const result = await response.json();
            
            if (!response.ok) {
                throw new Error(result.message || 'API call failed');
            }
            
            return result;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // User Authentication
    async login(email, password) {
        try {
            const result = await this.apiCall('/users/login.php', 'POST', {
                email: email,
                password: password
            });
            
            if (result.user) {
                this.user = result.user;
                localStorage.setItem('user', JSON.stringify(result.user));
            }
            
            return result;
        } catch (error) {
            throw error;
        }
    }

    async register(userData) {
        try {
            const result = await this.apiCall('/users/register.php', 'POST', userData);
            return result;
        } catch (error) {
            throw error;
        }
    }

    logout() {
        this.user = null;
        localStorage.removeItem('user');
    }

    // Products
    async getProducts() {
        try {
            const result = await this.apiCall('/products/read.php');
            return result.records || [];
        } catch (error) {
            throw error;
        }
    }

    async getProduct(id) {
        try {
            const result = await this.apiCall(`/products/read_one.php?id=${id}`);
            return result;
        } catch (error) {
            throw error;
        }
    }

    async createProduct(productData) {
        try {
            const result = await this.apiCall('/products/create.php', 'POST', productData);
            return result;
        } catch (error) {
            throw error;
        }
    }

    async updateProduct(id, productData) {
        try {
            const result = await this.apiCall(`/products/update.php?id=${id}`, 'PUT', productData);
            return result;
        } catch (error) {
            throw error;
        }
    }

    async deleteProduct(id) {
        try {
            const result = await this.apiCall(`/products/delete.php?id=${id}`, 'DELETE');
            return result;
        } catch (error) {
            throw error;
        }
    }

    // Categories
    async getCategories() {
        try {
            const result = await this.apiCall('/categories/read.php');
            return result.records || [];
        } catch (error) {
            throw error;
        }
    }

    async createCategory(categoryData) {
        try {
            const result = await this.apiCall('/categories/create.php', 'POST', categoryData);
            return result;
        } catch (error) {
            throw error;
        }
    }

    // Orders
    async getOrders() {
        try {
            const result = await this.apiCall('/orders/read.php');
            return result.records || [];
        } catch (error) {
            throw error;
        }
    }

    async createOrder(orderData) {
        try {
            const result = await this.apiCall('/orders/create.php', 'POST', orderData);
            return result;
        } catch (error) {
            throw error;
        }
    }

    async getOrdersByUser(userId) {
        try {
            const result = await this.apiCall(`/orders/read_by_user.php?user_id=${userId}`);
            return result.records || [];
        } catch (error) {
            throw error;
        }
    }

    // Cart Management
    getCart() {
        return JSON.parse(localStorage.getItem('cart')) || [];
    }

    addToCart(product, quantity = 1) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        return cart;
    }

    removeFromCart(productId) {
        const cart = this.getCart();
        const updatedCart = cart.filter(item => item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        return updatedCart;
    }

    updateCartItemQuantity(productId, quantity) {
        const cart = this.getCart();
        const item = cart.find(item => item.id === productId);
        
        if (item) {
            if (quantity <= 0) {
                return this.removeFromCart(productId);
            } else {
                item.quantity = quantity;
                localStorage.setItem('cart', JSON.stringify(cart));
                return cart;
            }
        }
        
        return cart;
    }

    clearCart() {
        localStorage.removeItem('cart');
    }

    getCartTotal() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Utility methods
    isLoggedIn() {
        return this.user !== null;
    }

    isAdmin() {
        return this.user && this.user.role === 'admin';
    }

    getCurrentUser() {
        return this.user;
    }

    // Search products
    async searchProducts(keywords) {
        try {
            const result = await this.apiCall(`/products/search.php?keywords=${encodeURIComponent(keywords)}`);
            return result.records || [];
        } catch (error) {
            throw error;
        }
    }

    // Get products by category
    async getProductsByCategory(categoryId) {
        try {
            const result = await this.apiCall(`/products/read_by_category.php?category_id=${categoryId}`);
            return result.records || [];
        } catch (error) {
            throw error;
        }
    }
}

// Initialize the API
const api = new BAIUSTECafeAPI();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BAIUSTECafeAPI;
} 