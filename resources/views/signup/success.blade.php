<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to IMMOSURANCE</title>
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
            </div>
        </header>

        <main class="container mx-auto px-4 md:px-6 py-12 md:py-16 lg:py-24 relative z-10">
            <div class="max-w-3xl mx-auto">
                <!-- Success Icon and Message -->
                <div class="text-center space-y-6 mb-12">
                    <div class="flex justify-center">
                        <div class="success-icon-container">
                            <div class="success-icon-circle">
                                <svg class="h-12 w-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <div class="success-sparkle">
                                <svg class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div class="space-y-3">
                        <h1 class="text-4xl md:text-5xl font-bold text-foreground">Welcome to IMMOSURANCE!</h1>
                        <p class="text-lg text-muted-foreground max-w-2xl mx-auto text-center" id="success-message">
                            Your account has been successfully created.
                        </p>
                        <p class="text-sm text-muted-foreground text-center" id="success-email"></p>
                    </div>
                </div>

                <!-- Next Steps -->
                <div class="space-y-6">
                    <div class="text-center space-y-2 mb-8">
                        <h2 class="text-2xl font-semibold text-foreground">Next Steps</h2>
                        <p class="text-muted-foreground">Follow these steps to get started with your IMMOSURANCE account</p>
                    </div>

                    <div class="grid gap-4 md:grid-cols-2">
                        <!-- Step 1: Check Email -->
                        <div class="next-step-card">
                            <div class="flex flex-col items-center text-center gap-4">
                                <div class="next-step-icon">
                                    <svg class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                    </svg>
                                </div>
                                <div class="flex-1 space-y-2 w-full">
                                    <h3 class="font-semibold text-foreground">Check your email</h3>
                                    <p class="text-sm text-muted-foreground">We've sent a verification email to confirm your account. Please check your inbox and click the verification link.</p>
                                    <div class="flex justify-center">
                                        <a href="#" class="btn-outline text-sm rounded-3xl inline-flex items-center">
                                            Check Email
                                            <svg class="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Step 2: Complete Profile -->
                        <div class="next-step-card">
                            <div class="flex flex-col items-center text-center gap-4">
                                <div class="next-step-icon">
                                    <svg class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                    </svg>
                                </div>
                                <div class="flex-1 space-y-2 w-full">
                                    <h3 class="font-semibold text-foreground">Complete your profile</h3>
                                    <p class="text-sm text-muted-foreground">Add additional information to your profile to get the most out of IMMOSURANCE.</p>
                                    <div class="flex justify-center">
                                        <a href="/dashboard" class="btn-outline text-sm rounded-3xl inline-flex items-center">
                                            Go to Profile
                                            <svg class="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Step 3: Configure Settings -->
                        <div class="next-step-card">
                            <div class="flex flex-col items-center text-center gap-4">
                                <div class="next-step-icon">
                                    <svg class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    </svg>
                                </div>
                                <div class="flex-1 space-y-2 w-full">
                                    <h3 class="font-semibold text-foreground">Configure your settings</h3>
                                    <p class="text-sm text-muted-foreground">Set up your AML preferences, notification settings, and customize your workspace.</p>
                                    <div class="flex justify-center">
                                        <a href="/settings" class="btn-outline text-sm rounded-3xl inline-flex items-center">
                                            Configure Settings
                                            <svg class="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Step 4: Review Documentation -->
                        <div class="next-step-card">
                            <div class="flex flex-col items-center text-center gap-4">
                                <div class="next-step-icon">
                                    <svg class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                    </svg>
                                </div>
                                <div class="flex-1 space-y-2 w-full">
                                    <h3 class="font-semibold text-foreground">Review documentation</h3>
                                    <p class="text-sm text-muted-foreground">Read our comprehensive guides to learn how to use the platform effectively.</p>
                                    <div class="flex justify-center">
                                        <a href="/docs" class="btn-outline text-sm rounded-3xl inline-flex items-center">
                                            View Docs
                                            <svg class="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- CTA Section -->
                <div class="mt-12 text-center space-y-6">
                    <div class="success-cta-card">
                        <h3 class="text-xl font-semibold text-foreground">Ready to get started?</h3>
                        <p class="text-muted-foreground max-w-md mx-auto">Access your dashboard and start managing your AML compliance with IMMOSURANCE.</p>
                        <div class="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="/dashboard" class="btn-primary rounded-3xl inline-flex items-center justify-center">
                                Go to Dashboard
                                <svg class="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                                </svg>
                            </a>
                            <a href="{{ route('platform') }}" class="btn-outline rounded-3xl inline-flex items-center justify-center">
                                Learn More
                            </a>
                        </div>
                    </div>

                    <div class="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        <span>Need help? Contact our support team</span>
                        <a href="/contact" class="text-primary hover:underline font-medium">here</a>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <script src="{{ asset('signup/success.js') }}"></script>
</body>
</html>

