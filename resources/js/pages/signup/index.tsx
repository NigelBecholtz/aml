'use client';

import { useState, useRef } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield,
    User,
    Building2,
    Eye,
    EyeOff,
    CheckCircle2,
    XCircle,
    Upload,
    ArrowRight,
    ArrowLeft,
    Globe,
    Phone,
    Mail,
    Lock,
    FileText,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import InputError from '@/components/input-error';
import { cn } from '@/lib/utils';

interface SignupFormData {
    // Personal Information
    firstName: string;
    lastName: string;
    email: string;
    identificationToken: string;
    country: string;
    phoneCode: string;
    phone: string;
    password: string;
    confirmPassword: string;
    userProfileImage: File | null;
    // Business Information
    commercialName: string;
    fiscalName: string;
    defaultAMLLanguage: string;
    businessLogo: File | null;
    // Terms
    acceptTerms: boolean;
}

interface PasswordRequirement {
    label: string;
    met: boolean;
}

export default function Signup() {
    const [step, setStep] = useState(1);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [processing, setProcessing] = useState(false);

    const userImageInputRef = useRef<HTMLInputElement>(null);
    const businessLogoInputRef = useRef<HTMLInputElement>(null);

    const [formData, setFormData] = useState<SignupFormData>({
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
    });

    const [userImagePreview, setUserImagePreview] = useState<string | null>(null);
    const [businessLogoPreview, setBusinessLogoPreview] = useState<string | null>(null);

    // Password requirements
    const passwordRequirements: PasswordRequirement[] = [
        {
            label: 'Contains at least one lower character',
            met: /[a-z]/.test(formData.password),
        },
        {
            label: 'Contains at least one upper character',
            met: /[A-Z]/.test(formData.password),
        },
        {
            label: 'Contains at least one digit character',
            met: /[0-9]/.test(formData.password),
        },
        {
            label: 'Contains at least one special character',
            met: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password),
        },
        {
            label: 'Contains at least 8 characters',
            met: formData.password.length >= 8,
        },
    ];

    const passwordStrength = passwordRequirements.filter((req) => req.met).length;
    const passwordStrengthPercentage = (passwordStrength / 5) * 100;

    const handleInputChange = (field: keyof SignupFormData, value: any) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const handleImageUpload = (
        type: 'user' | 'business',
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];
        if (file) {
            if (type === 'user') {
                setFormData((prev) => ({ ...prev, userProfileImage: file }));
                const reader = new FileReader();
                reader.onloadend = () => {
                    setUserImagePreview(reader.result as string);
                };
                reader.readAsDataURL(file);
            } else {
                setFormData((prev) => ({ ...prev, businessLogo: file }));
                const reader = new FileReader();
                reader.onloadend = () => {
                    setBusinessLogoPreview(reader.result as string);
                };
                reader.readAsDataURL(file);
            }
        }
    };

    const validateStep1 = (): boolean => {
        const newErrors: Record<string, string> = {};

        // Personal info validation
        if (!formData.firstName.trim()) {
            newErrors.firstName = 'First name is required';
        }
        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Last name is required';
        }
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        if (!formData.identificationToken.trim()) {
            newErrors.identificationToken = 'Identification token is required';
        }
        if (!formData.country) {
            newErrors.country = 'Country is required';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (passwordStrength < 5) {
            newErrors.password = 'Password does not meet all requirements';
        }
        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        // Business info validation
        if (!formData.commercialName.trim()) {
            newErrors.commercialName = 'Commercial name is required';
        }
        if (!formData.fiscalName.trim()) {
            newErrors.fiscalName = 'Fiscal name is required';
        }
        if (!formData.defaultAMLLanguage) {
            newErrors.defaultAMLLanguage = 'Default AML language is required';
        }

        // Terms validation
        if (!formData.acceptTerms) {
            newErrors.acceptTerms = 'You must accept the terms and conditions';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Validation temporarily disabled for testing
        // if (validateStep1()) {
            setProcessing(true);
            // Navigate to summary page
            router.post('/signup/summary', formData, {
                onFinish: () => setProcessing(false),
                preserveState: false,
            });
        // }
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
            
            <Head title="Sign Up - IMMOSURANCE" />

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
                        <div
                            className={cn(
                                'flex h-10 w-10 items-center justify-center rounded-full border-2 font-semibold transition-colors',
                                step >= 1
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-muted text-muted-foreground'
                            )}
                        >
                            1
                        </div>
                        <span
                            className={cn(
                                'text-sm font-medium',
                                step >= 1 ? 'text-foreground' : 'text-muted-foreground'
                            )}
                        >
                            Identification
                        </span>
                    </div>
                    <div className="h-px w-12 bg-muted" />
                    <div className="flex items-center gap-2">
                        <div
                            className={cn(
                                'flex h-10 w-10 items-center justify-center rounded-full border-2 font-semibold transition-colors',
                                step >= 2
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-muted text-muted-foreground'
                            )}
                        >
                            2
                        </div>
                        <span
                            className={cn(
                                'text-sm font-medium',
                                step >= 2 ? 'text-foreground' : 'text-muted-foreground'
                            )}
                        >
                            Get started!
                        </span>
                    </div>
                </div>

                {/* Form Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl border border-border bg-card shadow-lg p-6 md:p-8 lg:p-10"
                >
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-foreground mb-2">
                            User + Business Information
                        </h1>
                        <p className="text-muted-foreground">
                            Please provide your personal and business details to get started
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Personal Information Section */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 pb-4 border-b border-border">
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <User className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold text-foreground">Personal Information</h2>
                                    <p className="text-sm text-muted-foreground">Your individual details</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName" className="text-sm font-medium">
                                        First name <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="firstName"
                                        name="firstName"
                                        type="text"
                                        required
                                        tabIndex={1}
                                        value={formData.firstName}
                                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                                        className="rounded-3xl"
                                        placeholder="Enter your first name"
                                    />
                                    <InputError message={errors.firstName} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="lastName" className="text-sm font-medium">
                                        Last name <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="lastName"
                                        name="lastName"
                                        type="text"
                                        required
                                        tabIndex={2}
                                        value={formData.lastName}
                                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                                        className="rounded-3xl"
                                        placeholder="Enter your last name"
                                    />
                                    <InputError message={errors.lastName} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-sm font-medium">
                                        Email <span className="text-destructive">*</span>
                                    </Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            required
                                            tabIndex={3}
                                            value={formData.email}
                                            onChange={(e) => handleInputChange('email', e.target.value)}
                                            className="rounded-3xl pl-10"
                                            placeholder="Enter your email"
                                        />
                                    </div>
                                    <InputError message={errors.email} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="identificationToken" className="text-sm font-medium">
                                        Identification token <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="identificationToken"
                                        name="identificationToken"
                                        type="text"
                                        required
                                        tabIndex={4}
                                        value={formData.identificationToken}
                                        onChange={(e) => handleInputChange('identificationToken', e.target.value)}
                                        className="rounded-3xl"
                                        placeholder="Enter identification token"
                                    />
                                    <InputError message={errors.identificationToken} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="country" className="text-sm font-medium">
                                        Country <span className="text-destructive">*</span>
                                    </Label>
                                    <Select
                                        value={formData.country}
                                        onValueChange={(value) => handleInputChange('country', value)}
                                    >
                                        <SelectTrigger className="rounded-3xl" tabIndex={5}>
                                            <SelectValue placeholder="Select country" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pk">Pakistan</SelectItem>
                                            <SelectItem value="nl">Netherlands</SelectItem>
                                            <SelectItem value="be">Belgium</SelectItem>
                                            <SelectItem value="de">Germany</SelectItem>
                                            <SelectItem value="fr">France</SelectItem>
                                            <SelectItem value="us">United States</SelectItem>
                                            <SelectItem value="uk">United Kingdom</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.country} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone" className="text-sm font-medium">
                                        Phone <span className="text-destructive">*</span>
                                    </Label>
                                    <div className="flex gap-2">
                                        <Select
                                            value={formData.phoneCode}
                                            onValueChange={(value) => handleInputChange('phoneCode', value)}
                                        >
                                            <SelectTrigger className="w-24 rounded-3xl" tabIndex={6}>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="+92">🇵🇰 +92</SelectItem>
                                                <SelectItem value="+31">🇳🇱 +31</SelectItem>
                                                <SelectItem value="+32">🇧🇪 +32</SelectItem>
                                                <SelectItem value="+49">🇩🇪 +49</SelectItem>
                                                <SelectItem value="+33">🇫🇷 +33</SelectItem>
                                                <SelectItem value="+1">🇺🇸 +1</SelectItem>
                                                <SelectItem value="+44">🇬🇧 +44</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <div className="relative flex-1">
                                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                required
                                                tabIndex={7}
                                                value={formData.phone}
                                                onChange={(e) => handleInputChange('phone', e.target.value)}
                                                className="rounded-3xl pl-10"
                                                placeholder="Phone number"
                                            />
                                        </div>
                                    </div>
                                    <InputError message={errors.phone} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password" className="text-sm font-medium">
                                        Password <span className="text-destructive">*</span>
                                    </Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="password"
                                            name="password"
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            tabIndex={8}
                                            value={formData.password}
                                            onChange={(e) => handleInputChange('password', e.target.value)}
                                            className="rounded-3xl pl-10 pr-10"
                                            placeholder="Enter password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                            tabIndex={-1}
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-4 w-4" />
                                            ) : (
                                                <Eye className="h-4 w-4" />
                                            )}
                                        </button>
                                    </div>
                                    <InputError message={errors.password} />
                                    {/* Password Strength Indicator */}
                                    {formData.password && (
                                        <div className="space-y-2 mt-2">
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="text-muted-foreground">Password strength</span>
                                                <span className="text-foreground font-medium">
                                                    {passwordStrength}/5
                                                </span>
                                            </div>
                                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                <motion.div
                                                    className={cn(
                                                        'h-full rounded-full transition-colors',
                                                        passwordStrengthPercentage < 40
                                                            ? 'bg-destructive'
                                                            : passwordStrengthPercentage < 70
                                                              ? 'bg-yellow-500'
                                                              : 'bg-green-500'
                                                    )}
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${passwordStrengthPercentage}%` }}
                                                    transition={{ duration: 0.3 }}
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                {passwordRequirements.map((req, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center gap-2 text-xs"
                                                    >
                                                        {req.met ? (
                                                            <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                                                        ) : (
                                                            <XCircle className="h-3.5 w-3.5 text-muted-foreground" />
                                                        )}
                                                        <span
                                                            className={cn(
                                                                req.met
                                                                    ? 'text-green-600 dark:text-green-400'
                                                                    : 'text-muted-foreground'
                                                            )}
                                                        >
                                                            {req.label}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword" className="text-sm font-medium">
                                        Confirm password <span className="text-destructive">*</span>
                                    </Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            required
                                            tabIndex={9}
                                            value={formData.confirmPassword}
                                            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                                            className="rounded-3xl pl-10 pr-10"
                                            placeholder="Confirm password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                            tabIndex={-1}
                                        >
                                            {showConfirmPassword ? (
                                                <EyeOff className="h-4 w-4" />
                                            ) : (
                                                <Eye className="h-4 w-4" />
                                            )}
                                        </button>
                                    </div>
                                    <InputError message={errors.confirmPassword} />
                                </div>
                            </div>

                            {/* User Profile Image Upload */}
                            <div className="space-y-4">
                                <Label className="text-sm font-medium text-primary mb-2 block">User Profile Image</Label>
                                <div className="flex items-center gap-4 mt-2">
                                    <div className="relative">
                                        <div className="h-24 w-24 rounded-full border-2 border-dashed border-border bg-muted/20 flex items-center justify-center overflow-hidden">
                                            {userImagePreview ? (
                                                <img
                                                    src={userImagePreview}
                                                    alt="Profile preview"
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <User className="h-8 w-8 text-muted-foreground" />
                                            )}
                                        </div>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => userImageInputRef.current?.click()}
                                        className="rounded-3xl"
                                        tabIndex={10}
                                    >
                                        <Upload className="h-4 w-4 mr-2" />
                                        Upload image
                                    </Button>
                                    <input
                                        ref={userImageInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleImageUpload('user', e)}
                                        className="hidden"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Business Information Section */}
                        <div className="space-y-6 pt-8 border-t border-border">
                            <div className="flex items-center gap-3 pb-4">
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Building2 className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold text-foreground">Business Information</h2>
                                    <p className="text-sm text-muted-foreground">Your company details</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="commercialName" className="text-sm font-medium">
                                        Commercial name <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="commercialName"
                                        name="commercialName"
                                        type="text"
                                        required
                                        tabIndex={11}
                                        value={formData.commercialName}
                                        onChange={(e) => handleInputChange('commercialName', e.target.value)}
                                        className="rounded-3xl"
                                        placeholder="Enter commercial name"
                                    />
                                    <InputError message={errors.commercialName} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="fiscalName" className="text-sm font-medium">
                                        Fiscal name <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="fiscalName"
                                        name="fiscalName"
                                        type="text"
                                        required
                                        tabIndex={12}
                                        value={formData.fiscalName}
                                        onChange={(e) => handleInputChange('fiscalName', e.target.value)}
                                        className="rounded-3xl"
                                        placeholder="Enter fiscal name"
                                    />
                                    <InputError message={errors.fiscalName} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="defaultAMLLanguage" className="text-sm font-medium">
                                        Default AML language <span className="text-destructive">*</span>
                                    </Label>
                                    <Select
                                        value={formData.defaultAMLLanguage}
                                        onValueChange={(value) => handleInputChange('defaultAMLLanguage', value)}
                                    >
                                        <SelectTrigger className="rounded-3xl" tabIndex={13}>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="English">English</SelectItem>
                                            <SelectItem value="Dutch">Dutch</SelectItem>
                                            <SelectItem value="French">French</SelectItem>
                                            <SelectItem value="German">German</SelectItem>
                                            <SelectItem value="Spanish">Spanish</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.defaultAMLLanguage} />
                                </div>
                            </div>

                            {/* Business Logo Upload */}
                            <div className="space-y-4">
                                <Label className="text-sm font-medium text-primary mb-2 block">Business Logo</Label>
                                <div className="flex items-center gap-4 mt-2">
                                    <div className="relative">
                                        <div className="h-24 w-24 rounded-full border-2 border-dashed border-border bg-muted/20 flex items-center justify-center overflow-hidden">
                                            {businessLogoPreview ? (
                                                <img
                                                    src={businessLogoPreview}
                                                    alt="Logo preview"
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <Building2 className="h-8 w-8 text-muted-foreground" />
                                            )}
                                        </div>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => businessLogoInputRef.current?.click()}
                                        className="rounded-3xl"
                                        tabIndex={14}
                                    >
                                        <Upload className="h-4 w-4 mr-2" />
                                        Business logo
                                    </Button>
                                    <input
                                        ref={businessLogoInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleImageUpload('business', e)}
                                        className="hidden"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Terms and Conditions */}
                        <div className="space-y-4 pt-6 border-t border-border">
                            <div className="flex items-start gap-3 p-4 rounded-3xl bg-muted/30 border border-border">
                                <Checkbox
                                    id="acceptTerms"
                                    checked={formData.acceptTerms}
                                    onCheckedChange={(checked) =>
                                        handleInputChange('acceptTerms', checked === true)
                                    }
                                    className="mt-1 h-5 w-5 shrink-0 border-2"
                                    tabIndex={15}
                                />
                                <Label
                                    htmlFor="acceptTerms"
                                    className="text-sm leading-relaxed cursor-pointer flex-1"
                                >
                                    By submitting this form, I acknowledge that I have read and agree to the{' '}
                                    <Link
                                        href="/terms"
                                        className="text-primary hover:underline font-medium"
                                        target="_blank"
                                    >
                                        terms of service and privacy policy
                                    </Link>
                                    <span className="text-destructive">*</span>
                                </Label>
                            </div>
                            <InputError message={errors.acceptTerms} />
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end gap-4 pt-6">
                            <Link href="/">
                                <Button type="button" variant="outline" className="rounded-3xl" tabIndex={16}>
                                    Cancel
                                </Button>
                            </Link>
                            <Button
                                type="submit"
                                className="rounded-3xl"
                                disabled={processing}
                                tabIndex={17}
                            >
                                {processing ? (
                                    'Processing...'
                                ) : (
                                    <>
                                        Next
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </motion.div>
            </main>
        </div>
    );
}

