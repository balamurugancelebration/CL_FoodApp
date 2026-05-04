/**
 * Main application entry point
 */

document.addEventListener('DOMContentLoaded', async () => {
    // Initialize common UI elements (header, footer, cart count)
    await UI.initCommon();

    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';

    // Page-specific initialization
    if (page === 'index.html') {
        initHome();
    } else if (page === 'restaurants.html') {
        initRestaurants();
    } else if (page === 'restaurant.html') {
        initRestaurantDetail();
    } else if (page === 'cart.html') {
        initCart();
    } else if (page === 'checkout.html') {
        initCheckout();
    } else if (page === 'success.html') {
        initSuccess();
    }

    // Initialize Scroll Reveal
    initScrollReveal();
});

function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing after reveal
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with reveal or grid-reveal class
    const revealElements = document.querySelectorAll('.reveal, .grid-reveal');
    revealElements.forEach(el => observer.observe(el));
}

async function initHome() {
    UI.renderCategories('category-list');
    UI.renderRestaurants('featured-restaurants', { featured: true });
}

async function initRestaurants() {
    const params = Utils.getQueryParams();
    UI.renderRestaurants('all-restaurants', { 
        category: params.category,
        search: params.q 
    });

    // Handle search input
    const searchInput = document.getElementById('res-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            UI.renderRestaurants('all-restaurants', { search: e.target.value });
        });
    }
}

async function initRestaurantDetail() {
    const params = Utils.getQueryParams();
    if (params.id) {
        UI.renderRestaurantDetail(params.id);
    }
}

async function initCart() {
    UI.renderCart();
    window.addEventListener('cartUpdated', () => {
        UI.renderCart();
    });
}

async function initCheckout() {
    const totalEl = document.getElementById('checkout-total');
    if (totalEl) {
        totalEl.textContent = `₹${Cart.getTotalPrice()}`;
    }

    const form = document.getElementById('checkout-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, send to server
            Cart.clear();
            location.href = 'success.html';
        });
    }
}

async function initSuccess() {
    // Clear cart just in case
    Cart.clear();
}
