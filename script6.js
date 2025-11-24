// --- Appending to script3.js ---

// ... (existing content of script3.js) ...

// --- Create Bouquet Page Specific Scripts ---
const createBouquetForm = document.getElementById('createBouquetForm');
const backToCatalogBtn = document.getElementById('backToCatalogBtn');

if (createBouquetForm) {
    createBouquetForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission

        const name = document.getElementById('bouquet-name').value;
        const email = document.getElementById('bouquet-email').value;
        const description = document.getElementById('bouquet-description').value;

        // Construct the email subject and body
        const subject = encodeURIComponent('Запрос на создание букета - Everbloom');
        const body = encodeURIComponent(
            `Имя клиента: ${name}\n` +
            `Email: ${email}\n\n` +
            `Описание букета:\n` +
            `${description}`
        );

        // Link to mailto:
        // Replace 'your_email@example.com' with your actual email address
        const mailtoLink = `mailto:your_email@example.com?subject=${subject}&body=${body}`;

        // Open the default email client
        window.location.href = mailtoLink;

        // After opening the email client, you might want to redirect back to catalog
        // or show a confirmation message, as the user might close the email client.
        // For this example, we'll redirect after a short delay to give the user time to see the mailto prompt.
        setTimeout(() => {
            // Redirect back to the catalog page
            window.location.href = 'catalog.html';
        }, 2000); // 2 seconds delay

        // Optionally, you could show a loading spinner or a "sent" message before redirecting
    });
}

if (backToCatalogBtn) {
    backToCatalogBtn.addEventListener('click', () => {
        window.location.href = 'catalog.html'; // Redirect back to catalog page
    });
}
// --- End Create Bouquet Page Scripts ---
// In script3.js

const createBouquetButton = document.getElementById('createBouquetButton');
if (createBouquetButton) {
    createBouquetButton.addEventListener('click', () => {
        window.location.href = 'create-bouquet.html'; // Redirect to the new page
    });
}