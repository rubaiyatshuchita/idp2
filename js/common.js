// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count badge
function updateCartBadge() {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector('.bi-cart4 + .badge').textContent = cartCount;
}

// Check user session
function checkSession() {
  const session = JSON.parse(localStorage.getItem('session'));
  const userMenu = document.querySelector('.action-menu .dropdown-menu');
  
  if (session) {
    // User is logged in
    userMenu.innerHTML = `
      <li><a class="dropdown-item" href="profile.html">Profile</a></li>
      <li><hr class="dropdown-divider"></li>
      <li><a class="dropdown-item" href="orders.html">My Orders</a></li>
      <li><a class="dropdown-item" href="settings.html">Settings</a></li>
      <li><hr class="dropdown-divider"></li>
      <li><a class="dropdown-item" href="#" onclick="logout()">Logout</a></li>
    `;
  } else {
    // User is not logged in
    userMenu.innerHTML = `
      <li><a class="dropdown-item" href="login.html">Login</a></li>
      <li><a class="dropdown-item" href="register.html">Register</a></li>
    `;
  }
}

// Logout function
function logout() {
  localStorage.removeItem('session');
  window.location.href = 'index.html';
}

// Initialize common features
document.addEventListener('DOMContentLoaded', function() {
  updateCartBadge();
  checkSession();
}); 