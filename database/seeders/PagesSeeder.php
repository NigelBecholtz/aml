<?php

namespace Database\Seeders;

use App\Models\Page;
use App\Models\Section;
use Illuminate\Database\Seeder;

class PagesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create Home page
        $home = Page::firstOrCreate(
            ['slug' => 'home'],
            [
                'name' => 'Home',
                'is_active' => true,
                'order' => 0,
            ]
        );

        // Create Platform page
        $platform = Page::firstOrCreate(
            ['slug' => 'platform'],
            [
                'name' => 'Platform',
                'is_active' => true,
                'order' => 1,
            ]
        );

        // Create Pricing page
        $pricing = Page::firstOrCreate(
            ['slug' => 'pricing'],
            [
                'name' => 'Pricing',
                'is_active' => true,
                'order' => 2,
            ]
        );

        // Clear existing sections for home page to avoid duplicates
        if (!$home->wasRecentlyCreated) {
            $home->sections()->delete();
        }

        // 1. Hero Section
        $heroSection = Section::create([
            'page_id' => $home->id,
            'slug' => 'hero',
            'title' => 'Hero Section',
            'type' => 'hero',
            'order' => 0,
            'is_active' => true,
        ]);
        $heroSection->setContent('title', 'Anti-Money Laundering compliance: no longer just an option');
        $heroSection->setContent('description', 'The comprehensive solution to comply within the Real Estate sector across Europe. Streamline your compliance processes and ensure regulatory adherence with our powerful AML platform.');
        $heroSection->setContent('subtitle', 'The comprehensive solution to comply within the Real Estate sector across Europe. Streamline your compliance processes and ensure regulatory adherence with our powerful AML platform.');
        $heroSection->setContent('primaryCtaText', 'Get Started');
        $heroSection->setContent('primaryCtaLink', '/contact');
        $heroSection->setContent('ctaText', 'Get Started');
        $heroSection->setContent('ctaLink', '/contact');
        $heroSection->setContent('secondaryCtaText', 'Learn More');
        $heroSection->setContent('secondaryCtaLink', '/platform');
        $heroSection->setContent('backgroundImage', '/images/kimmosurance-background.jpg');
        $heroSection->setContent('background', '/images/kimmosurance-background.jpg');
        $heroSection->setContent('announcementText', 'New: Enhanced compliance features now available');
        $heroSection->setContent('announcementLink', '/platform');
        $heroSection->setContent('announcementLinkText', 'Read more');

        // 2. About Section
        $aboutSection = Section::create([
            'page_id' => $home->id,
            'slug' => 'about',
            'title' => 'About IMMOSURANCE',
            'type' => 'about',
            'order' => 1,
            'is_active' => true,
        ]);
        $aboutSection->setContent('title', 'What we do?');
        $aboutSection->setContent('subtitle', 'COMPLIANCE MADE EASY FOR REAL ESTATE TRANSACTIONS');
        $aboutSection->setContent('text', '<p>Immosurance helps you build faster by transforming your compliance vision into fully functional, production-ready solutions.</p><p class="mt-4">Whether you\'re launching a new Real Estate business, managing client onboarding, or ensuring regulatory compliance, our platform is crafted to boost your efficiency and improve compliance workflows.</p><p class="mt-4">From AML compliance to document management, Immosurance empowers you to build securely and scale effortlessly.</p>');
        $aboutSection->setContent('imageUrl', 'https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?q=80&w=451&h=451&auto=format&fit=crop');
        $aboutSection->setContent('ctaText', 'Read more');
        $aboutSection->setContent('ctaLink', '/platform');

        // 3. Features Section
        $featuresSection = Section::create([
            'page_id' => $home->id,
            'slug' => 'features',
            'title' => 'Features',
            'type' => 'features',
            'order' => 2,
            'is_active' => true,
        ]);
        $featuresSection->setContent('title', '');
        $featuresSection->setContent('features', [
            [
                'title' => 'Guidance',
                'description' => 'Proven processes guide you through the client registration and due diligence processes, assisting you to ask the right questions and ensuring the correct documents are filled out...all in your own language.',
                'icon' => 'clipboard',
                'href' => '/platform',
                'cta' => 'Learn more',
                'className' => 'lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3',
                'detailsTitle' => 'Guided onboarding flows',
                'detailsDescription' => 'Localized questionnaires, automated document suggestions and compliance tips keep every registration consistent and audit-ready.',
                'detailsItems' => [
                    'Dynamic workflows tailored per country',
                    'Automated reminders for missing inputs',
                    'Instant audit trail with every submission',
                ],
                'detailsImage' => '/images/AML_01-scaled.webp',
                'detailsCtaText' => 'Discover workflows',
                'detailsCtaLink' => '/platform',
            ],
            [
                'title' => 'Safe storage',
                'description' => 'All the data you collect is stored safely and encrypted for as long as the law requires. Data loss is virtually impossible thanks to the many layers of protection and backups in multiple secure data centers.',
                'icon' => 'lock',
                'href' => '/platform',
                'cta' => 'Learn more',
                'className' => 'lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3',
                'detailsTitle' => 'Bank-grade data protection',
                'detailsDescription' => 'End-to-end encryption, geo-redundant backups and continuous monitoring guarantee confidentiality and availability.',
                'detailsItems' => [
                    'AES-256 encryption at rest & in transit',
                    'Zero data loss through redundant backups',
                    'Role-based access with full logging',
                ],
                'detailsImage' => '/images/AML_02-scaled.webp',
                'detailsCtaText' => 'Review security',
                'detailsCtaLink' => '/platform',
            ],
            [
                'title' => 'Documents certification',
                'description' => 'Documents are auto-generated in your language and with all data pre-filled, ready for paperless signing (legally binding and recognised certifications of documents), regardless of the distance between you and your clients.',
                'icon' => 'file',
                'href' => '/platform',
                'cta' => 'Learn more',
                'className' => 'lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4',
                'detailsTitle' => 'Certified document automation',
                'detailsDescription' => 'Generate bilingual contracts, capture digital signatures and keep notarized proofs without switching tools.',
                'detailsItems' => [
                    'Instant templates with pre-filled client data',
                    'Digital signatures valid across Europe',
                    'Certification timeline captured automatically',
                ],
                'detailsImage' => '/images/AML_03-scaled.webp',
                'detailsCtaText' => 'See documents',
                'detailsCtaLink' => '/platform',
            ],
            [
                'title' => 'Transactions',
                'description' => 'Being a process driven solution, you can communicate from within the platform with the outside world, obtain digital signatures and much more.',
                'icon' => 'briefcase',
                'href' => '/platform',
                'cta' => 'Learn more',
                'className' => 'lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2',
                'detailsTitle' => 'Deal rooms & collaboration',
                'detailsDescription' => 'Centralize every conversation, file exchange and approval so nothing gets lost between email threads.',
                'detailsItems' => [
                    'Secure messaging with clients & partners',
                    'Role-based approvals and signatures',
                    'Full visibility on transaction milestones',
                ],
                'detailsImage' => '/images/AML_03-2-scaled.webp',
                'detailsCtaText' => 'Explore deal rooms',
                'detailsCtaLink' => '/platform',
            ],
            [
                'title' => 'Secure platform',
                'description' => 'Industry-leading technologies ensure complete protection of access to the data as well as encryption of data exchange with external systems.',
                'icon' => 'shield',
                'href' => '/platform',
                'cta' => 'Learn more',
                'className' => 'lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4',
                'detailsTitle' => 'Compliance-ready infrastructure',
                'detailsDescription' => 'Every release is penetration-tested and monitored so you can confidently scale AML operations.',
                'detailsItems' => [
                    'Continuous vulnerability scanning',
                    'SOC-ready monitoring & alerting',
                    'API integrations with throttling & audit logs',
                ],
                'detailsImage' => '/images/AML_04-scaled.webp',
                'detailsCtaText' => 'Review infrastructure',
                'detailsCtaLink' => '/platform',
            ],
            [
                'title' => 'Compliance reporting',
                'description' => 'Generate comprehensive compliance reports automatically. Stay audit-ready with detailed transaction logs, risk assessments, and regulatory documentation at your fingertips.',
                'icon' => 'database',
                'href' => '/platform',
                'cta' => 'Learn more',
                'className' => '',
                'detailsTitle' => 'Automated compliance documentation',
                'detailsDescription' => 'Never miss a deadline with automated report generation, real-time compliance monitoring, and export-ready documentation for regulatory authorities.',
                'detailsItems' => [
                    'Automated report generation on schedule',
                    'Real-time compliance status dashboard',
                    'Export-ready PDF and Excel formats',
                ],
                'detailsImage' => '/images/AML_01-scaled.webp',
                'detailsCtaText' => 'Explore reporting',
                'detailsCtaLink' => '/platform',
            ],
            [
                'title' => 'Risk assessment',
                'description' => 'Advanced risk scoring algorithms help you identify and prioritize high-risk clients. Automated screening against global watchlists and sanctions databases.',
                'icon' => 'help',
                'href' => '/platform',
                'cta' => 'Learn more',
                'className' => '',
                'detailsTitle' => 'Intelligent risk management',
                'detailsDescription' => 'Leverage AI-powered risk assessment tools that continuously monitor and update client risk profiles based on transaction patterns and external data sources.',
                'detailsItems' => [
                    'Automated watchlist and sanctions screening',
                    'Dynamic risk scoring based on behavior',
                    'Real-time alerts for risk threshold breaches',
                ],
                'detailsImage' => '/images/AML_02-scaled.webp',
                'detailsCtaText' => 'See risk tools',
                'detailsCtaLink' => '/platform',
            ],
        ]);

        // 4. Stats Section
        $statsSection = Section::create([
            'page_id' => $home->id,
            'slug' => 'stats',
            'title' => 'Statistics',
            'type' => 'stats',
            'order' => 3,
            'is_active' => true,
        ]);
        $statsSection->setContent('badge', 'Platform');
        $statsSection->setContent('title', 'This is the start of something new');
        $statsSection->setContent('description', 'Managing Real Estate compliance today is already tough. Avoid further complications by ditching outdated, tedious compliance methods. Our goal is to streamline AML compliance, making it easier and faster than ever.');
        $statsSection->setContent('stats', [
            [
                'value' => '360,000',
                'label' => 'Targeted users',
                'trend' => 'up',
                'trendValue' => '+20.1%'
            ],
            [
                'value' => '25',
                'label' => 'Countries',
                'trend' => 'down',
                'trendValue' => '-2%'
            ],
            [
                'value' => '35',
                'label' => 'Associations',
                'trend' => 'up',
                'trendValue' => '+8%'
            ],
            [
                'value' => '4',
                'label' => 'Partners',
                'trend' => 'up',
                'trendValue' => '+2%'
            ],
        ]);

        // 5. CTA Section - "Our Work Inspires Success"
        $ctaSection1 = Section::create([
            'page_id' => $home->id,
            'slug' => 'world-class-solutions',
            'title' => 'World-class solutions',
            'type' => 'text',
            'order' => 4,
            'is_active' => true,
        ]);
        $ctaSection1->setContent('badge', 'Our Work Inspires Success');
        $ctaSection1->setContent('title', 'World-class solutions');
        $ctaSection1->setContent('text', '<p>The platform is created by OptimaSys, a recognised Real Estate Technology solution provider based in Spain, known of its internationally acclaimed real estate commercialisation solution Optima-CRM.</p><p class="mt-4">Immosurance is an initiative from CEPI, Europe\'s leading Real Estate Association.</p>');
        $ctaSection1->setContent('logos', [
            [
                'url' => '/images/OPTIMA-CRM.PNG',
                'alt' => 'OPTIMA-CRM',
                'name' => 'OPTIMA-CRM'
            ],
            [
                'url' => '/images/cepi.png',
                'alt' => 'CEPI',
                'name' => 'CEPI'
            ]
        ]);
        $ctaSection1->setContent('ctaText', 'Learn More');
        $ctaSection1->setContent('ctaLink', '/platform');

        // 6. Contact Section
        $contactSection = Section::create([
            'page_id' => $home->id,
            'slug' => 'contact',
            'title' => 'Get In Touch',
            'type' => 'contact',
            'order' => 5,
            'is_active' => true,
        ]);
        $contactSection->setContent('title', 'Get In Touch');
        $contactSection->setContent('description', 'Our customer service and support are available:');
        $contactSection->setContent('hours', "Mon-Friday: 9:00 – 17:30 CET\nSaturday-Sunday: closed");
        $contactSection->setContent('corporateEmail', 'info@teknosurance.com');
        $contactSection->setContent('email', 'info@immosurance.net');
        $contactSection->setContent('phone', '+34 952 770 306');
        $contactSection->setContent('whatsappMessage', 'For emergency assistance 7/7 days: message via WhatsApp');
        $contactSection->setContent('address', 'Marbella, Spain');

        // 7. CEPI Member Advantage Section
        $cepiSection = Section::create([
            'page_id' => $home->id,
            'slug' => 'cepi-advantage',
            'title' => 'The leading European Association for Real Estate',
            'type' => 'text',
            'order' => 6,
            'is_active' => true,
        ]);
        $cepiSection->setContent('badge', 'CEPI Member Advantage');
        $cepiSection->setContent('title', 'The leading European Association for Real Estate');
        $cepiSection->setContent('text', '<p class="mb-4"><strong>Members of a CEPI-Member (MMCEPI)</strong></p><p>Being an active member of a Professional Association in your country, that\'s a CEPI-member, gives you a steep discount on using the Immosurance Platform. Contact us to find more information on this benefit and how to become member of such an association!</p>');
        $cepiSection->setContent('ctaText', 'Contact Us');
        $cepiSection->setContent('ctaLink', '#contact');

        // ==================== PLATFORM PAGE ====================
        
        // Clear existing sections for platform page
        if (!$platform->wasRecentlyCreated) {
            $platform->sections()->delete();
        }

        // Platform Hero
        $platformHero = Section::create([
            'page_id' => $platform->id,
            'slug' => 'platform-hero',
            'title' => 'Platform Overview',
            'type' => 'hero',
            'order' => 0,
            'is_active' => true,
        ]);
        $platformHero->setContent('title', 'IMMOSURANCE Platform');
        $platformHero->setContent('subtitle', 'End-to-end compliance solution for Real Estate professionals');
        $platformHero->setContent('ctaText', 'Get Started');
        $platformHero->setContent('ctaLink', '/pricing');

        // Platform Features - Detailed
        $platformFeatures = Section::create([
            'page_id' => $platform->id,
            'slug' => 'platform-features',
            'title' => 'Platform Features',
            'type' => 'features',
            'order' => 1,
            'is_active' => true,
        ]);
        $platformFeatures->setContent('title', 'Everything you need for efficient compliance management');
        $platformFeatures->setContent('features', [
            [
                'title' => 'Guidance',
                'description' => 'Proven processes guide you through the client registration and due diligence processes, assisting you to ask the right questions and ensuring the correct documents are filled out...all in your own language.',
                'icon' => '📋'
            ],
            [
                'title' => 'Safe storage',
                'description' => 'All the data you collect is stored safely and encrypted for as long as the law requires. Data loss is virtually impossible thanks to the many layers of protection and backups in multiple secure data centers.',
                'icon' => '🔒'
            ],
            [
                'title' => 'Documents certification',
                'description' => 'Documents are auto-generated in your language and with all data pre-filled, ready for paperless signing (legally binding and recognised certifications of documents), regardless of the distance between you and your clients.',
                'icon' => '📄'
            ],
            [
                'title' => 'Transactions',
                'description' => 'Being a process driven solution, you can communicate from within the platform with the outside world, obtain digital signatures and much more.',
                'icon' => '💼'
            ],
            [
                'title' => 'Secure platform',
                'description' => 'Industry-leading technologies ensure complete protection of access to the data as well as encryption of data exchange with external systems.',
                'icon' => '🛡️'
            ],
            [
                'title' => 'World class support',
                'description' => 'Built-in help screens in your language, professional assistance to learn to get the most out of your experience and support in the event of any occasional issues.',
                'icon' => '🌟'
            ],
        ]);

        // Platform About
        $platformAbout = Section::create([
            'page_id' => $platform->id,
            'slug' => 'platform-about',
            'title' => 'About the Platform',
            'type' => 'about',
            'order' => 2,
            'is_active' => true,
        ]);
        $platformAbout->setContent('badge', 'About the Platform');
        $platformAbout->setContent('title', 'From seamless onboarding to continuous monitoring');
        $platformAbout->setContent('subtitle', 'Everything you need for efficient compliance management');
        $platformAbout->setContent('text', '<p>Immosurance is an initiative from CEPI, Europe\'s leading Real Estate Association representing the vast majority of European countries, in collaboration with CEPI\'s Digitalisation Partner OptimaSys, a proven real estate technology company active in and outside of Europe.</p><p class="mt-4">The platform is created by OptimaSys, a recognised Real Estate Technology solution provider based in Spain, known of its internationally acclaimed real estate commercialisation solution Optima-CRM.</p>');

        // Platform Gallery
        $platformGallery = Section::create([
            'page_id' => $platform->id,
            'slug' => 'platform-gallery',
            'title' => 'Platform Screenshots',
            'type' => 'gallery',
            'order' => 3,
            'is_active' => true,
        ]);
        $platformGallery->setContent('title', 'Platform Screenshots');
        $platformGallery->setContent('description', 'Explore the AML platform interface and see how it streamlines compliance management for Real Estate professionals across Europe.');
        $platformGallery->setContent('items', [
            [
                'id' => 'aml-01',
                'title' => 'Dashboard Overview',
                'description' => 'Get a comprehensive view of your compliance dashboard with real-time insights and key metrics at a glance.',
                'image' => '/images/AML_01-scaled.webp'
            ],
            [
                'id' => 'aml-02',
                'title' => 'Client Registration',
                'description' => 'Streamlined client onboarding process with guided workflows and automated document collection.',
                'image' => '/images/AML_02-scaled.webp'
            ],
            [
                'id' => 'aml-03',
                'title' => 'Due Diligence',
                'description' => 'Comprehensive due diligence tools to verify client information and ensure regulatory compliance.',
                'image' => '/images/AML_03-scaled.webp'
            ],
            [
                'id' => 'aml-04',
                'title' => 'Document Management',
                'description' => 'Secure document storage and management with automated certification and digital signatures.',
                'image' => '/images/AML_04-scaled.webp'
            ],
            [
                'id' => 'aml-05',
                'title' => 'Transaction Monitoring',
                'description' => 'Real-time transaction monitoring and reporting to maintain continuous compliance.',
                'image' => '/images/AML_05-scaled.webp'
            ],
            [
                'id' => 'aml-06',
                'title' => 'Reporting & Analytics',
                'description' => 'Advanced reporting tools and analytics to track compliance metrics and generate regulatory reports.',
                'image' => '/images/AML_06-scaled.webp'
            ],
        ]);

        // ==================== PRICING PAGE ====================
        
        // Clear existing sections for pricing page
        if (!$pricing->wasRecentlyCreated) {
            $pricing->sections()->delete();
        }

        // Pricing Hero
        $pricingHero = Section::create([
            'page_id' => $pricing->id,
            'slug' => 'pricing-hero',
            'title' => 'Pricing',
            'type' => 'hero',
            'order' => 0,
            'is_active' => true,
        ]);
        $pricingHero->setContent('title', 'Simple, Transparent Pricing');
        $pricingHero->setContent('subtitle', 'Choose the plan that works best for your business');
        $pricingHero->setContent('ctaText', 'Contact Sales');
        $pricingHero->setContent('ctaLink', '#contact');

        // Pricing Plans
        $pricingPlans = Section::create([
            'page_id' => $pricing->id,
            'slug' => 'pricing-plans',
            'title' => 'Pricing Plans',
            'type' => 'pricing',
            'order' => 1,
            'is_active' => true,
        ]);
        $pricingPlans->setContent('title', 'Pricing Plans');
        $pricingPlans->setContent('description', 'One license per legal entity, unlimited users within the same entity');
        $pricingPlans->setContent('pricingPlans', [
            [
                'name' => 'MMCEPI Certified',
                'description' => 'For certified members of a CEPI-Member association',
                'price' => 'Special Pricing',
                'priceUnit' => '',
                'features' => [
                    'Up to 33% discount',
                    'Unlimited users',
                    'All platform features',
                    'Priority support',
                    'CEPI member benefits'
                ],
                'ctaText' => 'Contact Us',
                'ctaLink' => '#contact',
                'featured' => true
            ],
            [
                'name' => 'CEPI Member',
                'description' => 'For members of a CEPI-Member association',
                'price' => 'Member Pricing',
                'priceUnit' => '',
                'features' => [
                    'Discounted rates',
                    'Unlimited users',
                    'All platform features',
                    'Standard support',
                    'CEPI member benefits'
                ],
                'ctaText' => 'Contact Us',
                'ctaLink' => '#contact',
                'featured' => false
            ],
            [
                'name' => 'Standard',
                'description' => 'For non-member organizations',
                'price' => 'Contact',
                'priceUnit' => 'for pricing',
                'features' => [
                    'Unlimited users',
                    'All platform features',
                    'Standard support',
                    'Pay-per-use transactions',
                    'Volume discounts available'
                ],
                'ctaText' => 'Get Quote',
                'ctaLink' => '#contact',
                'featured' => false
            ],
        ]);

        // Pricing Details - Company License
        $pricingDetails = Section::create([
            'page_id' => $pricing->id,
            'slug' => 'pricing-details',
            'title' => 'Pricing Structure',
            'type' => 'text',
            'order' => 2,
            'is_active' => true,
        ]);
        $pricingDetails->setContent('badge', 'Pricing Structure');
        $pricingDetails->setContent('title', 'How Our Pricing Works');
        $pricingDetails->setContent('text', '<div class="space-y-6"><div><h3 class="text-xl md:text-2xl font-semibold mb-3 text-foreground">Company License</h3><p class="text-muted-foreground">One license per legal entity is required, with unlimited number of users within the same entity.</p></div><div><h3 class="text-xl md:text-2xl font-semibold mb-3 text-foreground">Transaction Costs</h3><p class="text-muted-foreground">Pay-per-use model with volume discounts for digital services such as identity verification and risk assessments.</p></div><div><h3 class="text-xl md:text-2xl font-semibold mb-3 text-foreground">Special Deal for MMCEPI</h3><p class="text-muted-foreground">Special pricing conditions for members of a CEPI-Member association, with discounts up to 33%.</p></div><div><h3 class="text-xl md:text-2xl font-semibold mb-3 text-foreground">VAT</h3><p class="text-muted-foreground">VAT is processed according to applicable fiscal rules and is applied to different customers accordingly.</p></div></div>');

        // CEPI Advantage on Pricing
        $pricingCepi = Section::create([
            'page_id' => $pricing->id,
            'slug' => 'pricing-cepi',
            'title' => 'CEPI Member Advantage',
            'type' => 'cta',
            'order' => 3,
            'is_active' => true,
        ]);
        $pricingCepi->setContent('title', 'CEPI Member Advantage');
        $pricingCepi->setContent('text', 'Being an active member of a Professional Association in your country, that\'s a CEPI-member, gives you a steep discount on using the Immosurance Platform. Contact us to find more information on this benefit and how to become member of such an association!');
        $pricingCepi->setContent('ctaText', 'Contact Us');
        $pricingCepi->setContent('ctaLink', '#contact');
    }
}
