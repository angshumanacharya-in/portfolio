document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle Logic ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
        });

        // Close menu when a link is clicked on mobile devices
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-xmark');
                }
            });
        });
    }

    // --- Google Sheets Contact Form Submission Logic ---
    const portfolioForm = document.getElementById('portfolio-form');
    const successPopup = document.getElementById('success-popup');
    const closePopupBtn = document.getElementById('close-popup-btn');
    const visitorNameSpan = document.getElementById('visitor-name');

    if (portfolioForm && successPopup && closePopupBtn) {
        portfolioForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop standard page redirection
            
            const form = this;
            const submitBtn = form.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            // Visual feedback on the submit button
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Extract the visitor name value and display it immediately
            const name = form.querySelector('[name="name"]').value;
            if (visitorNameSpan) {
                visitorNameSpan.textContent = name;
            }

            // Fire structural URL parameters over Google's CORS security layout
            fetch(form.action, {
                method: 'POST',
                mode: 'no-cors', 
                cache: 'no-cache',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: new URLSearchParams(new FormData(form)).toString()
            })
            .then(() => {
                // Instantly pop the modal style overlay center-screen
                successPopup.classList.add('show');
                form.reset(); // Wipe fields clean
            })
            .catch(error => {
                alert('Something went wrong. Please check your network and try again.');
                console.error('Submission Error Details:', error);
            })
            .finally(() => {
                // Restore button state
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });

        // Close popup logic when explicitly clicking the Close button
        closePopupBtn.addEventListener('click', (e) => {
            e.preventDefault();
            successPopup.classList.remove('show');
        });

        // Click outside the card bounding container to dismiss
        successPopup.addEventListener('click', (e) => {
            if (e.target === successPopup) {
                successPopup.classList.remove('show');
            }
        });
    }

    // --- Dynamic Card Redirection Logic ---
    const clickableCards = document.querySelectorAll('.clickable-card');

    clickableCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectUrl = card.getAttribute('data-link');
            if (projectUrl) {
                // Opens the project URL in a brand new tab, mimicking the resume behavior
                window.open(projectUrl, '_blank', 'noopener,noreferrer');
            }
        });
    });
});