// --- Appending to script3.js ---

// ... (existing content of script3.js) ...

// --- Cart Page Specific Scripts ---

// Sample product data (this would normally come from a backend or catalog data)
// We'll use simpler names for demonstration
const products = [
    { id: 1, name: "Нежный рассвет", price: 5500, image: "https://via.placeholder.com/100x100/D3DEDC/557F61?text=Букет+1" },
    { id: 2, name: "Лесная сказка", price: 4800, image: "https://via.placeholder.com/100x100/E0E0E0/557F61?text=Букет+2" },
    { id: 3, name: "Солнечный день", price: 6200, image: "https://via.placeholder.com/100x100/F0E6E0/557F61?text=Букет+3" },
    { id: 4, name: "Лавандовая мечта", price: 4000, image: "https://via.placeholder.com/100x100/EFEFEF/557F61?text=Букет+4" },
    { id: 5, name: "Ягодный микс", price: 5800, image: "https://via.placeholder.com/100x100/D0E0D0/557F61?text=Букет+5" },
    { id: 6, name: "Белый минимализм", price: 7000, image: "https://via.placeholder.com/100x100/EAEAEA/557F61?text=Букет+6" },
    { id: 7, name: "Осенний уют", price: 5200, image: "https://via.placeholder.com/100x100/F5F5DC/557F61?text=Букет+7" },
    { id: 8, name: "Сиреневая нежность", price: 4700, image: "https://via.placeholder.com/100x100/EDE0D0/557F61?text=Букет+8" },
    { id: 9, name: "Экзотик", price: 7500, image: "https://via.placeholder.com/100x100/E8F1EC/557F61?text=Букет+9" },
];

let cart = []; // Array to hold cart items { productId, quantity }

const cartItemsContainer = document.querySelector('.cart-items-container');
const totalPriceElement = document.getElementById('totalPrice');
const cartCountElement = document.querySelector('.cart-count');

