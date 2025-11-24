// --- Appending to script3.js ---

// ... (existing content of script3.js) ...

// --- Contact Page Specific Scripts ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        console.log('Form Submitted:');
        console.log('Name:', name);
        console.log('Email:', email);
        console.log('Message:', message);

        // In a real application, you would send this data to a server
        // For now, we'll just show a success alert.
        alert('Ваше сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.');

        // Reset the form after submission
        this.reset();
    });
}
// --- End Contact Page Scripts ---