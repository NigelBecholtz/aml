// Form Data State
let formData = {
    firstName: '',
    lastName: '',
    email: '',
    identificationToken: '',
    country: '',
    phoneCode: '+92',
    phone: '',
    password: '',
    confirmPassword: '',
    userProfileImage: null,
    commercialName: '',
    fiscalName: '',
    defaultAMLLanguage: 'English',
    businessLogo: null,
    acceptTerms: false,
};

let errors = {};
let showPassword = false;
let showConfirmPassword = false;
let processing = false;

// Password Requirements
const passwordRequirements = [
    { label: 'Contains at least one lower character', regex: /[a-z]/ },
    { label: 'Contains at least one upper character', regex: /[A-Z]/ },
    { label: 'Contains at least one digit character', regex: /[0-9]/ },
    { label: 'Contains at least one special character', regex: /[!@#$%^&*(),.?":{}|<>]/ },
    { label: 'Contains at least 8 characters', regex: null, minLength: 8 },
];

// DOM Elements
const form = document.getElementById('signupForm');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const togglePasswordBtn = document.getElementById('togglePassword');
const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');
const eyeIcon = document.getElementById('eyeIcon');
const eyeOffIcon = document.getElementById('eyeOffIcon');
const eyeConfirmIcon = document.getElementById('eyeConfirmIcon');
const eyeOffConfirmIcon = document.getElementById('eyeOffConfirmIcon');
const userImageInput = document.getElementById('userProfileImage');
const businessLogoInput = document.getElementById('businessLogo');
const uploadUserImageBtn = document.getElementById('uploadUserImage');
const uploadBusinessLogoBtn = document.getElementById('uploadBusinessLogo');
const userImagePreview = document.getElementById('userImagePreview');
const businessLogoPreview = document.getElementById('businessLogoPreview');
const passwordStrength = document.getElementById('passwordStrength');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const passwordRequirementsDiv = document.getElementById('passwordRequirements');
const submitBtn = document.getElementById('submitBtn');
const submitText = document.getElementById('submitText');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Load saved form data from sessionStorage if available
    loadFormDataFromStorage();
    initializeEventListeners();
    updateFormData();
});

// Initialize Event Listeners
function initializeEventListeners() {
    // Form inputs
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        if (input.type !== 'file' && input.type !== 'checkbox' && input.type !== 'submit' && input.type !== 'button') {
            input.addEventListener('input', (e) => {
                handleInputChange(e.target.name, e.target.value);
            });
            input.addEventListener('blur', (e) => {
                clearError(e.target.name);
            });
        }
    });

    // Checkbox
    const acceptTerms = document.getElementById('acceptTerms');
    acceptTerms.addEventListener('change', (e) => {
        formData.acceptTerms = e.target.checked;
        clearError('acceptTerms');
    });

    // Password toggle
    togglePasswordBtn.addEventListener('click', () => togglePassword());
    toggleConfirmPasswordBtn.addEventListener('click', () => toggleConfirmPassword());

    // Password strength
    passwordInput.addEventListener('input', updatePasswordStrength);

    // File uploads - check if elements exist before adding listeners
    if (uploadUserImageBtn && userImageInput) {
        uploadUserImageBtn.addEventListener('click', (e) => {
            e.preventDefault();
            userImageInput.click();
        });
        userImageInput.addEventListener('change', (e) => handleImageUpload('user', e));
    }
    
    if (uploadBusinessLogoBtn && businessLogoInput) {
        uploadBusinessLogoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            businessLogoInput.click();
        });
        businessLogoInput.addEventListener('change', (e) => handleImageUpload('business', e));
    }

    // Form submit
    form.addEventListener('submit', handleSubmit);
}

// Handle Input Change
function handleInputChange(field, value) {
    formData[field] = value;
    clearError(field);
    
    // Update password strength if password changed
    if (field === 'password') {
        updatePasswordStrength();
    }
}

// Clear Error
function clearError(field) {
    if (errors[field]) {
        delete errors[field];
        const errorElement = document.getElementById(`error-${field}`);
        if (errorElement) {
            errorElement.textContent = '';
        }
    }
}

