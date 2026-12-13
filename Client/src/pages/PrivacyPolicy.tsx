
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-black text-white px-4 py-10 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-3xl">

                <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-pink-500 transition mb-10">
                    <ArrowLeft size={16} />
                    Back to home
                </Link>

                <div className="mb-8">
                    <div className="size-12 rounded-xl bg-pink-600/15 border border-pink-500/20 flex items-center justify-center mb-5">
                        <ShieldCheck className="text-pink-500" size={25} />
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                        Privacy <span className="text-pink-500">Policy</span>
                    </h1>

                    <p className="text-slate-500 text-sm mt-3">
                        Last updated: December 13, 2026
                    </p>

                    <p className="text-slate-400 mt-5 leading-relaxed">
                        Your privacy matters to us. This Privacy Policy explains
                        how [Your Brand] collects, uses, stores, and protects
                        your personal information when you use our website and services.
                    </p>
                </div>

                <div className="space-y-9 text-sm sm:text-base leading-7 text-slate-400">

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            1. Information We Collect
                        </h2>
                        <p>
                            When you create an account or use our services,
                            we may collect the following information:
                        </p>
                        <ul className="list-disc pl-6 mt-3 space-y-2">
                            <li>Name and email address.</li>
                            <li>Account credentials and authentication information.</li>
                            <li>Information you provide when contacting support.</li>
                            <li>Usage data and interactions with our platform.</li>
                            <li>Device, browser, and technical information.</li>
                            <li>Payment and subscription information, where applicable.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            2. How We Use Your Information
                        </h2>
                        <p>We may use your information to:</p>
                        <ul className="list-disc pl-6 mt-3 space-y-2">
                            <li>Create and manage your account.</li>
                            <li>Provide and improve our services.</li>
                            <li>Process subscriptions and payments.</li>
                            <li>Send important account-related notifications.</li>
                            <li>Respond to questions and support requests.</li>
                            <li>Detect fraud, abuse, and unauthorized access.</li>
                            <li>Understand how users interact with our platform.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            3. Cookies and Tracking Technologies
                        </h2>
                        <p>
                            Our website may use cookies and similar technologies
                            to maintain sessions, remember preferences, improve
                            performance, and understand website usage.
                        </p>
                        <p className="mt-3">
                            You can manage cookies through your browser settings.
                            Disabling certain cookies may affect some features
                            of the platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            4. Third-Party Services
                        </h2>
                        <p>
                            We may use trusted third-party providers to operate
                            our platform, including services for:
                        </p>
                        <ul className="list-disc pl-6 mt-3 space-y-2">
                            <li>Cloud hosting and infrastructure.</li>
                            <li>Authentication and account management.</li>
                            <li>Payment processing.</li>
                            <li>Email delivery and notifications.</li>
                            <li>Analytics and performance monitoring.</li>
                        </ul>
                        <p className="mt-3">
                            These providers may process information according
                            to their own privacy policies and our applicable
                            agreements with them.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            5. Data Security
                        </h2>
                        <p>
                            We take reasonable technical and organizational
                            measures to protect your information against
                            unauthorized access, alteration, disclosure,
                            or destruction.
                        </p>
                        <p className="mt-3">
                            However, no internet-based service or electronic
                            storage system can guarantee absolute security.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            6. Data Retention
                        </h2>
                        <p>
                            We retain personal information for as long as
                            necessary to provide our services, maintain your
                            account, fulfill legal obligations, resolve disputes,
                            and enforce our agreements.
                        </p>
                        <p className="mt-3">
                            You may contact us to request deletion of your
                            account and personal information, subject to
                            applicable legal requirements.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            7. Your Privacy Rights
                        </h2>
                        <p>
                            Depending on your location and applicable laws,
                            you may have the right to:
                        </p>
                        <ul className="list-disc pl-6 mt-3 space-y-2">
                            <li>Request access to your personal information.</li>
                            <li>Request correction of inaccurate information.</li>
                            <li>Request deletion of your personal information.</li>
                            <li>Object to or restrict certain data processing.</li>
                            <li>Withdraw consent where processing relies on consent.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            8. Children's Privacy
                        </h2>
                        <p>
                            Our services are not intended for children under
                            the age of 13. We do not knowingly collect personal
                            information from children under 13.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            9. Changes to This Policy
                        </h2>
                        <p>
                            We may update this Privacy Policy from time to time.
                            Any changes will be published on this page with
                            an updated revision date.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            10. Contact Us
                        </h2>
                        <p>
                            If you have questions about this Privacy Policy
                            or how your information is handled, contact us:
                        </p>
                        <p className="mt-3">
                            Email:{" "}
                            <a href="mailto:privacy@yourdomain.com" className="text-pink-500 hover:text-pink-400">
                                privacy@yourdomain.com
                            </a>
                        </p>
                    </section>

                </div>

                <div className="border-t border-slate-800 mt-12 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <Link to="/" className="flex items-center gap-2 font-semibold text-white">
                        <Sparkles size={18} className="text-pink-500" />
                        YourBrand
                    </Link>

                    <p className="text-xs text-slate-600">
                        © 2026 YourBrand. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}
