/**
 * Utility functions for the Food Delivery App
 */

const Utils = {
    /**
     * Replaces placeholders in a template string with data
     * @param {string} template - The HTML template string
     * @param {Object} data - Data object to fill placeholders
     * @returns {string} - Rendered HTML
     */
    render: (template, data) => {
        let rendered = template;
        for (const key in data) {
            const regex = new RegExp(`{{${key}}}`, 'g');
            rendered = rendered.replace(regex, data[key]);
        }
        return rendered;
    },

    /**
     * Fetches a component template from the components folder
     * @param {string} name - Component name (without .html)
     * @returns {Promise<string>}
     */
    getTemplate: async (name) => {
        try {
            const response = await fetch(`components/${name}.html?v=${Math.random()}`);
            return await response.text();
        } catch (error) {
            console.error(`Error loading template ${name}:`, error);
            return '';
        }
    },

    /**
     * Gets query parameters from URL
     * @returns {Object}
     */
    getQueryParams: () => {
        const params = {};
        const search = window.location.search.substring(1);
        if (search) {
            search.split('&').forEach(pair => {
                const [key, value] = pair.split('=');
                params[key] = decodeURIComponent(value);
            });
        }
        return params;
    },

    /**
     * Formats currency
     * @param {number} amount 
     * @returns {string}
     */
    formatPrice: (amount) => {
        return `₹${amount}`;
    }
};

window.Utils = Utils;
