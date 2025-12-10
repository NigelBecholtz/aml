<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign Up - IMMOSURANCE</title>
    <link rel="stylesheet" href="{{ asset('signup/styles.css') }}">
</head>
<body>
    <div class="min-h-screen relative bg-gradient">
        <!-- Background Image -->
        <div class="fixed inset-0 z-0 overflow-hidden">
            <div class="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10" style="background-image: url('{{ asset('images/kimmosurance-background.jpg') }}');"></div>
            <div class="absolute inset-0 bg-gradient-overlay"></div>
        </div>
        
        <!-- Header -->
        <header class="sticky top-0 z-50 w-full border-b bg-header backdrop-blur relative">
            <div class="container mx-auto px-4 md:px-6 flex h-16 items-center justify-between">
                <a href="{{ route('home') }}" class="flex items-center pl-2">
                    <img src="{{ asset('images/immosurance-logo.png') }}" alt="IMMOSURANCE" class="h-10 w-auto object-contain">
                </a>
                <div class="flex items-center gap-2">
                    <svg class="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span class="text-sm font-medium">EN</span>
                </div>
            </div>
        </header>

        <main class="container mx-auto px-4 md:px-6 py-8 max-w-4xl relative z-10">
            <!-- Progress Indicator -->
            <div class="mb-8 flex items-center justify-center gap-4">
                <div class="flex items-center gap-2">
                    <div class="progress-step active" id="step1">
                        1
                    </div>
                    <span class="text-sm font-medium text-foreground">Identification</span>
                </div>
                <div class="h-px w-12 bg-muted"></div>
                <div class="flex items-center gap-2">
                    <div class="progress-step" id="step2">
                        2
                    </div>
                    <span class="text-sm font-medium text-muted-foreground">Get started!</span>
                </div>
            </div>

            <!-- Form Card -->
            <div class="form-card">
                <div class="mb-8">
                    <h1 class="text-3xl font-bold text-foreground mb-2">User + Business Information</h1>
                    <p class="text-muted-foreground">Please provide your personal and business details to get started</p>
                </div>

                <form id="signupForm" class="space-y-8">
                    <!-- Personal Information Section -->
                    <div class="space-y-6">
                        <div class="flex items-center gap-3 pb-4 border-b border-border">
                            <div class="icon-circle">
                                <svg class="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                            </div>
                            <div>
                                <h2 class="text-xl font-semibold text-foreground">Personal Information</h2>
                                <p class="text-sm text-muted-foreground">Your individual details</p>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <!-- First Name -->
                            <div class="space-y-2">
                                <label for="firstName" class="text-sm font-medium">
                                    First name <span class="text-destructive">*</span>
                                </label>
                                <input type="text" id="firstName" name="firstName" required tabindex="1" 
                                    class="input-field rounded-3xl" placeholder="Enter your first name">
                                <div class="error-message" id="error-firstName"></div>
                            </div>

                            <!-- Last Name -->
                            <div class="space-y-2">
                                <label for="lastName" class="text-sm font-medium">
                                    Last name <span class="text-destructive">*</span>
                                </label>
                                <input type="text" id="lastName" name="lastName" required tabindex="2" 
                                    class="input-field rounded-3xl" placeholder="Enter your last name">
                                <div class="error-message" id="error-lastName"></div>
                            </div>

                            <!-- Email -->
                            <div class="space-y-2">
                                <label for="email" class="text-sm font-medium">
                                    Email <span class="text-destructive">*</span>
                                </label>
                                <div class="relative">
                                    <svg class="icon-left" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                    </svg>
                                    <input type="email" id="email" name="email" required tabindex="3" 
                                        class="input-field rounded-3xl pl-10" placeholder="Enter your email">
                                </div>
                                <div class="error-message" id="error-email"></div>
                            </div>

                            <!-- Identification Token -->
                            <div class="space-y-2">
                                <label for="identificationToken" class="text-sm font-medium">
                                    Identification token <span class="text-destructive">*</span>
                                </label>
                                <input type="text" id="identificationToken" name="identificationToken" required tabindex="4" 
                                    class="input-field rounded-3xl" placeholder="Enter identification token">
                                <div class="error-message" id="error-identificationToken"></div>
                            </div>

                            <!-- Country -->
                            <div class="space-y-2">
                                <label for="country" class="text-sm font-medium">
                                    Country <span class="text-destructive">*</span>
                                </label>
                                <select id="country" name="country" required tabindex="5" class="select-field rounded-3xl">
                                    <option value="">Select country</option>
                                    <option value="pk">Pakistan</option>
                                    <option value="nl">Netherlands</option>
                                    <option value="be">Belgium</option>
                                    <option value="de">Germany</option>
                                    <option value="fr">France</option>
                                    <option value="us">United States</option>
                                    <option value="uk">United Kingdom</option>
                                </select>
                                <div class="error-message" id="error-country"></div>
                            </div>

                            <!-- Phone -->
                            <div class="space-y-2">
                                <label for="phone" class="text-sm font-medium">
                                    Phone <span class="text-destructive">*</span>
                                </label>
                                <div class="flex gap-2">
                                    <select id="phoneCode" name="phoneCode" tabindex="6" class="select-field w-24 rounded-3xl">
                                        <option value="+92">🇵🇰 +92</option>
                                        <option value="+31">🇳🇱 +31</option>
                                        <option value="+32">🇧🇪 +32</option>
                                        <option value="+49">🇩🇪 +49</option>
                                        <option value="+33">🇫🇷 +33</option>
                                        <option value="+1">🇺🇸 +1</option>
                                        <option value="+44">🇬🇧 +44</option>
                                    </select>
                                    <div class="relative flex-1">
                                        <svg class="icon-left" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                        </svg>
                                        <input type="tel" id="phone" name="phone" required tabindex="7" 
                                            class="input-field rounded-3xl pl-10" placeholder="Phone number">
                                    </div>
                                </div>
                                <div class="error-message" id="error-phone"></div>
                            </div>

                            <!-- Password -->
                            <div class="space-y-2">
                                <label for="password" class="text-sm font-medium">
                                    Password <span class="text-destructive">*</span>
                                </label>
                                <div class="relative">
                                    <svg class="icon-left" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                                    </svg>
                                    <input type="password" id="password" name="password" required tabindex="8" 
                                        class="input-field rounded-3xl pl-10 pr-10" placeholder="Enter password">
                                    <button type="button" id="togglePassword" class="icon-right" tabindex="-1">
                                        <svg id="eyeIcon" class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                        </svg>
                                        <svg id="eyeOffIcon" class="h-4 w-4 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="error-message" id="error-password"></div>
                                <!-- Password Strength Indicator -->
                                <div id="passwordStrength" class="hidden space-y-2 mt-2">
                                    <div class="flex items-center justify-between text-xs">
                                        <span class="text-muted-foreground">Password strength</span>
                                        <span class="text-foreground font-medium" id="strengthText">0/5</span>
                                    </div>
                                    <div class="h-2 bg-muted rounded-full overflow-hidden">
                                        <div id="strengthBar" class="h-full rounded-full transition-all duration-300"></div>
                                    </div>
                                    <div class="space-y-1.5" id="passwordRequirements"></div>
                                </div>
                            </div>

                            <!-- Confirm Password -->
                            <div class="space-y-2">
                                <label for="confirmPassword" class="text-sm font-medium">
                                    Confirm password <span class="text-destructive">*</span>
                                </label>
                                <div class="relative">
                                    <svg class="icon-left" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                                    </svg>
                                    <input type="password" id="confirmPassword" name="confirmPassword" required tabindex="9" 
                                        class="input-field rounded-3xl pl-10 pr-10" placeholder="Confirm password">
                                    <button type="button" id="toggleConfirmPassword" class="icon-right" tabindex="-1">
                                        <svg id="eyeConfirmIcon" class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                        </svg>
                                        <svg id="eyeOffConfirmIcon" class="h-4 w-4 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="error-message" id="error-confirmPassword"></div>
                            </div>
                        </div>

                        <!-- User Profile Image Upload -->
                        <div class="space-y-4">
                            <label class="text-sm font-medium text-primary mb-2 block">User Profile Image</label>
                            <div class="flex items-center gap-4 mt-2">
                                <div class="relative">
                                    <div class="image-preview" id="userImagePreview">
                                        <svg class="h-8 w-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                        </svg>
                                    </div>
                                </div>
                                <button type="button" id="uploadUserImage" class="btn-outline rounded-3xl" tabindex="10">
                                    <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path>
                                    </svg>
                                    Upload image
                                </button>
                                <input type="file" id="userProfileImage" name="userProfileImage" accept="image/*" class="hidden">
                            </div>
                        </div>
                    </div>

                    <!-- Business Information Section -->
                    <div class="space-y-6 pt-8 border-t border-border">
                        <div class="flex items-center gap-3 pb-4">
                            <div class="icon-circle">
                                <svg class="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                </svg>
                            </div>
                            <div>
                                <h2 class="text-xl font-semibold text-foreground">Business Information</h2>
                                <p class="text-sm text-muted-foreground">Your company details</p>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <!-- Commercial Name -->
                            <div class="space-y-2">
                                <label for="commercialName" class="text-sm font-medium">
                                    Commercial name <span class="text-destructive">*</span>
                                </label>
                                <input type="text" id="commercialName" name="commercialName" required tabindex="11" 
                                    class="input-field rounded-3xl" placeholder="Enter commercial name">
                                <div class="error-message" id="error-commercialName"></div>
                            </div>

                            <!-- Fiscal Name -->
                            <div class="space-y-2">
                                <label for="fiscalName" class="text-sm font-medium">
                                    Fiscal name <span class="text-destructive">*</span>
                                </label>
                                <input type="text" id="fiscalName" name="fiscalName" required tabindex="12" 
                                    class="input-field rounded-3xl" placeholder="Enter fiscal name">
                                <div class="error-message" id="error-fiscalName"></div>
                            </div>

                            <!-- Default AML Language -->
                            <div class="space-y-2">
                                <label for="defaultAMLLanguage" class="text-sm font-medium">
                                    Default AML language <span class="text-destructive">*</span>
                                </label>
                                <select id="defaultAMLLanguage" name="defaultAMLLanguage" required tabindex="13" class="select-field rounded-3xl">
                                    <option value="English">English</option>
                                    <option value="Dutch">Dutch</option>
                                    <option value="French">French</option>
                                    <option value="German">German</option>
                                    <option value="Spanish">Spanish</option>
                                </select>
                                <div class="error-message" id="error-defaultAMLLanguage"></div>
                            </div>
                        </div>

                        <!-- Business Logo Upload -->
                        <div class="space-y-4">
                            <label class="text-sm font-medium text-primary mb-2 block">Business Logo</label>
                            <div class="flex items-center gap-4 mt-2">
                                <div class="relative">
                                    <div class="image-preview" id="businessLogoPreview">
                                        <svg class="h-8 w-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                        </svg>
                                    </div>
                                </div>
                                <button type="button" id="uploadBusinessLogo" class="btn-outline rounded-3xl" tabindex="14">
                                    <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path>
                                    </svg>
                                    Business logo
                                </button>
                                <input type="file" id="businessLogo" name="businessLogo" accept="image/*" class="hidden">
                            </div>
                        </div>
                    </div>

                    <!-- Terms and Conditions -->
                    <div class="space-y-4 pt-6 border-t border-border">
                        <div class="flex items-start gap-3 p-4 rounded-3xl bg-muted-30 border border-border">
                            <input type="checkbox" id="acceptTerms" name="acceptTerms" required tabindex="15" class="checkbox-input">
                            <label for="acceptTerms" class="text-sm leading-relaxed cursor-pointer flex-1">
                                By submitting this form, I acknowledge that I have read and agree to the 
                                <a href="/terms" class="text-primary hover:underline font-medium" target="_blank">terms of service and privacy policy</a>
                                <span class="text-destructive">*</span>
                            </label>
                        </div>
                        <div class="error-message" id="error-acceptTerms"></div>
                    </div>

                    <!-- Submit Button -->
                    <div class="flex justify-end gap-4 pt-6">
                        <a href="{{ route('home') }}">
                            <button type="button" class="btn-outline rounded-3xl" tabindex="16">Cancel</button>
                        </a>
                        <button type="submit" id="submitBtn" class="btn-primary rounded-3xl" tabindex="17">
                            <span id="submitText">Next</span>
                            <svg class="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                            </svg>
                        </button>
                    </div>
                </form>
            </div>
        </main>
    </div>

    <script src="{{ asset('signup/script.js') }}"></script>
</body>
</html>