// Function to render the cart items on the cart page
function renderCart() {
    if (!cartItemsContainer || !totalPriceElement || !cartCountElement) return; // Exit if not on cart page

    cartItemsContainer.innerHTML = ''; // Clear existing items
    let currentTotalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="cart-empty-message">Ваша корзина пока пуста.</div>';
    } else {
        cart.forEach(item => {
            const product = products.find(p => p.id === item.productId);
            if (product) {
                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                itemElement.dataset.productId = product.id; // Store product ID

                const itemTotalPrice = product.price * item.quantity;
                currentTotalPrice += itemTotalPrice;

                itemElement.innerHTML = `
                    <img src="" alt="${product.name}">
                    <div class="cart-item-details">
                        <h3>${product.name}</h3>
                        <p class="price">${product.price.toLocaleString('ru-RU')} ₽</p>
                        <div class="cart-item-quantity">
                            <label for="quantity-${product.id}">Кол-во:</label>
                            <input type="number" id="quantity-${product.id}" value="${item.quantity}" min="1" data-product-id="${product.id}">
                        </div>
                    </div>
                    <div class="cart-item-actions">
                        <p class="item-total-price">${itemTotalPrice.toLocaleString('ru-RU')} ₽</p>
                        <button class="btn-remove-item" data-product-id="${product.id}">Удалить</button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemElement);
            }
        });
    }

    totalPriceElement.textContent = `${currentTotalPrice.toLocaleString('ru-RU')} ₽`;
    cartCountElement.textContent = cart.reduce((sum, item) => sum + item.quantity, 0); // Update header cart count
}

// Function to add an item to the cart
function addToCart(productId, quantity = 1) {
    const existingItemIndex = cart.findIndex(item => item.productId === productId);

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push({ productId: productId, quantity: quantity });
    }
    updateCartUI();
    console.log("Item added to cart:", cart);

    // --- Basic "Animation" Feedback ---
    // Find the button that was clicked
    const addButton = document.querySelector(`button.btn-add-to-cart[data-product-id="${productId}"]`);
    if (addButton) {
        // Create a temporary element to simulate the "flying" effect
        const flyout = document.createElement('div');
        flyout.className = 'flyout-item';

        // Get coordinates of the add button
        const rect = addButton.getBoundingClientRect();
        flyout.style.left = `${rect.left + rect.width / 2}px`;
        flyout.style.top = `${rect.top + rect.height / 2}px`;

        // Append to body to ensure it's not constrained by parent overflow
        document.body.appendChild(flyout);

        // Trigger a small animation
        requestAnimationFrame(() => {
            // Target coordinates: Header cart icon
            const cartIcon = document.querySelector('.header .cart');
            if (cartIcon) {
                const cartRect = cartIcon.getBoundingClientRect();
                flyout.style.transform = `translate(${cartRect.left - rect.left}px, ${cartRect.top - rect.top}px) scale(0.5)`;
                flyout.style.opacity = '0';
            }
        });

        // Remove the flyout element after animation
        flyout.addEventListener('transitionend', () => {
            flyout.remove();
        });
    }
    // --- End Animation Feedback ---
}

// Function to update the cart count in the header and re-render cart if on cart page
function updateCartUI() {
    // Update the count in the header cart icon
    const currentCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountElement) {
        cartCountElement.textContent = currentCartCount;
    }

    // If we are on the cart page, re-render the cart items
    if (cartItemsContainer) {
        renderCart();
    }
}

// Function to remove an item from the cart
function removeItemFromCart(productId) {
    cart = cart.filter(item => item.productId !== productId);
    updateCartUI();
}

// Event listener for updating quantity in the cart page
document.addEventListener('click', function(event) {
    // Quantity change
    if (event.target.type === 'number' && event.target.closest('.cart-item')) {
        const productId = parseInt(event.target.dataset.productId);
        const newQuantity = parseInt(event.target.value);
        if (!isNaN(newQuantity) && newQuantity >= 1) {
            const itemIndex = cart.findIndex(item => item.productId === productId);
            if (itemIndex > -1) {
                cart[itemIndex].quantity = newQuantity;
                renderCart(); // Re-render to update item total price
            }
        } else {
            event.target.value = cart.find(item => item.productId === productId)?.quantity || 1; // Revert to old value if invalid
        }
    }

    // Remove item
    if (event.target.classList.contains('btn-remove-item')) {
        const productId = parseInt(event.target.dataset.productId);
        removeItemFromCart(productId);
    }
});

// Event listeners for "Add to Cart" buttons (on catalog page)
// Ensure these are attached if catalog.html is also using script3.js
const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        // In a real scenario, you'd get the product ID from a data attribute on the button
        // For this example, let's assume a data-product-id attribute exists.
        // If not, you might need to find the product ID from its parent .catalog-item
        const productId = parseInt(button.dataset.productId); // Assuming data-product-id="1" etc.

        // If button doesn't have data-product-id, find it from parent .catalog-item
        if (isNaN(productId)) {
            const catalogItem = button.closest('.catalog-item');
            if (catalogItem) {
                // Assuming catalog items have a data-product-id attribute
                const itemProductId = parseInt(catalogItem.dataset.productId);
                if (!isNaN(itemProductId)) {
                    addToCart(itemProductId);
                } else {
                    console.error("Could not find product ID for add to cart button.");
                }
            } else {
                console.error("Could not find product ID for add to cart button.");
            }
        } else {
            addToCart(productId); // If button had data-product-id
        }

        // Trigger visual feedback for adding to cart
        // The actual animation is handled within addToCart function
    });
});


// Initialize cart (load from storage if available, or start empty)
// For this example, we start empty and update the header count
function initializeCart() {
    // Simulate loading cart data if available (e.g., from localStorage)
    // For now, cart is initialized as an empty array above.
    // We still need to render the current cart state (empty or loaded)
    updateCartUI();
}

// --- Flyout Animation Styles (Add these to style3.css) ---
/*
.flyout-item {
    position: fixed;
    background-color: var(--primary-color);
    color: var(--white-color);
    border-radius: 8px;
    padding: 5px 10px;
    font-size: 0.8em;
    font-weight: bold;
    pointer-events: none; // So it doesn't interfere with mouse events
    opacity: 1;
    transition: transform 0.6s ease-in-out, opacity 0.6s ease-in-out;
    z-index: 9999; // Ensure it's on top of everything
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    white-space: nowrap; // Prevent text wrapping
}
*/
// --- End Flyout Animation Styles ---


document.addEventListener('DOMContentLoaded', () => {
    // ... (existing DOMContentLoaded code) ...

    initializeCart(); // Initialize cart state when the page loads

    // If on the cart page, render the cart items
    if (document.querySelector('.cart-section')) {
        renderCart();

        // Event listeners for quantity changes and remove item
        // These are now delegated via document click listener above for better performance
    }

    // Event listeners for "Add to Cart" buttons
    // These are handled globally when the script loads
});