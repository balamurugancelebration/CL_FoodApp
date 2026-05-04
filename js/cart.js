/**
 * Cart management logic
 */

const Cart = {
    items: JSON.parse(localStorage.getItem('food_cart')) || [],

    save: () => {
        localStorage.setItem('food_cart', JSON.stringify(Cart.items));
        Cart.updateUI();
    },

    addItem: (item, resId) => {
        const existing = Cart.items.find(i => i.id === item.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            Cart.items.push({
                ...item,
                quantity: 1,
                resId: resId,
                vegClass: item.veg ? 'veg' : 'non-veg'
            });
        }
        Cart.save();
    },

    removeItem: (id) => {
        Cart.items = Cart.items.filter(i => i.id !== id);
        Cart.save();
    },

    updateQuantity: (id, delta) => {
        const item = Cart.items.find(i => i.id === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                Cart.removeItem(id);
            } else {
                Cart.save();
            }
        }
    },

    clear: () => {
        Cart.items = [];
        Cart.save();
    },

    getTotalItems: () => {
        return Cart.items.reduce((total, item) => total + item.quantity, 0);
    },

    getTotalPrice: () => {
        return Cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    updateUI: () => {
        const countEl = document.getElementById('cart-count');
        if (countEl) {
            countEl.textContent = Cart.getTotalItems();
        }
        
        // Dispatch custom event for pages to listen to
        window.dispatchEvent(new CustomEvent('cartUpdated'));
    }
};

// Global function to add to cart (used in templates)
window.addToCart = (itemId, resId) => {
    const restaurant = window.DATA.restaurants.find(r => r.id === resId);
    if (!restaurant) return;
    
    const item = restaurant.menu.find(m => m.id === itemId);
    if (!item) return;
    
    Cart.addItem(item, resId);
    
    // Feedback
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'ADDED';
    btn.style.color = 'var(--primary)';
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.color = 'var(--success)';
    }, 1000);
};

window.updateQuantity = (id, delta) => {
    Cart.updateQuantity(id, delta);
};

window.Cart = Cart;
