'use client';

import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Menu, X, Shield, Linkedin, Twitter, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PublicLayoutProps {
    children: React.ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <div className="flex min-h-screen flex-col bg-gradient-to-br from-background via-background to-muted/20">
            {/* Header */}
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={`sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ${scrollY > 50 ? 'shadow-md' : ''}`}
            >
                <div className="container mx-auto px-4 md:px-6 flex h-16 items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="flex items-center">
                            <img
                                src="/images/immosurance-logo.png"
                                alt="IMMOSURANCE"
                                className="h-10 w-auto object-contain"
                            />
                        </Link>
                    </div>
                    <nav className="hidden md:flex gap-3">
                        <Link
                            href="/"
                            className="text-sm font-medium transition-colors hover:text-primary"
                        >
                            Home
                        </Link>
                        <Link
                            href="/platform"
                            className="text-sm font-medium transition-colors hover:text-primary"
                        >
                            Platform
                        </Link>
                        <Link
                            href="/pricing"
                            className="text-sm font-medium transition-colors hover:text-primary"
                        >
                            Pricing
                        </Link>
                        <Link
                            href="/blog"
                            className="text-sm font-medium transition-colors hover:text-primary"
                        >
                            Blog
                        </Link>
                        <Link
                            href="#contact"
                            className="text-sm font-medium transition-colors hover:text-primary"
                        >
                            Contact
                        </Link>
                    </nav>
                    <div className="hidden md:flex items-center gap-3">
                        <Link href="/login">
                            <Button variant="outline" size="sm" className="rounded-3xl">
                                Log In
                            </Button>
                        </Link>
                        <Link href="/signup">
                            <Button size="sm" className="rounded-3xl">Get Started</Button>
                        </Link>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </Button>
                </div>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t bg-background"
                    >
                        <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
                            <Link
                                href="/"
                                className="text-sm font-medium transition-colors hover:text-primary"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Home
                            </Link>
                            <Link
                                href="/platform"
                                className="text-sm font-medium transition-colors hover:text-primary"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Platform
                            </Link>
                            <Link
                                href="/pricing"
                                className="text-sm font-medium transition-colors hover:text-primary"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Pricing
                            </Link>
                            <Link
                                href="/blog"
                                className="text-sm font-medium transition-colors hover:text-primary"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Blog
                            </Link>
                            <Link
                                href="#contact"
                                className="text-sm font-medium transition-colors hover:text-primary"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Contact
                            </Link>
                            <div className="flex gap-3 pt-3 border-t">
                                <Link href="/login" className="flex-1">
                                    <Button variant="outline" size="sm" className="w-full rounded-3xl">
                                        Log In
                                    </Button>
                                </Link>
                                <Link href="/signup" className="flex-1">
                                    <Button size="sm" className="w-full rounded-3xl">Get Started</Button>
                                </Link>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </motion.header>

            {/* Main Content */}
            <main className="flex-1">{children}</main>

            {/* Footer */}
            <footer className="w-full border-t">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.6 },
                        },
                    }}
                    className="container mx-auto grid gap-3 px-4 py-10 md:px-6 lg:px-8 lg:grid-cols-4"
                >
                    <div className="space-y-3">
                        <Link href="/" className="flex items-center space-x-3">
                            <motion.div
                                whileHover={{ rotate: 5, scale: 1.1 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                                className="h-10 w-10 rounded-3xl bg-primary flex items-center justify-center"
                            >
                                <Shield className="h-5 w-5 text-primary-foreground" />
                            </motion.div>
                            <span className="font-bold text-xl">IMMOSURANCE</span>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Compliance in Real Estate. The comprehensive solution to comply within the Real Estate sector across Europe.
                        </p>
                        <div className="flex space-x-3">
                            {[
                                { icon: <Linkedin className="h-5 w-5" />, label: 'LinkedIn' },
                                { icon: <Twitter className="h-5 w-5" />, label: 'Twitter' },
                                { icon: <Facebook className="h-5 w-5" />, label: 'Facebook' },
                            ].map((social, index) => (
                                <motion.div key={index} whileHover={{ y: -5, scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                    <a href="#" className="text-muted-foreground hover:text-foreground">
                                        {social.icon}
                                        <span className="sr-only">{social.label}</span>
                                    </a>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                        <div>
                            <h3 className="text-lg font-medium">Company</h3>
                            <nav className="mt-4 flex flex-col space-y-2 text-sm">
                                <Link href="/" className="text-muted-foreground hover:text-foreground">
                                    Home
                                </Link>
                                <Link href="/platform" className="text-muted-foreground hover:text-foreground">
                                    Platform
                                </Link>
                                <Link href="/pricing" className="text-muted-foreground hover:text-foreground">
                                    Pricing
                                </Link>
                                <Link href="/blog" className="text-muted-foreground hover:text-foreground">
                                    Blog
                                </Link>
                                <Link href="#about" className="text-muted-foreground hover:text-foreground">
                                    About
                                </Link>
                            </nav>
                        </div>
                        <div>
                            <h3 className="text-lg font-medium">Services</h3>
                            <nav className="mt-4 flex flex-col space-y-2 text-sm">
                                <Link href="/platform" className="text-muted-foreground hover:text-foreground">
                                    Guidance
                                </Link>
                                <Link href="/platform" className="text-muted-foreground hover:text-foreground">
                                    Safe Storage
                                </Link>
                                <Link href="/platform" className="text-muted-foreground hover:text-foreground">
                                    Documents Certification
                                </Link>
                                <Link href="/platform" className="text-muted-foreground hover:text-foreground">
                                    Transactions
                                </Link>
                            </nav>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                        <div>
                            <h3 className="text-lg font-medium">Resources</h3>
                            <nav className="mt-4 flex flex-col space-y-2 text-sm">
                                <Link href="/blog" className="text-muted-foreground hover:text-foreground">
                                    Blog
                                </Link>
                                <Link href="/pricing" className="text-muted-foreground hover:text-foreground">
                                    Pricing
                                </Link>
                                <Link href="#contact" className="text-muted-foreground hover:text-foreground">
                                    Contact
                                </Link>
                            </nav>
                        </div>
                        <div>
                            <h3 className="text-lg font-medium">Legal</h3>
                            <nav className="mt-4 flex flex-col space-y-2 text-sm">
                                <a href="#" className="text-muted-foreground hover:text-foreground">
                                    Privacy Policy
                                </a>
                                <a href="#" className="text-muted-foreground hover:text-foreground">
                                    Terms of Service
                                </a>
                            </nav>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-lg font-medium">Contact</h3>
                        <p className="text-sm text-muted-foreground">
                            Office/WhatsApp: +34 952 770 306
                            <br />
                            Email: info@immosurance.net
                            <br />
                            <br />
                            Offices are open:
                            <br />
                            Monday-Friday: 9:00 - 17:30 CET
                            <br />
                            Saturday & Sunday: closed
                        </p>
                    </div>
                </motion.div>
                <div className="border-t">
                    <div className="container mx-auto px-4 md:px-6 lg:px-8 flex flex-col items-center justify-between gap-3 py-6 md:h-16 md:flex-row md:py-0">
                        <p className="text-xs text-muted-foreground">
                            &copy; {new Date().getFullYear()} Immosurance. All rights reserved.
                        </p>
                        <p className="text-xs text-muted-foreground">Powered by OptimaSys</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
