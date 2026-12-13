
import { Link } from "react-router-dom";
import { ArrowLeft, FileText, Sparkles } from "lucide-react";

export default function TermsOfService() {
    return (
        <div className="min-h-screen bg-black text-white px-4 py-10 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-3xl">

                <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-pink-500 transition mb-10">
                    <ArrowLeft size={16} />
                    Back to home
                </Link>

                <div className="mb-8">
                    <div className="size-12 rounded-xl bg-pink-600/15 border border-pink-500/20 flex items-center justify-center mb-5">
                        <FileText className="text-pink-500" size={25} />
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                        Terms of <span className="text-pink-500">Service</span>
                    </h1>

                    <p className="text-slate-500 text-sm mt-3">
                        Last updated: December 13, 2026
                    </p>

                    <p className="text-slate-400 mt-5 leading-relaxed">
                        Welcome to [Your Brand]. These Terms of Service govern
                        your access to and use of our website, applications,
                        and services. By using our platform, you agree to
                        these terms.
                    </p>
                </div>

                <div className="space-y-9 text-sm sm:text-base leading-7 text-slate-400">

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            1. Acceptance of Terms
                        </h2>
                        <p>
                            By accessing or using our platform, you acknowledge
                            that you have read, understood, and agreed to these
                            Terms of Service and our Privacy Policy.
                        </p>
                        <p className="mt-3">
                            If you do not agree with these terms, you should
                            discontinue using our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            2. Eligibility
                        </h2>
                        <p>
                            You must be legally capable of entering into a
                            binding agreement under applicable law to use
                            our services.
                        </p>
                        <p className="mt-3">
                            If you use the platform on behalf of an organization,
                            you represent that you have authority to bind
                            that organization to these terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            3. Account Registration
                        </h2>
                        <p>When creating an account, you agree to:</p>
                        <ul className="list-disc pl-6 mt-3 space-y-2">
                            <li>Provide accurate and complete information.</li>
                            <li>Keep your login credentials confidential.</li>
                            <li>Maintain the security of your account.</li>
                            <li>Notify us of unauthorized account access.</li>
                            <li>Accept responsibility for activity under your account.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            4. Acceptable Use
                        </h2>
                        <p>You agree not to:</p>
                        <ul className="list-disc pl-6 mt-3 space-y-2">
                            <li>Use the platform for unlawful activities.</li>
                            <li>Attempt to gain unauthorized access to our systems.</li>
                            <li>Distribute malware or harmful software.</li>
                            <li>Interfere with platform availability or security.</li>
                            <li>Abuse, exploit, or reverse engineer our services where prohibited by law.</li>
                            <li>Violate the rights of other users or third parties.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            5. Services and Features
                        </h2>
                        <p>
                            We provide access to software tools and features
                            according to the plan you select.
                        </p>
                        <p className="mt-3">
                            We may modify, improve, suspend, or discontinue
                            features when reasonably necessary. We will make
                            reasonable efforts to communicate significant
                            changes when appropriate.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            6. Subscriptions and Payments
                        </h2>
                        <p>
                            Certain features may require a paid subscription.
                            Subscription details, pricing, billing periods,
                            and included features will be displayed before
                            purchase.
                        </p>
                        <ul className="list-disc pl-6 mt-3 space-y-2">
                            <li>Applicable charges will be disclosed before payment.</li>
                            <li>Subscriptions may renew automatically if this is disclosed during checkout.</li>
                            <li>You are responsible for keeping your billing information accurate.</li>
                            <li>Cancellation and refund requests are subject to the terms presented at purchase and applicable law.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            7. Intellectual Property
                        </h2>
                        <p>
                            Our platform, branding, software, designs,
                            interfaces, and original content are owned by
                            or licensed to [Your Brand] and are protected
                            by applicable intellectual property laws.
                        </p>
                        <p className="mt-3">
                            You may not copy, redistribute, or commercially
                            exploit our intellectual property without
                            appropriate authorization.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            8. User Content
                        </h2>
                        <p>
                            You retain ownership of content and information
                            you submit to the platform, subject to any rights
                            necessary for us to operate the service.
                        </p>
                        <p className="mt-3">
                            You are responsible for ensuring that your content
                            does not violate applicable laws or third-party rights.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            9. Third-Party Services
                        </h2>
                        <p>
                            Our platform may integrate with third-party
                            services or provide links to external websites.
                            We do not control those services and are not
                            responsible for their independent content,
                            policies, or availability.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            10. Disclaimer of Warranties
                        </h2>
                        <p>
                            To the extent permitted by applicable law,
                            our services are provided on an "as is" and
                            "as available" basis.
                        </p>
                        <p className="mt-3">
                            We do not guarantee uninterrupted availability,
                            error-free operation, or that every feature
                            will meet your specific requirements.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            11. Limitation of Liability
                        </h2>
                        <p>
                            To the maximum extent permitted by applicable law,
                            [Your Brand] will not be liable for indirect,
                            incidental, special, or consequential damages
                            arising from your use of the platform.
                        </p>
                        <p className="mt-3">
                            Nothing in these terms excludes liability that
                            cannot legally be excluded under applicable law.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            12. Account Suspension and Termination
                        </h2>
                        <p>
                            We may suspend or terminate accounts that violate
                            these terms, compromise platform security,
                            or engage in fraudulent or abusive activity.
                        </p>
                        <p className="mt-3">
                            You may stop using our services and request
                            account closure at any time, subject to
                            applicable legal and contractual obligations.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            13. Changes to These Terms
                        </h2>
                        <p>
                            We may update these Terms of Service from time
                            to time. Updated terms will be published on
                            this page with a revised date.
                        </p>
                        <p className="mt-3">
                            Continued use of our services after changes
                            become effective will be subject to applicable
                            notice and consent requirements.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            14. Governing Law
                        </h2>
                        <p>
                            These terms are governed by the laws of
                            [Your Applicable Jurisdiction], subject to
                            mandatory consumer protection and other
                            applicable legal requirements.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3">
                            15. Contact Us
                        </h2>
                        <p>
                            If you have questions about these Terms of Service,
                            contact us:
                        </p>
                        <p className="mt-3">
                            Email:{" "}
                            <a href="mailto:legal@yourdomain.com" className="text-pink-500 hover:text-pink-400">
                                legal@yourdomain.com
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