// Show Error
function showError(field, message) {
    errors[field] = message;
    const errorElement = document.getElementById(`error-${field}`);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Toggle Password Visibility
function togglePassword() {
    showPassword = !showPassword;
    passwordInput.type = showPassword ? 'text' : 'password';
    eyeIcon.classList.toggle('hidden', showPassword);
    eyeOffIcon.classList.toggle('hidden', !showPassword);
}

// Toggle Confirm Password Visibility
function toggleConfirmPassword() {
    showConfirmPassword = !showConfirmPassword;
    confirmPasswordInput.type = showConfirmPassword ? 'text' : 'password';
    eyeConfirmIcon.classList.toggle('hidden', showConfirmPassword);
    eyeOffConfirmIcon.classList.toggle('hidden', !showConfirmPassword);
}

// Update Password Strength with animations
function updatePasswordStrength() {
    if (!passwordInput || !passwordStrength || !strengthBar || !strengthText || !passwordRequirementsDiv) {
        return;
    }
    
    const password = passwordInput.value;
    
    if (!password) {
        passwordStrength.classList.add('hidden');
        return;
    }
    
    passwordStrength.classList.remove('hidden');
    
    // Check requirements
    let metCount = 0;
    passwordRequirementsDiv.innerHTML = '';
    
    passwordRequirements.forEach((req, index) => {
        let met = false;
        if (req.regex) {
            met = req.regex.test(password);
        } else if (req.minLength) {
            met = password.length >= req.minLength;
        }
        
        if (met) metCount++;
        
        const reqDiv = document.createElement('div');
        reqDiv.className = `password-requirement ${met ? 'met' : ''}`;
        
        const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        icon.setAttribute('class', 'h-3.5 w-3.5');
        icon.setAttribute('fill', 'none');
        icon.setAttribute('stroke', 'currentColor');
        icon.setAttribute('viewBox', '0 0 24 24');
        
        if (met) {
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('stroke-linecap', 'round');
            path.setAttribute('stroke-linejoin', 'round');
            path.setAttribute('stroke-width', '2');
            path.setAttribute('d', 'M5 13l4 4L19 7');
            icon.setAttribute('stroke', '#10b981');
            icon.appendChild(path);
        } else {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', '12');
            circle.setAttribute('cy', '12');
            circle.setAttribute('r', '10');
            circle.setAttribute('stroke', 'currentColor');
            circle.setAttribute('stroke-width', '2');
            icon.appendChild(circle);
            const line1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line1.setAttribute('x1', '15');
            line1.setAttribute('y1', '9');
            line1.setAttribute('x2', '9');
            line1.setAttribute('y2', '15');
            line1.setAttribute('stroke', 'currentColor');
            line1.setAttribute('stroke-width', '2');
            icon.appendChild(line1);
            const line2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line2.setAttribute('x1', '9');
            line2.setAttribute('y1', '9');
            line2.setAttribute('x2', '15');
            line2.setAttribute('y2', '15');
            line2.setAttribute('stroke', 'currentColor');
            line2.setAttribute('stroke-width', '2');
            icon.appendChild(line2);
        }
        
        const text = document.createTextNode(req.label);
        reqDiv.appendChild(icon);
        reqDiv.appendChild(text);
        passwordRequirementsDiv.appendChild(reqDiv);
    });
    
    // Update strength bar
    const percentage = (metCount / 5) * 100;
    strengthText.textContent = `${metCount}/5`;
    
    strengthBar.classList.remove('weak', 'medium', 'strong');
    if (percentage < 40) {
        strengthBar.classList.add('weak');
    } else if (percentage < 70) {
        strengthBar.classList.add('medium');
    } else {
        strengthBar.classList.add('strong');
    }
}

// Handle Image Upload with preview animation
function handleImageUpload(type, event) {
    const file = event.target.files?.[0];
    if (!file) {
        return;
    }
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        event.target.value = ''; // Clear the input
        return;
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        event.target.value = ''; // Clear the input
        return;
    }
    
    if (type === 'user') {
        formData.userProfileImage = file;
        const reader = new FileReader();
        reader.onerror = () => {
            alert('Error reading image file');
            event.target.value = '';
        };
        reader.onloadend = () => {
            if (reader.result) {
                const preview = userImagePreview;
                preview.innerHTML = '';
                const img = document.createElement('img');
                img.src = reader.result;
                img.alt = 'Profile preview';
                img.style.height = '100%';
                img.style.width = '100%';
                img.style.objectFit = 'cover';
                img.style.borderRadius = '9999px';
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                preview.appendChild(img);
                setTimeout(() => {
                    img.style.opacity = '1';
                }, 10);
            }
        };
        reader.readAsDataURL(file);
    } else if (type === 'business') {
        formData.businessLogo = file;
        const reader = new FileReader();
        reader.onerror = () => {
            alert('Error reading image file');
            event.target.value = '';
        };
        reader.onloadend = () => {
            if (reader.result) {
                const preview = businessLogoPreview;
                preview.innerHTML = '';
                const img = document.createElement('img');
                img.src = reader.result;
                img.alt = 'Logo preview';
                img.style.height = '100%';
                img.style.width = '100%';
                img.style.objectFit = 'cover';
                img.style.borderRadius = '9999px';
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                preview.appendChild(img);
                setTimeout(() => {
                    img.style.opacity = '1';
                }, 10);
            }
        };
        reader.readAsDataURL(file);
    }
}

