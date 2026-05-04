/**
 * UI Rendering logic
 */

const UI = {
    /**
     * Common components that appear on every page
     */
    initCommon: async () => {
        const headerTpl = await Utils.getTemplate('header');
        const footerTpl = await Utils.getTemplate('footer');
        document.body.insertAdjacentHTML('afterbegin', headerTpl);
        document.body.insertAdjacentHTML('beforeend', footerTpl);
        
        Cart.updateUI();
        UI.setActiveNavLink();
    },

    setActiveNavLink: () => {
        const path = window.location.pathname;
        const page = path.split('/').pop() || 'index.html';
        
        // Desktop nav
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('href') === page) {
                link.classList.add('active');
            }
        });

        // Mobile bottom nav
        document.querySelectorAll('.bottom-nav-item').forEach(link => {
            if (link.getAttribute('href') === page) {
                link.classList.add('active');
            }
        });
    },

    renderCategories: async (containerId) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        let html = '';
        DATA.categories.forEach(cat => {
            html += `
                <div class="category-item" onclick="location.href='restaurants.html?category=${cat.id}'">
                    <div class="category-img">
                        <img src="${cat.image}" alt="${cat.name}">
                    </div>
                    <span class="category-name">${cat.name}</span>
                </div>
            `;
        });
        container.innerHTML = html;
    },

    renderRestaurants: async (containerId, filter = null) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        const template = await Utils.getTemplate('restaurant-card');
        let html = '';
        
        let filtered = DATA.restaurants;
        if (filter) {
            if (filter.featured) filtered = filtered.filter(r => r.featured);
            if (filter.category) filtered = filtered.filter(r => r.cuisines.includes(filter.category));
            if (filter.search) {
                const q = filter.search.toLowerCase();
                filtered = filtered.filter(r => 
                    r.name.toLowerCase().includes(q) || 
                    r.cuisines.some(c => c.toLowerCase().includes(q))
                );
            }
        }

        if (filtered.length === 0) {
            container.innerHTML = '<p class="text-center mt-4">No restaurants found.</p>';
            return;
        }

        filtered.forEach(res => {
            html += Utils.render(template, {
                ...res,
                cuisines: res.cuisines.join(', ')
            });
        });
        container.innerHTML = html;
    },

    renderRestaurantDetail: async (resId) => {
        const res = DATA.restaurants.find(r => r.id === resId);
        if (!res) return;

        // Render restaurant info
        document.getElementById('res-name').textContent = res.name;
        document.getElementById('res-cuisines').textContent = res.cuisines.join(', ');
        document.getElementById('res-rating').innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg> ${res.rating}`;
        document.getElementById('res-time').textContent = `${res.deliveryTime} MINS`;
        document.getElementById('res-cost').textContent = `₹${res.costForTwo} FOR TWO`;

        // Render menu
        const container = document.getElementById('menu-items');
        const template = await Utils.getTemplate('food-card');
        let html = '';
        
        res.menu.forEach(item => {
            html += Utils.render(template, {
                ...item,
                resId: res.id,
                vegClass: item.veg ? 'veg' : 'non-veg'
            });
        });
        container.innerHTML = html;
    },

    renderCart: async () => {
        const container = document.getElementById('cart-items-list');
        const totalEl = document.getElementById('cart-total-price');
        if (!container) return;

        if (Cart.items.length === 0) {
            container.innerHTML = '<div class="text-center py-4"><p>Your cart is empty</p><a href="restaurants.html" class="btn btn-primary mt-2">Browse Restaurants</a></div>';
            totalEl.textContent = '₹0';
            return;
        }

        const template = await Utils.getTemplate('cart-item');
        let html = '';
        
        Cart.items.forEach(item => {
            html += Utils.render(template, {
                ...item,
                total: item.price * item.quantity
            });
        });
        
        container.innerHTML = html;
        totalEl.textContent = `₹${Cart.getTotalPrice()}`;
    }
};

window.UI = UI;
