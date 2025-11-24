// --- Content of script3.js ---

// Ensure this part is at the top if you have other global scripts
console.log('script3.js is being loaded!');

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOMContentLoaded fired!'); // General log for when the DOM is ready

    // --- Catalog Page Specific Scripts (if you use script3.js for catalog too) ---
    // If your catalog page uses a different script or none, you can remove this block.
    // Assuming for now that script3.js might handle multiple pages' scripts.
    const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('Букет добавлен в корзину!');
        });
    });

    const detailsButtons = document.querySelectorAll('.btn-details');
    detailsButtons.forEach(button => {
        button.addEventListener('click', () => {
            const item = button.closest('.catalog-item');
            const title = item.querySelector('h3').textContent;
            alert(`Переход на страницу деталей для: ${title}`);
        });
    });

    const createBouquetButton = document.querySelector('.btn-create-bouquet');
    if (createBouquetButton) {
        createBouquetButton.addEventListener('click', () => {
            alert('Переход на страницу создания букета...');
        });
    }
    // --- End Catalog Page Scripts ---


    // --- Delivery Page Specific Scripts ---
    const deliveryOptions = document.querySelectorAll('.delivery-option');
    deliveryOptions.forEach(option => {
        option.addEventListener('click', () => {
            console.log(`Selected: ${option.querySelector('h3').textContent}`);
            // You can add visual feedback here if needed, e.g.:
            // deliveryOptions.forEach(opt => opt.classList.remove('selected'));
            // option.classList.add('selected');
        });
    });
    // --- End Delivery Page Scripts ---


    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            // If the link is for the current page and points to an anchor
            if (this.pathname === window.location.pathname && this.hash) {
                e.preventDefault();
                const targetElement = document.querySelector(this.hash);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
            // For links to other pages, the default navigation will happen.
        });
    });
});