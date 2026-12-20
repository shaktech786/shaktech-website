import React from "react"
import { pageMetadata } from "@/lib/metadata"
import { Metadata } from "next"
import Footer from "@/components/footer"
import { Shield, Lock, Eye, Database, Globe, UserCheck, AlertCircle } from "lucide-react"

export const metadata: Metadata = pageMetadata(
  "Privacy Policy",
  "How ShakTech Labs LLC collects, uses, and protects your personal information.",
  "/privacy"
)

const PrivacyPage = () => {
  const lastUpdated = "December 20, 2026"

  return (
    <main className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="py-24 pt-40 bg-gradient-to-br from-indigo-900 via-indigo-950 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-diagonal-lines" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-indigo-900/30 px-4 py-2 rounded-full border border-indigo-700 mb-8">
            <Lock className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-medium text-indigo-300">
              Your Privacy Matters
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
            Privacy <span className="text-gradient-creative">Policy</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transparent about how we collect, use, and protect your information.
          </p>
          <p className="text-sm text-gray-400 mt-4">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-gray-900/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="prose prose-invert max-w-none">
            
            {/* Introduction */}
            <div className="mb-12 p-6 bg-indigo-900/30 border border-indigo-700 rounded-lg">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Shield className="w-6 h-6 text-indigo-400 mr-3" />
                Introduction
              </h2>
              <p className="text-gray-300 leading-relaxed">
                ShakTech Labs LLC (&ldquo;ShakTech,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we 
                collect, use, disclose, and safeguard your information when you use our website and services. Please read this 
                privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access our services.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Database className="w-6 h-6 text-indigo-400 mr-3" />
                1. Information We Collect
              </h2>
              
              <h3 className="text-xl font-semibold text-white mb-3">1.1 Information You Provide</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                The contact form asks for the following. Only your name, email address and message are required:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Name and email address</li>
                <li>Company or organization</li>
                <li>What you are interested in, your budget range and your timeline</li>
                <li>Your message, and anything you choose to put in it</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mb-6">
                If you email us or book a call, we also receive whatever you send or enter there. This website does not
                take payments. If you become a client, the details needed to invoice you are collected under your
                service agreement, not through this site.
              </p>

              <h3 className="text-xl font-semibold text-white mb-3">1.2 Information Collected Automatically</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                This website has no analytics and no advertising trackers. Two things are recorded automatically:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-6">
                <li>
                  Server logs kept by our hosting provider, which include your IP address, browser type, the page
                  requested and the time of the request
                </li>
                <li>
                  If a page fails to load properly, an error report containing the error, the page address and your
                  browser type
                </li>
              </ul>

              <h3 className="text-xl font-semibold text-white mb-3">1.3 Cookies and Tracking Technologies</h3>
              <p className="text-gray-300 leading-relaxed">
                This website does not set cookies and does not use tracking technologies. Services we link to, such as
                the call booking page, are run by other companies and may set their own.
              </p>
            </div>

            {/* How We Use Information */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Eye className="w-6 h-6 text-indigo-400 mr-3" />
                2. How We Use Your Information
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Reply to your message and discuss the work you asked about</li>
                <li>Scope, deliver and support the services you engage us for</li>
                <li>Keep the website running, including limiting abusive traffic and fixing errors</li>
                <li>Comply with legal obligations and enforce our terms</li>
                <li>Protect the rights, property, and safety of ShakTech and others</li>
              </ul>
            </div>

            {/* Information Sharing */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <UserCheck className="w-6 h-6 text-indigo-400 mr-3" />
                3. Information Sharing and Disclosure
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We do not sell, trade, or rent your personal information. We may share your information in the following situations:
              </p>
              
              <h3 className="text-xl font-semibold text-white mb-3">3.1 Service Providers</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                We share information with the vendors that run this website for us. Contact form messages are delivered
                by email through Google, the site is hosted on Vercel, and calls are booked through Calendly. Each
                handles the information under its own privacy policy.
              </p>

              <h3 className="text-xl font-semibold text-white mb-3">3.2 Legal Requirements</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                We may disclose information if required by law or in response to valid requests by public authorities, including 
                to meet national security or law enforcement requirements.
              </p>

              <h3 className="text-xl font-semibold text-white mb-3">3.3 Business Transfers</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                In the event of a merger, acquisition, or sale of assets, your information may be transferred to the successor entity.
              </p>

              <h3 className="text-xl font-semibold text-white mb-3">3.4 Consent</h3>
              <p className="text-gray-300 leading-relaxed">
                We may share information with your consent or at your direction.
              </p>
            </div>

            {/* Data Security */}
            <div className="mb-12 p-6 bg-indigo-950/20 border border-indigo-900/50 rounded-lg">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Lock className="w-6 h-6 text-indigo-400 mr-3" />
                4. Data Security
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We keep the amount of personal information this website handles small, and protect what it does handle:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>The website is served over an encrypted connection (HTTPS)</li>
                <li>The website has no user accounts and no database of visitor information</li>
                <li>Contact form messages go straight to our mailbox and are not stored on the website</li>
              </ul>
              <p className="text-gray-300 leading-relaxed">
                However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to 
                protect your information, we cannot guarantee absolute security.
              </p>
            </div>

            {/* Data Retention */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">
                5. Data Retention
              </h2>
              <p className="text-gray-300 leading-relaxed">
                We keep messages you send us for as long as necessary to fulfill the purposes outlined in this Privacy Policy,
                unless a longer retention period is required by law. Server logs are kept by our hosting provider for the
                period it sets. You can ask us to delete your messages at any time using the contact details below.
              </p>
            </div>

            {/* Your Rights */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">
                6. Your Privacy Rights
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Depending on your location, you may have certain rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li><strong>Access:</strong> Request a copy of your personal information</li>
                <li><strong>Correction:</strong> Request correction of inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your personal information</li>
                <li><strong>Portability:</strong> Request transfer of your information to another service</li>
                <li><strong>Objection:</strong> Object to certain processing of your information</li>
                <li><strong>Withdrawal:</strong> Withdraw consent for processing (where applicable)</li>
              </ul>
              <p className="text-gray-300 leading-relaxed">
                To exercise these rights, please contact us using the information provided below. We will respond to your request 
                within a reasonable timeframe and in accordance with applicable laws.
              </p>
            </div>

            {/* International Transfers */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Globe className="w-6 h-6 text-indigo-400 mr-3" />
                7. International Data Transfers
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Your information may be transferred to and processed in countries other than your country of residence. These 
                countries may have data protection laws different from your country. We take appropriate safeguards to ensure 
                your information remains protected in accordance with this Privacy Policy.
              </p>
            </div>

            {/* Children's Privacy */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">
                8. Children&apos;s Privacy
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Our services are not directed to individuals under 18 years of age. We do not knowingly collect personal 
                information from children under 18. If we become aware that we have collected personal information from a child 
                under 18, we will take steps to delete such information.
              </p>
            </div>

            {/* California Privacy Rights */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">
                9. California Privacy Rights (CCPA)
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA):
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Right to know what personal information we collect, use, and disclose</li>
                <li>Right to delete personal information (with certain exceptions)</li>
                <li>Right to opt-out of the sale of personal information (we do not sell personal information)</li>
                <li>Right to non-discrimination for exercising privacy rights</li>
              </ul>
              <p className="text-gray-300 leading-relaxed">
                To exercise these rights, California residents may contact us using the information below.
              </p>
            </div>

            {/* GDPR Rights */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">
                10. European Privacy Rights (GDPR)
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                If you are located in the European Economic Area (EEA) or United Kingdom, you have additional rights under the 
                General Data Protection Regulation (GDPR):
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Legal basis for processing your personal data</li>
                <li>Right to lodge a complaint with supervisory authorities</li>
                <li>Right to restrict processing</li>
                <li>Right to data portability</li>
              </ul>
              <p className="text-gray-300 leading-relaxed">
                We process personal data based on legitimate interests, contract performance, legal obligations, or consent.
              </p>
            </div>

            {/* Third-Party Links */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">
                11. Third-Party Links and Services
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Our website may contain links to third-party websites and services. We are not responsible for the privacy 
                practices of these third parties. We encourage you to review their privacy policies before providing any information.
              </p>
            </div>

            {/* Updates to Policy */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">
                12. Updates to This Privacy Policy
              </h2>
              <p className="text-gray-300 leading-relaxed">
                We may update this Privacy Policy from time to time. The updated version will be indicated by an updated 
                &ldquo;Last Updated&rdquo; date. We encourage you to review this Privacy Policy periodically. Continued use of our services 
                after changes constitutes acceptance of the updated policy.
              </p>
            </div>

            {/* Do Not Track */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">
                13. Do Not Track Signals
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Some browsers have a &ldquo;Do Not Track&rdquo; feature that lets you tell websites you do not want your online activities 
                tracked. This website does not track your activity across sites, so it behaves the same whether or not
                the signal is set.
              </p>
            </div>

            {/* Contact Information */}
            <div className="p-6 bg-indigo-900/30 border border-indigo-700 rounded-lg">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <AlertCircle className="w-6 h-6 text-indigo-400 mr-3" />
                14. Contact Us
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                If you have questions, comments, or concerns about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div className="text-gray-300 space-y-2">
                <p><strong>ShakTech Labs LLC</strong></p>
                <p>Email: hi@shak-tech.com</p>
                <p>Atlanta, Georgia, United States</p>
              </div>
              <p className="text-gray-300 leading-relaxed mt-4">
                For privacy-specific inquiries, please include &ldquo;Privacy Inquiry&rdquo; in the subject line of your email.
              </p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default PrivacyPage