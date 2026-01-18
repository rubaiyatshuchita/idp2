// API Configuration
const API_URL = 'http://localhost:5000/api';

// Authentication Functions
const login = async (email, password) => {
    try {
        const response = await fetch(`${API_URL}/users/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('user', JSON.stringify(data));
            return data;
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        throw error;
    }
};

const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('cartItems');
    window.location.href = 'index.html';
};

// Cart Functions
const addToCart = (product) => {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const existingItem = cartItems.find(item => item._id === product._id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCount();
};

const removeFromCart = (productId) => {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const updatedCart = cartItems.filter(item => item._id !== productId);
    localStorage.setItem('cartItems', JSON.stringify(updatedCart));
    updateCartCount();
};

const updateCartCount = () => {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = cartItems.length;
    }
};

// Payment Functions
const processPayment = async (orderId, paymentMethod, paymentDetails) => {
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) throw new Error('Please login to continue');

        const response = await fetch(`${API_URL}/orders/${orderId}/pay`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.token}`
            },
            body: JSON.stringify({
                paymentMethod,
                ...paymentDetails
            })
        });

        const data = await response.json();
        if (response.ok) {
            return data;
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        throw error;
    }
};

// Utility Functions
const formatPrice = (price) => {
    return `৳${price.toFixed(2)}`;
};

const showMessage = (message, type = 'info') => {
    // You can implement your own message display logic here
    alert(message);
};

// Export functions
window.BAIUST_CAFE = {
    login,
    logout,
    addToCart,
    removeFromCart,
    processPayment,
    formatPrice,
    showMessage
}; 