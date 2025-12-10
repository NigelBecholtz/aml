'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Clock, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface ContactSectionProps {
    content: Record<string, any>;
}

const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

export default function ContactSection({ content }: ContactSectionProps) {
    const title = content.title || 'Get In Touch';
    const description = content.description || '';
    const phone = content.phone || '';
    const email = content.email || '';
    const corporateEmail = content.corporateEmail || '';
    const hours = content.hours || '';
    const address = content.address || '';
    const whatsappMessage = content.whatsappMessage || '';

    return (
        <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="container mx-auto grid items-center gap-3 px-4 md:px-6 lg:px-8 lg:grid-cols-2 border border-muted rounded-3xl"
            >
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-3 p-6"
                >
                    <div className="inline-block rounded-3xl bg-muted px-3 py-1 text-sm">Contact</div>
                    {title && (
                        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                            {title}
                        </h2>
                    )}
                    {description && (
                        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            {description}
                        </p>
                    )}
                    <div className="mt-8 space-y-4">
                        {hours && (
                            <motion.div whileHover={{ x: 5 }} className="flex items-start gap-3">
                                <div className="rounded-3xl bg-muted p-2">
                                    <Clock className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-medium">Office Hours</h3>
                                    <p className="text-sm text-muted-foreground whitespace-pre-line">{hours}</p>
                                </div>
                            </motion.div>
                        )}
                        {corporateEmail && (
                            <motion.div whileHover={{ x: 5 }} className="flex items-start gap-3">
                                <div className="rounded-3xl bg-muted p-2">
                                    <Mail className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-medium">Corporate</h3>
                                    <a
                                        href={`mailto:${corporateEmail}`}
                                        className="text-sm text-primary hover:underline"
                                    >
                                        {corporateEmail}
                                    </a>
                                </div>
                            </motion.div>
                        )}
                        {email && (
                            <motion.div whileHover={{ x: 5 }} className="flex items-start gap-3">
                                <div className="rounded-3xl bg-muted p-2">
                                    <Mail className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-medium">AML Solution</h3>
                                    <a
                                        href={`mailto:${email}`}
                                        className="text-sm text-primary hover:underline"
                                    >
                                        {email}
                                    </a>
                                </div>
                            </motion.div>
                        )}
                        {whatsappMessage && (
                            <motion.div whileHover={{ x: 5 }} className="flex items-start gap-3">
                                <div className="rounded-3xl bg-muted p-2">
                                    <MessageSquare className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-medium">Emergency Assistance</h3>
                                    <p className="text-sm text-muted-foreground">{whatsappMessage}</p>
                                    {phone && (
                                        <a
                                            href={`https://wa.me/${phone.replace(/[^0-9]/g, '')}`}
                                            className="text-sm text-primary hover:underline"
                                        >
                                            Message via WhatsApp
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        )}
                        {address && (
                            <motion.div whileHover={{ x: 5 }} className="flex items-start gap-3">
                                <div className="rounded-3xl bg-muted p-2">
                                    <MapPin className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-medium">Our Location</h3>
                                    <p className="text-sm text-muted-foreground">{address}</p>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-3xl border bg-background p-6 shadow-sm"
                >
                    <h3 className="text-xl font-bold">Send Us a Message</h3>
                    <p className="text-sm text-muted-foreground">
                        Fill out the form below and we'll get back to you shortly.
                    </p>
                    <form className="mt-6 space-y-3" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label
                                    htmlFor="first-name"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    First name
                                </label>
                                <Input id="first-name" placeholder="Enter your first name" className="rounded-3xl" />
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor="last-name"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    Last name
                                </label>
                                <Input id="last-name" placeholder="Enter your last name" className="rounded-3xl" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label
                                htmlFor="email"
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                                Email
                            </label>
                            <Input id="email" type="email" placeholder="Enter your email" className="rounded-3xl" />
                        </div>
                        <div className="space-y-2">
                            <label
                                htmlFor="message"
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                                Message
                            </label>
                            <Textarea
                                id="message"
                                placeholder="Enter your message"
                                className="min-h-[120px] rounded-3xl"
                            />
                        </div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <Button type="submit" className="w-full rounded-3xl">
                                Send Message
                            </Button>
                        </motion.div>
                    </form>
                </motion.div>
            </motion.div>
        </section>
    );
}
