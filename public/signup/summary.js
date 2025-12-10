// Summary Page Script
let formData = {};
let processing = false;

// Country names mapping
const countryNames = {
    pk: 'Pakistan',
    nl: 'Netherlands',
    be: 'Belgium',
    de: 'Germany',
    fr: 'France',
    us: 'United States',
    uk: 'United Kingdom',
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFormData();
    populateSummary();
    initializeEventListeners();
});

// Load form data from sessionStorage
function loadFormData() {
    const stored = sessionStorage.getItem('signupFormData');
    if (stored) {
        formData = JSON.parse(stored);
    } else {
        // Default data if no data found
        formData = {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@example.com',
            identificationToken: 'ID123456',
            country: 'nl',
            phoneCode: '+31',
            phone: '1234567890',
            commercialName: 'Example Company',
            fiscalName: 'Example Company BV',
            defaultAMLLanguage: 'English',
        };
    }
}

// Populate summary fields
function populateSummary() {
    // Personal Information
    document.getElementById('summary-firstName').textContent = formData.firstName || '';
    document.getElementById('summary-lastName').textContent = formData.lastName || '';
    document.getElementById('summary-email').textContent = formData.email || '';
    document.getElementById('summary-phone').textContent = `${formData.phoneCode || ''} ${formData.phone || ''}`;
    document.getElementById('summary-country').textContent = countryNames[formData.country] || formData.country || '';
    document.getElementById('summary-token').textContent = formData.identificationToken || '';
    
    // Business Information
    document.getElementById('summary-commercialName').textContent = formData.commercialName || '';
    document.getElementById('summary-fiscalName').textContent = formData.fiscalName || '';
    document.getElementById('summary-language').textContent = formData.defaultAMLLanguage || '';
    
    // Pricing
    const subscriptionPrice = 999; // EUR per year
    const vat = subscriptionPrice * 0.21;
    const total = subscriptionPrice + vat;
    
    document.getElementById('summary-price').textContent = `€${subscriptionPrice.toLocaleString()}`;
    document.getElementById('summary-subtotal').textContent = `€${subscriptionPrice.toLocaleString()}`;
    document.getElementById('summary-vat').textContent = `€${Math.round(vat).toLocaleString()}`;
    document.getElementById('summary-total').textContent = `€${Math.round(total).toLocaleString()}`;
}

// Initialize Event Listeners
function initializeEventListeners() {
    const proceedBtn = document.getElementById('proceedBtn');
    proceedBtn.addEventListener('click', handleProceedToPayment);
}

// Handle Proceed to Payment
function handleProceedToPayment() {
    processing = true;
    const proceedBtn = document.getElementById('proceedBtn');
    const proceedText = document.getElementById('proceedText');
    
    proceedBtn.disabled = true;
    proceedText.textContent = 'Processing...';
    
    // In a real application, this would redirect to Stripe checkout
    // For now, redirect to success page
    setTimeout(() => {
        window.location.href = '/signup/success';
    }, 1000);
}

