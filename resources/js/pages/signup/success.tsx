'use client';

import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Shield,
    CheckCircle2,
    ArrowRight,
    Mail,
    FileText,
    User,
    Settings,
    Globe,
    Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SuccessProps {
    email?: string;
    userName?: string;
}

export default function Success({ email, userName }: SuccessProps) {
    const nextSteps = [
        {
            icon: Mail,
            title: 'Check your email',
            description: 'We\'ve sent a verification email to confirm your account. Please check your inbox and click the verification link.',
            action: 'Check Email',
            href: '#',
        },
        {
            icon: User,
            title: 'Complete your profile',
            description: 'Add additional information to your profile to get the most out of IMMOSURANCE.',
            action: 'Go to Profile',
            href: '/dashboard',
        },
        {
            icon: Settings,
            title: 'Configure your settings',
            description: 'Set up your AML preferences, notification settings, and customize your workspace.',
            action: 'Configure Settings',
            href: '/settings',
        },
        {
            icon: FileText,
            title: 'Review documentation',
            description: 'Read our comprehensive guides to learn how to use the platform effectively.',
            action: 'View Docs',
            href: '/docs',
        },
    ];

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
            
            <Head title="Welcome to IMMOSURANCE" />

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
                </div>
            </header>

            <main className="container mx-auto px-4 md:px-6 py-12 md:py-16 lg:py-24 relative z-10">
                <div className="max-w-3xl mx-auto">
                    {/* Success Icon and Message */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="text-center space-y-6 mb-12"
                    >
                        <div className="flex justify-center">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                                className="relative"
                            >
                                <div className="h-24 w-24 rounded-full bg-green-500/10 flex items-center justify-center">
                                    <CheckCircle2 className="h-12 w-12 text-green-500" />
                                </div>
                                <motion.div
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                    className="absolute -top-2 -right-2"
                                >
                                    <Sparkles className="h-6 w-6 text-primary" />
                                </motion.div>
                            </motion.div>
                        </div>

                        <div className="space-y-3">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-4xl md:text-5xl font-bold text-foreground"
                            >
                                Welcome to IMMOSURANCE!
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="text-lg text-muted-foreground max-w-2xl mx-auto"
                            >
                                {userName
                                    ? `Hi ${userName}, your account has been successfully created.`
                                    : 'Your account has been successfully created.'}
                            </motion.p>
                            {email && (
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="text-sm text-muted-foreground"
                                >
                                    We've sent a confirmation email to{' '}
                                    <span className="font-medium text-foreground">{email}</span>
                                </motion.p>
                            )}
                        </div>
                    </motion.div>

                    {/* Next Steps */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="text-center space-y-2 mb-8">
                            <h2 className="text-2xl font-semibold text-foreground">Next Steps</h2>
                            <p className="text-muted-foreground">
                                Follow these steps to get started with your IMMOSURANCE account
                            </p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            {nextSteps.map((step, index) => {
                                const Icon = step.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.7 + index * 0.1 }}
                                        className="rounded-3xl border border-border bg-card p-6 space-y-4 hover:shadow-lg transition-shadow"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                                                <Icon className="h-6 w-6 text-primary" />
                                            </div>
                                            <div className="flex-1 space-y-2">
                                                <h3 className="font-semibold text-foreground">{step.title}</h3>
                                                <p className="text-sm text-muted-foreground">{step.description}</p>
                                                <Link href={step.href}>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="rounded-3xl -ml-2 mt-2"
                                                    >
                                                        {step.action}
                                                        <ArrowRight className="ml-2 h-4 w-4" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* CTA Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.1 }}
                        className="mt-12 text-center space-y-6"
                    >
                        <div className="rounded-3xl border-2 border-primary bg-primary/5 p-8 space-y-4">
                            <h3 className="text-xl font-semibold text-foreground">
                                Ready to get started?
                            </h3>
                            <p className="text-muted-foreground max-w-md mx-auto">
                                Access your dashboard and start managing your AML compliance with IMMOSURANCE.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/dashboard">
                                    <Button size="lg" className="rounded-3xl">
                                        Go to Dashboard
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                                <Link href="/platform">
                                    <Button variant="outline" size="lg" className="rounded-3xl">
                                        Learn More
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                            <Globe className="h-4 w-4" />
                            <span>Need help? Contact our support team</span>
                            <Link href="/contact" className="text-primary hover:underline font-medium">
                                here
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
}

