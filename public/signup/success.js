// Success Page Script
document.addEventListener('DOMContentLoaded', () => {
    loadFormData();
    animateSuccess();
});

// Load form data from sessionStorage
function loadFormData() {
    const stored = sessionStorage.getItem('signupFormData');
    if (stored) {
        const formData = JSON.parse(stored);
        const userName = `${formData.firstName || ''} ${formData.lastName || ''}`.trim();
        const email = formData.email || '';
        
        if (userName) {
            document.getElementById('success-message').textContent = `Hi ${userName}, your account has been successfully created.`;
        }
        
        if (email) {
            const emailElement = document.getElementById('success-email');
            emailElement.innerHTML = `We've sent a confirmation email to <span class="font-medium text-foreground">${email}</span>`;
        }
    }
}

// Animate success elements
function animateSuccess() {
    const iconContainer = document.querySelector('.success-icon-container');
    const iconCircle = document.querySelector('.success-icon-circle');
    const sparkle = document.querySelector('.success-sparkle');
    const cards = document.querySelectorAll('.next-step-card');
    
    // Animate icon
    if (iconCircle) {
        iconCircle.style.opacity = '0';
        iconCircle.style.transform = 'scale(0.8)';
        setTimeout(() => {
            iconCircle.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            iconCircle.style.opacity = '1';
            iconCircle.style.transform = 'scale(1)';
        }, 200);
    }
    
    // Animate sparkle
    if (sparkle) {
        sparkle.style.opacity = '0';
        sparkle.style.transform = 'scale(0)';
        setTimeout(() => {
            sparkle.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            sparkle.style.opacity = '1';
            sparkle.style.transform = 'scale(1)';
        }, 400);
    }
    
    // Animate cards
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 600 + (index * 100));
    });
}

