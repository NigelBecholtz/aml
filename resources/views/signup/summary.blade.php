<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Review & Confirm - IMMOSURANCE</title>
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
                        <div class="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-primary text-primary-foreground font-semibold">
                            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>
                        <span class="text-sm font-medium text-foreground">Identification</span>
                    </div>
                    <div class="h-px w-12 bg-primary"></div>
                    <div class="flex items-center gap-2">
                        <div class="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-primary text-primary-foreground font-semibold">
                            2
                        </div>
                        <span class="text-sm font-medium text-foreground">Get started!</span>
                    </div>
            </div>

            <div class="summary-container space-y-6">
                <!-- Header -->
                <div class="text-center space-y-2">
                    <h1 class="text-3xl font-bold text-foreground">Review Your Information</h1>
                    <p class="text-muted-foreground">Please review your details before proceeding to payment</p>
                </div>

                <div class="grid gap-6 lg:grid-cols-3">
                    <!-- Left Column - Details -->
                    <div class="lg:col-span-2 space-y-6">
                        <!-- Personal Information Card -->
                        <div class="summary-card space-y-4">
                            <div class="flex items-center justify-between pb-4 border-b border-border">
                                <div class="flex items-center gap-3">
                                    <div class="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                        <svg class="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h2 class="text-lg font-semibold text-foreground">Personal Information</h2>
                                    </div>
                                </div>
                                <a href="{{ route('signup.index') }}" class="btn-outline text-sm rounded-3xl">
                                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                    </svg>
                                    Edit
                                </a>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div class="space-y-1">
                                    <p class="text-xs text-muted-foreground">First Name</p>
                                    <p class="text-sm font-medium text-foreground" id="summary-firstName"></p>
                                </div>
                                <div class="space-y-1">
                                    <p class="text-xs text-muted-foreground">Last Name</p>
                                    <p class="text-sm font-medium text-foreground" id="summary-lastName"></p>
                                </div>
                                <div class="space-y-1">
                                    <p class="text-xs text-muted-foreground">Email</p>
                                    <div class="flex items-center gap-2">
                                        <svg class="h-3.5 w-3.5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                        </svg>
                                        <p class="text-sm font-medium text-foreground" id="summary-email"></p>
                                    </div>
                                </div>
                                <div class="space-y-1">
                                    <p class="text-xs text-muted-foreground">Phone</p>
                                    <div class="flex items-center gap-2">
                                        <svg class="h-3.5 w-3.5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                        </svg>
                                        <p class="text-sm font-medium text-foreground" id="summary-phone"></p>
                                    </div>
                                </div>
                                <div class="space-y-1">
                                    <p class="text-xs text-muted-foreground">Country</p>
                                    <p class="text-sm font-medium text-foreground" id="summary-country"></p>
                                </div>
                                <div class="space-y-1">
                                    <p class="text-xs text-muted-foreground">Identification Token</p>
                                    <p class="text-sm font-medium text-foreground font-mono text-xs" id="summary-token"></p>
                                </div>
                            </div>
                        </div>

                        <!-- Business Information Card -->
                        <div class="summary-card space-y-4">
                            <div class="flex items-center justify-between pb-4 border-b border-border">
                                <div class="flex items-center gap-3">
                                    <div class="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                        <svg class="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h2 class="text-lg font-semibold text-foreground">Business Information</h2>
                                    </div>
                                </div>
                                <a href="{{ route('signup.index') }}" class="btn-outline text-sm rounded-3xl">
                                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                    </svg>
                                    Edit
                                </a>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div class="space-y-1">
                                    <p class="text-xs text-muted-foreground">Commercial Name</p>
                                    <p class="text-sm font-medium text-foreground" id="summary-commercialName"></p>
                                </div>
                                <div class="space-y-1">
                                    <p class="text-xs text-muted-foreground">Fiscal Name</p>
                                    <p class="text-sm font-medium text-foreground" id="summary-fiscalName"></p>
                                </div>
                                <div class="space-y-1">
                                    <p class="text-xs text-muted-foreground">Default AML Language</p>
                                    <div class="flex items-center gap-2">
                                        <svg class="h-3.5 w-3.5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        <p class="text-sm font-medium text-foreground" id="summary-language"></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Right Column - Pricing -->
                    <div class="lg:col-span-1">
                        <div class="summary-pricing-card space-y-6">
                            <div class="text-center space-y-2 pb-4 border-b border-border">
                                <h3 class="text-lg font-semibold text-foreground">Subscription Plan</h3>
                                <div class="flex items-baseline justify-center gap-2">
                                    <span class="text-3xl font-bold text-primary" id="summary-price">€999</span>
                                    <span class="text-sm text-muted-foreground">/year</span>
                                </div>
                            </div>

                            <div class="space-y-3">
                                <div class="flex items-start gap-3">
                                    <svg class="h-5 w-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                    <div>
                                        <p class="text-sm font-medium text-foreground">One license</p>
                                        <p class="text-xs text-muted-foreground">Per legal entity</p>
                                    </div>
                                </div>
                                <div class="flex items-start gap-3">
                                    <svg class="h-5 w-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                    <div>
                                        <p class="text-sm font-medium text-foreground">Unlimited users</p>
                                        <p class="text-xs text-muted-foreground">Within the same entity</p>
                                    </div>
                                </div>
                                <div class="flex items-start gap-3">
                                    <svg class="h-5 w-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                    <div>
                                        <p class="text-sm font-medium text-foreground">Full AML Platform</p>
                                        <p class="text-xs text-muted-foreground">All features included</p>
                                    </div>
                                </div>
                                <div class="flex items-start gap-3">
                                    <svg class="h-5 w-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                    <div>
                                        <p class="text-sm font-medium text-foreground">Support included</p>
                                        <p class="text-xs text-muted-foreground">24/7 assistance</p>
                                    </div>
                                </div>
                            </div>

                            <div class="pt-4 border-t border-border space-y-3">
                                <div class="flex items-center justify-between text-sm">
                                    <span class="text-muted-foreground">Annual subscription</span>
                                    <span class="font-semibold text-foreground" id="summary-subtotal">€999</span>
                                </div>
                                <div class="flex items-center justify-between text-sm">
                                    <span class="text-muted-foreground">VAT (21%)</span>
                                    <span class="font-semibold text-foreground" id="summary-vat">€210</span>
                                </div>
                                <div class="pt-2 border-t border-border flex items-center justify-between">
                                    <span class="font-semibold text-foreground">Total</span>
                                    <span class="text-xl font-bold text-primary" id="summary-total">€1,209</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex justify-between gap-4 pt-6">
                    <a href="{{ route('signup.index') }}" class="btn-outline rounded-3xl" onclick="event.preventDefault(); window.location.href='{{ route('signup.index') }}'; return false;">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                        </svg>
                        <span>Back</span>
                    </a>
                    <button id="proceedBtn" class="btn-primary rounded-3xl">
                        <span id="proceedText">Proceed to Payment</span>
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15l1.5-1.5m0 0L12 15m-3.5-1.5L12 15m0 0l-3.5 1.5M12 15v-5"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </main>
    </div>

    <script src="{{ asset('signup/summary.js') }}"></script>
</body>
</html>

