document.addEventListener('DOMContentLoaded', () => {
    // Select all navigation links
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Prevent default anchor jump behavior
            event.preventDefault();

            // Get the target ID from the data-target attribute (e.g., 'activity1')
            const targetId = this.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Smooth scroll to the target section
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Adjust 70px for header clearance
                    behavior: 'smooth'
                });
            }
        });
    });
});