// Validate Form
function validateForm() {
    errors = {};
    
    // Personal info validation
    if (!formData.firstName.trim()) {
        showError('firstName', 'First name is required');
    }
    if (!formData.lastName.trim()) {
        showError('lastName', 'Last name is required');
    }
    if (!formData.email.trim()) {
        showError('email', 'Email is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        showError('email', 'Please enter a valid email address');
    }
    if (!formData.identificationToken.trim()) {
        showError('identificationToken', 'Identification token is required');
    }
    if (!formData.country) {
        showError('country', 'Country is required');
    }
    if (!formData.phone.trim()) {
        showError('phone', 'Phone number is required');
    }
    if (!formData.password) {
        showError('password', 'Password is required');
    } else {
        const metCount = passwordRequirements.filter(req => {
            if (req.regex) return req.regex.test(formData.password);
            if (req.minLength) return formData.password.length >= req.minLength;
            return false;
        }).length;
        if (metCount < 5) {
            showError('password', 'Password does not meet all requirements');
        }
    }
    if (!formData.confirmPassword) {
        showError('confirmPassword', 'Please confirm your password');
    } else if (formData.password !== formData.confirmPassword) {
        showError('confirmPassword', 'Passwords do not match');
    }
    
    // Business info validation
    if (!formData.commercialName.trim()) {
        showError('commercialName', 'Commercial name is required');
    }
    if (!formData.fiscalName.trim()) {
        showError('fiscalName', 'Fiscal name is required');
    }
    if (!formData.defaultAMLLanguage) {
        showError('defaultAMLLanguage', 'Default AML language is required');
    }
    
    // Terms validation
    if (!formData.acceptTerms) {
        showError('acceptTerms', 'You must accept the terms and conditions');
    }
    
    // If there are errors, scroll to first error field
    if (Object.keys(errors).length > 0) {
        const firstErrorField = Object.keys(errors)[0];
        const errorElement = document.getElementById(firstErrorField);
        if (errorElement) {
            errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            errorElement.focus();
        }
    }
    
    return Object.keys(errors).length === 0;
}

// Update Form Data from Inputs
function updateFormData() {
    formData.firstName = document.getElementById('firstName').value;
    formData.lastName = document.getElementById('lastName').value;
    formData.email = document.getElementById('email').value;
    formData.identificationToken = document.getElementById('identificationToken').value;
    formData.country = document.getElementById('country').value;
    formData.phoneCode = document.getElementById('phoneCode').value;
    formData.phone = document.getElementById('phone').value;
    formData.password = passwordInput.value;
    formData.confirmPassword = confirmPasswordInput.value;
    formData.commercialName = document.getElementById('commercialName').value;
    formData.fiscalName = document.getElementById('fiscalName').value;
    formData.defaultAMLLanguage = document.getElementById('defaultAMLLanguage').value;
    formData.acceptTerms = document.getElementById('acceptTerms').checked;
}

// Handle Form Submit
function handleSubmit(e) {
    e.preventDefault();
    
    updateFormData();
    
    // Validate form before submitting
    if (!validateForm()) {
        return;
    }
    
    processing = true;
    submitBtn.disabled = true;
    submitText.textContent = 'Processing...';
    
    // Create FormData for file uploads
    const formDataToSend = new FormData();
    Object.keys(formData).forEach(key => {
        if (key === 'userProfileImage' || key === 'businessLogo') {
            if (formData[key]) {
                formDataToSend.append(key, formData[key]);
            }
        } else {
            formDataToSend.append(key, formData[key]);
        }
    });
    
    // In a real application, you would send this to your backend
    // For now, we'll just log it and show an alert
    console.log('Form Data:', formData);
    
    // Store form data in sessionStorage for summary page
    // Note: Files can't be stored in sessionStorage, so we store a flag
    const formDataToStore = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        identificationToken: formData.identificationToken,
        country: formData.country,
        phoneCode: formData.phoneCode,
        phone: formData.phone,
        commercialName: formData.commercialName,
        fiscalName: formData.fiscalName,
        defaultAMLLanguage: formData.defaultAMLLanguage,
        acceptTerms: formData.acceptTerms,
        userProfileImage: formData.userProfileImage ? 'uploaded' : null,
        businessLogo: formData.businessLogo ? 'uploaded' : null,
    };
    sessionStorage.setItem('signupFormData', JSON.stringify(formDataToStore));
    
    // Redirect to summary page
    window.location.href = '/signup/summary';
}

