document.addEventListener('DOMContentLoaded', () => {
    console.log('Catalog page loaded!');

    // Example: Handling button clicks
    const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('Букет добавлен в корзину!');
            // In a real application, you would add the item to a cart array/object
        });
    });

    const detailsButtons = document.querySelectorAll('.btn-details');
    detailsButtons.forEach(button => {
        button.addEventListener('click', () => {
            const item = button.closest('.catalog-item');
            const title = item.querySelector('h3').textContent;
            alert(`Переход на страницу деталей для: ${title}`);
            // In a real application, you would redirect to a product detail page
        });
    });

    const createBouquetButton = document.querySelector('.btn-create-bouquet');
    if (createBouquetButton) {
        createBouquetButton.addEventListener('click', () => {
            alert('Переход на страницу создания букета...');
            // In a real application, you would redirect to a custom bouquet builder page
        });
    }

    // Smooth scrolling for navigation links (if you were to implement actual links)
    document.querySelectorAll('.nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});