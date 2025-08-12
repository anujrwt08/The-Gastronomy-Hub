document.addEventListener('DOMContentLoaded', () => {
    // Get the mobile menu toggle button and the main navigation list
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    // Add a click event listener to the menu toggle button
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            // Toggle the 'hidden' class on the main navigation list
            // This will show/hide the menu based on its current state
            mainNav.classList.toggle('hidden');

            // Optionally, you can also toggle an 'active' class for styling purposes
            // menuToggle.classList.toggle('active');
        });

        // Optional: Close the mobile menu when a navigation link is clicked
        // This improves user experience on mobile devices
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Check if the menu is currently visible (not hidden)
                if (!mainNav.classList.contains('hidden')) {
                    mainNav.classList.add('hidden'); // Hide the menu
                    // menuToggle.classList.remove('active'); // Remove active state from toggle button
                }
            });
        });
    } else {
        console.error("Error: Menu toggle button or main navigation not found.");
    }

    // Handle form submission for the reservation form
    const reservationForm = document.querySelector('#reservations form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent the default form submission

            // Gather form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;
            const message = document.getElementById('message').value;

            // Basic validation (you can add more complex validation as needed)
            if (!name || !email || !date || !time || !guests) {
                showModalMessage('Please fill in all required fields.', 'error');
                return;
            }

            // In a real application, you would send this data to a server
            // For this example, we'll just log it and show a success message
            console.log('Reservation Details:', {
                name,
                email,
                phone,
                date,
                time,
                guests,
                message
            });

            // Show a success message to the user
            showModalMessage('Your reservation has been submitted successfully!', 'success');

            // Clear the form fields after successful submission
            reservationForm.reset();
        });
    } else {
        console.error("Error: Reservation form not found.");
    }

    /**
     * Displays a custom modal message to the user.
     * @param {string} msg - The message to display.
     * @param {string} type - The type of message ('success' or 'error').
     */
    function showModalMessage(msg, type) {
        // Create modal elements
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000]';
        modalOverlay.id = 'message-modal-overlay';

        const modalContent = document.createElement('div');
        modalContent.className = 'bg-white p-8 rounded-lg shadow-2xl max-w-sm w-full text-center relative';

        const messageText = document.createElement('p');
        messageText.className = `text-xl font-semibold mb-6 ${type === 'success' ? 'text-green-600' : 'text-red-600'}`;
        messageText.textContent = msg;

        const closeButton = document.createElement('button');
        closeButton.className = 'bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-6 rounded-md transition duration-300 transform hover:scale-105';
        closeButton.textContent = 'OK';
        closeButton.addEventListener('click', () => {
            modalOverlay.remove(); // Remove the modal when OK is clicked
        });

        // Assemble the modal
        modalContent.appendChild(messageText);
        modalContent.appendChild(closeButton);
        modalOverlay.appendChild(modalContent);

        // Append to body
        document.body.appendChild(modalOverlay);

        // Optional: Automatically close after a few seconds for success messages
        if (type === 'success') {
            setTimeout(() => {
                if (modalOverlay.parentNode) {
                    modalOverlay.remove();
                }
            }, 3000); // Close after 3 seconds
        }
    }
});
