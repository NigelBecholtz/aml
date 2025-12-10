'use client';

import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Shield,
    User,
    Building2,
    Mail,
    Phone,
    Globe,
    Lock,
    FileText,
    CheckCircle2,
    ArrowRight,
    ArrowLeft,
    Edit,
    CreditCard,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SummaryData {
    // Personal Information
    firstName: string;
    lastName: string;
    email: string;
    identificationToken: string;
    country: string;
    phoneCode: string;
    phone: string;
    userProfileImage?: string;
    // Business Information
    commercialName: string;
    fiscalName: string;
    defaultAMLLanguage: string;
    businessLogo?: string;
    // Subscription
    subscriptionPrice?: number;
    subscriptionPeriod?: string;
}

interface SummaryProps {
    formData?: SummaryData;
    subscriptionPrice?: number;
    subscriptionPeriod?: string;
}

export default function Summary({ formData, subscriptionPrice = 0, subscriptionPeriod = 'yearly' }: SummaryProps) {
    const [processing, setProcessing] = useState(false);

    // Default data if not passed (for testing)
    const data: SummaryData = formData || {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        identificationToken: 'ID123456',
        country: 'Pakistan',
        phoneCode: '+92',
        phone: '1234567890',
        commercialName: 'Example Company',
        fiscalName: 'Example Company BV',
        defaultAMLLanguage: 'English',
    };

    const annualPrice = subscriptionPrice || 999; // Default price
    const formattedPrice = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 0,
    }).format(annualPrice);

    const handleProceedToPayment = () => {
        setProcessing(true);
        // This would redirect to Stripe checkout
        // For now, we'll simulate navigation
        router.post('/signup/process', {
            ...data,
            subscriptionPrice: annualPrice,
            subscriptionPeriod,
        });
    };

    const getCountryName = (code: string) => {
        const countries: Record<string, string> = {
            pk: 'Pakistan',
            nl: 'Netherlands',
            be: 'Belgium',
            de: 'Germany',
            fr: 'France',
            us: 'United States',
            uk: 'United Kingdom',
        };
        return countries[code] || code;
    };

    return (
        <div className="min-h-screen relative bg-gradient-to-br from-background via-background to-muted/20">
            {/* Background Image */}
            <div className="fixed inset-0 z-0 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
                    style={{
                        backgroundImage: "url('/images/kimmosurance-background.jpg')",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-muted/40" />
            </div>
            
            <Head title="Review & Confirm - IMMOSURANCE" />

            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 relative">
                <div className="container mx-auto px-4 md:px-6 flex h-16 items-center justify-between">
                        <Link href="/" className="flex items-center">
                            <img
                                src="/images/immosurance-logo.png"
                                alt="IMMOSURANCE"
                                className="h-10 w-auto object-contain"
                            />
                        </Link>
                    <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">EN</span>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 md:px-6 py-8 max-w-4xl relative z-10">
                {/* Progress Indicator */}
                <div className="mb-8 flex items-center justify-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-primary text-primary-foreground font-semibold">
                            <CheckCircle2 className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium text-foreground">Identification</span>
                    </div>
                    <div className="h-px w-12 bg-primary" />
                    <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-primary text-primary-foreground font-semibold">
                            2
                        </div>
                        <span className="text-sm font-medium text-foreground">Get started!</span>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    {/* Header */}
                    <div className="text-center space-y-2">
                        <h1 className="text-3xl font-bold text-foreground">Review Your Information</h1>
                        <p className="text-muted-foreground">
                            Please review your details before proceeding to payment
                        </p>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-3">
                        {/* Left Column - Details */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Personal Information Card */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                className="rounded-3xl border border-border bg-card p-6 space-y-4"
                            >
                                <div className="flex items-center justify-between pb-4 border-b border-border">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                            <User className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h2 className="text-lg font-semibold text-foreground">
                                                Personal Information
                                            </h2>
                                        </div>
                                    </div>
                                    <Link href="/signup" method="get">
                                        <Button variant="ghost" size="sm" className="rounded-3xl">
                                            <Edit className="h-4 w-4 mr-2" />
                                            Edit
                                        </Button>
                                    </Link>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">First Name</p>
                                        <p className="text-sm font-medium text-foreground">{data.firstName}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Last Name</p>
                                        <p className="text-sm font-medium text-foreground">{data.lastName}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Email</p>
                                        <div className="flex items-center gap-2">
                                            <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                                            <p className="text-sm font-medium text-foreground">{data.email}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Phone</p>
                                        <div className="flex items-center gap-2">
                                            <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                                            <p className="text-sm font-medium text-foreground">
                                                {data.phoneCode} {data.phone}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Country</p>
                                        <p className="text-sm font-medium text-foreground">
                                            {getCountryName(data.country)}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Identification Token</p>
                                        <p className="text-sm font-medium text-foreground font-mono text-xs">
                                            {data.identificationToken}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Business Information Card */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="rounded-3xl border border-border bg-card p-6 space-y-4"
                            >
                                <div className="flex items-center justify-between pb-4 border-b border-border">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Building2 className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h2 className="text-lg font-semibold text-foreground">
                                                Business Information
                                            </h2>
                                        </div>
                                    </div>
                                    <Link href="/signup" method="get">
                                        <Button variant="ghost" size="sm" className="rounded-3xl">
                                            <Edit className="h-4 w-4 mr-2" />
                                            Edit
                                        </Button>
                                    </Link>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Commercial Name</p>
                                        <p className="text-sm font-medium text-foreground">{data.commercialName}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Fiscal Name</p>
                                        <p className="text-sm font-medium text-foreground">{data.fiscalName}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Default AML Language</p>
                                        <div className="flex items-center gap-2">
                                            <Globe className="h-3.5 w-3.5 text-muted-foreground" />
                                            <p className="text-sm font-medium text-foreground">
                                                {data.defaultAMLLanguage}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Column - Pricing */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="lg:col-span-1"
                        >
                            <div className="rounded-3xl border-2 border-primary bg-card p-6 space-y-6 sticky top-24">
                                <div className="text-center space-y-2 pb-4 border-b border-border">
                                    <h3 className="text-lg font-semibold text-foreground">Subscription Plan</h3>
                                    <div className="flex items-baseline justify-center gap-2">
                                        <span className="text-3xl font-bold text-primary">{formattedPrice}</span>
                                        <span className="text-sm text-muted-foreground">/year</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-medium text-foreground">One license</p>
                                            <p className="text-xs text-muted-foreground">Per legal entity</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-medium text-foreground">Unlimited users</p>
                                            <p className="text-xs text-muted-foreground">Within the same entity</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-medium text-foreground">Full AML Platform</p>
                                            <p className="text-xs text-muted-foreground">All features included</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-medium text-foreground">Support included</p>
                                            <p className="text-xs text-muted-foreground">24/7 assistance</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-border space-y-3">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Annual subscription</span>
                                        <span className="font-semibold text-foreground">{formattedPrice}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">VAT (21%)</span>
                                        <span className="font-semibold text-foreground">
                                            {new Intl.NumberFormat('en-US', {
                                                style: 'currency',
                                                currency: 'EUR',
                                                minimumFractionDigits: 0,
                                            }).format(annualPrice * 0.21)}
                                        </span>
                                    </div>
                                    <div className="pt-2 border-t border-border flex items-center justify-between">
                                        <span className="font-semibold text-foreground">Total</span>
                                        <span className="text-xl font-bold text-primary">
                                            {new Intl.NumberFormat('en-US', {
                                                style: 'currency',
                                                currency: 'EUR',
                                                minimumFractionDigits: 0,
                                            }).format(annualPrice * 1.21)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-between gap-4 pt-6">
                        <Link href="/signup" method="get">
                            <Button variant="outline" className="rounded-3xl" tabIndex={1}>
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back
                            </Button>
                        </Link>
                        <Button
                            onClick={handleProceedToPayment}
                            disabled={processing}
                            className="rounded-3xl"
                            tabIndex={2}
                        >
                            {processing ? (
                                'Processing...'
                            ) : (
                                <>
                                    Proceed to Payment
                                    <CreditCard className="ml-2 h-4 w-4" />
                                </>
                            )}
                        </Button>
                    </div>
                </motion.div>
            </main>
        </div>
    );
}