// Export form data (for use in summary page if needed)
if (typeof window !== 'undefined') {
    window.signupFormData = formData;
}

// Load Form Data from sessionStorage
function loadFormDataFromStorage() {
    try {
        const savedData = sessionStorage.getItem('signupFormData');
        if (savedData) {
            const parsedData = JSON.parse(savedData);
            
            // Populate formData object
            if (parsedData.firstName) formData.firstName = parsedData.firstName;
            if (parsedData.lastName) formData.lastName = parsedData.lastName;
            if (parsedData.email) formData.email = parsedData.email;
            if (parsedData.identificationToken) formData.identificationToken = parsedData.identificationToken;
            if (parsedData.country) formData.country = parsedData.country;
            if (parsedData.phoneCode) formData.phoneCode = parsedData.phoneCode;
            if (parsedData.phone) formData.phone = parsedData.phone;
            if (parsedData.commercialName) formData.commercialName = parsedData.commercialName;
            if (parsedData.fiscalName) formData.fiscalName = parsedData.fiscalName;
            if (parsedData.defaultAMLLanguage) formData.defaultAMLLanguage = parsedData.defaultAMLLanguage;
            
            // Populate form fields
            const firstNameInput = document.getElementById('firstName');
            const lastNameInput = document.getElementById('lastName');
            const emailInput = document.getElementById('email');
            const identificationTokenInput = document.getElementById('identificationToken');
            const countrySelect = document.getElementById('country');
            const phoneCodeSelect = document.getElementById('phoneCode');
            const phoneInput = document.getElementById('phone');
            const commercialNameInput = document.getElementById('commercialName');
            const fiscalNameInput = document.getElementById('fiscalName');
            const defaultAMLLanguageSelect = document.getElementById('defaultAMLLanguage');
            
            if (firstNameInput && parsedData.firstName) firstNameInput.value = parsedData.firstName;
            if (lastNameInput && parsedData.lastName) lastNameInput.value = parsedData.lastName;
            if (emailInput && parsedData.email) emailInput.value = parsedData.email;
            if (identificationTokenInput && parsedData.identificationToken) identificationTokenInput.value = parsedData.identificationToken;
            if (countrySelect && parsedData.country) countrySelect.value = parsedData.country;
            if (phoneCodeSelect && parsedData.phoneCode) phoneCodeSelect.value = parsedData.phoneCode;
            if (phoneInput && parsedData.phone) phoneInput.value = parsedData.phone;
            if (commercialNameInput && parsedData.commercialName) commercialNameInput.value = parsedData.commercialName;
            if (fiscalNameInput && parsedData.fiscalName) fiscalNameInput.value = parsedData.fiscalName;
            if (defaultAMLLanguageSelect && parsedData.defaultAMLLanguage) defaultAMLLanguageSelect.value = parsedData.defaultAMLLanguage;
            
            // Handle checkbox
            const acceptTermsCheckbox = document.getElementById('acceptTerms');
            if (acceptTermsCheckbox && parsedData.acceptTerms !== undefined) {
                acceptTermsCheckbox.checked = parsedData.acceptTerms;
                formData.acceptTerms = parsedData.acceptTerms;
            }
            
            // Handle image previews if images were uploaded (we can't restore the actual file, but we can show a placeholder)
            if (parsedData.userProfileImage === 'uploaded') {
                // Image was uploaded but we can't restore the file, so we'll leave it empty
                // The user will need to re-upload if they want to change it
            }
            if (parsedData.businessLogo === 'uploaded') {
                // Logo was uploaded but we can't restore the file, so we'll leave it empty
            }
            
            // Update password strength if password exists (though we don't store passwords)
            if (passwordInput && passwordInput.value) {
                updatePasswordStrength();
            }
        }
    } catch (error) {
        console.error('Error loading form data from storage:', error);
    }
}

