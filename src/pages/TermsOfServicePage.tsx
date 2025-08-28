import React from 'react';

export const TermsOfServicePage: React.FC = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing and using EsportsHub, you accept and agree to be bound by the terms and provision of this agreement. These Terms of Service govern your use of our gaming platform, including all content, services, and products available through the platform."
    },
    {
      title: "2. Description of Service",
      content: "EsportsHub is an online gaming platform that provides tournament organization, player statistics tracking, team management, and competitive gaming services. We reserve the right to modify, suspend, or discontinue any aspect of the service at any time with or without notice."
    },
    {
      title: "3. User Accounts and Registration",
      content: "To access certain features, you must register for an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate, current, and complete information during registration and keep your account information updated."
    },
    {
      title: "4. User Conduct and Prohibited Activities",
      content: "You agree not to engage in any activity that disrupts or interferes with the service. Prohibited activities include but are not limited to: cheating, hacking, harassment, spam, impersonation, sharing accounts, or any illegal activities. Violation of these terms may result in account suspension or termination."
    },
    {
      title: "5. Content and Intellectual Property",
      content: "All content on EsportsHub, including text, graphics, logos, and software, is owned by EsportsHub or its licensors and is protected by copyright and other intellectual property laws. You retain ownership of content you create, but grant us a license to use, display, and distribute it on our platform."
    },
    {
      title: "6. Privacy and Data Protection",
      content: "Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information. By using our service, you consent to the collection and use of your information as described in our Privacy Policy."
    },
    {
      title: "7. Tournament Rules and Competition",
      content: "Participation in tournaments is subject to specific tournament rules and regulations. Players must comply with all tournament rules, including eligibility requirements, match schedules, and conduct standards. Tournament organizers reserve the right to disqualify participants for rule violations."
    },
    {
      title: "8. Payment Terms and Refunds",
      content: "Some services may require payment. All fees are non-refundable unless otherwise stated. We reserve the right to change our pricing at any time. For tournament entry fees, refund policies are specified in individual tournament rules."
    }
  ];

  const limitations = [
    {
      title: "Service Availability",
      description: "We do not guarantee uninterrupted or error-free service. Maintenance, updates, or technical issues may cause temporary service disruptions."
    },
    {
      title: "Third-Party Content",
      description: "We are not responsible for third-party content, websites, or services linked from our platform. Use of third-party services is at your own risk."
    },
    {
      title: "User-Generated Content",
      description: "We do not endorse or guarantee the accuracy of user-generated content. Users are responsible for their own content and interactions."
    },
    {
      title: "Technical Requirements",
      description: "You are responsible for ensuring your device and internet connection meet the technical requirements for using our service."
    }
  ];

  return (
    <div className="min-h-screen theme-bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold theme-text-primary mb-4">Terms of Service</h1>
          <p className="text-lg theme-text-secondary mb-4">
            Last updated: January 15, 2024
          </p>
          <p className="text-xl theme-text-secondary max-w-3xl mx-auto">
            These Terms of Service govern your use of EsportsHub and outline the rights and 
            responsibilities of both users and our platform.
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-6 mb-12">
          <div className="flex items-start">
            <div className="text-orange-500 text-2xl mr-4">⚠️</div>
            <div>
              <h3 className="text-lg font-semibold text-orange-500 mb-2">Important Notice</h3>
              <p className="theme-text-secondary">
                By using EsportsHub, you agree to these terms. If you do not agree with any part of these terms, 
                you may not use our service. Please read these terms carefully before using our platform.
              </p>
            </div>
          </div>
        </div>

        {/* Main Terms Sections */}
        <div className="space-y-8 mb-12">
          {sections.map((section, index) => (
            <div key={index} className="theme-bg-secondary rounded-lg p-8">
              <h2 className="text-xl font-bold theme-text-primary mb-4">{section.title}</h2>
              <p className="theme-text-secondary leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>

        {/* Disclaimers and Limitations */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">9. Disclaimers and Limitations of Liability</h2>
          
          <div className="mb-8">
            <h3 className="text-lg font-semibold theme-text-primary mb-4">Service Disclaimer</h3>
            <p className="theme-text-secondary mb-4">
              EsportsHub is provided "as is" and "as available" without warranties of any kind, either express or implied. 
              We disclaim all warranties, including but not limited to merchantability, fitness for a particular purpose, 
              and non-infringement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {limitations.map((limitation, index) => (
              <div key={index} className="border theme-border rounded-lg p-4">
                <h4 className="font-semibold theme-text-primary mb-2">{limitation.title}</h4>
                <p className="theme-text-secondary text-sm">{limitation.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
            <h4 className="font-semibold text-red-500 mb-2">Limitation of Liability</h4>
            <p className="theme-text-secondary text-sm">
              In no event shall EsportsHub be liable for any indirect, incidental, special, consequential, or punitive damages, 
              including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from 
              your use of the service.
            </p>
          </div>
        </div>

        {/* Indemnification */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">10. Indemnification</h2>
          <p className="theme-text-secondary mb-4">
            You agree to defend, indemnify, and hold harmless EsportsHub and its officers, directors, employees, 
            and agents from and against any claims, liabilities, damages, judgments, awards, losses, costs, 
            expenses, or fees arising out of or relating to:
          </p>
          <ul className="space-y-2 theme-text-secondary">
            <li>• Your violation of these Terms of Service</li>
            <li>• Your use of the service or participation in tournaments</li>
            <li>• Your violation of any rights of another party</li>
            <li>• Your violation of any applicable laws or regulations</li>
          </ul>
        </div>

        {/* Termination */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">11. Termination</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-4">By You</h3>
              <p className="theme-text-secondary text-sm mb-4">
                You may terminate your account at any time by contacting our support team or using the 
                account deletion feature in your settings.
              </p>
              <ul className="space-y-1 theme-text-secondary text-sm">
                <li>• Account data will be deleted within 30 days</li>
                <li>• Tournament history may be retained for records</li>
                <li>• Outstanding obligations remain in effect</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-4">By EsportsHub</h3>
              <p className="theme-text-secondary text-sm mb-4">
                We may terminate or suspend your account immediately for violations of these terms 
                or for any other reason at our sole discretion.
              </p>
              <ul className="space-y-1 theme-text-secondary text-sm">
                <li>• Immediate suspension for severe violations</li>
                <li>• Warning system for minor infractions</li>
                <li>• Appeal process available for all actions</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Governing Law */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">12. Governing Law and Dispute Resolution</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-3">Governing Law</h3>
              <p className="theme-text-secondary">
                These Terms of Service are governed by and construed in accordance with the laws of the 
                State of California, United States, without regard to its conflict of law provisions.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-3">Dispute Resolution</h3>
              <p className="theme-text-secondary mb-4">
                Any disputes arising from these terms or your use of the service will be resolved through:
              </p>
              <ol className="space-y-2 theme-text-secondary">
                <li>1. <strong>Informal Resolution:</strong> Contact our support team to resolve the issue</li>
                <li>2. <strong>Mediation:</strong> If informal resolution fails, binding mediation in San Francisco, CA</li>
                <li>3. <strong>Arbitration:</strong> Final disputes resolved through binding arbitration</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Changes to Terms */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">13. Changes to Terms</h2>
          <p className="theme-text-secondary mb-4">
            We reserve the right to modify these Terms of Service at any time. We will notify users of 
            significant changes through:
          </p>
          <ul className="space-y-2 theme-text-secondary mb-6">
            <li>• Email notification to registered users</li>
            <li>• In-platform notifications</li>
            <li>• Updates to this page with revision date</li>
            <li>• 30-day notice period for material changes</li>
          </ul>
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
            <p className="text-blue-500 font-medium">
              Your continued use of EsportsHub after changes become effective constitutes acceptance of the new terms.
            </p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">14. Contact Information</h2>
          <p className="theme-text-secondary mb-6">
            If you have questions about these Terms of Service, please contact us:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold theme-text-primary mb-3">Legal Team</h3>
              <p className="theme-text-secondary text-sm mb-2">Email: legal@esportshub.com</p>
              <p className="theme-text-secondary text-sm mb-2">Phone: +1 (555) 123-4567</p>
              <p className="theme-text-secondary text-sm">Business Hours: Mon-Fri, 9AM-6PM PST</p>
            </div>
            <div>
              <h3 className="font-semibold theme-text-primary mb-3">Mailing Address</h3>
              <p className="theme-text-secondary text-sm">
                EsportsHub Legal Department<br />
                123 Gaming Street, Suite 100<br />
                San Francisco, CA 94105<br />
                United States
              </p>
            </div>
          </div>
        </div>

        {/* Severability */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">15. Severability and Entire Agreement</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-2">Severability</h3>
              <p className="theme-text-secondary text-sm">
                If any provision of these Terms of Service is found to be unenforceable or invalid, 
                that provision will be limited or eliminated to the minimum extent necessary so that 
                the remaining terms remain in full force and effect.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-2">Entire Agreement</h3>
              <p className="theme-text-secondary text-sm">
                These Terms of Service, along with our Privacy Policy and Community Guidelines, 
                constitute the entire agreement between you and EsportsHub regarding the use of our service.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center theme-bg-secondary rounded-lg p-8">
          <h3 className="text-xl font-bold theme-text-primary mb-4">Thank you for using EsportsHub</h3>
          <p className="theme-text-secondary mb-6">
            We're committed to providing a fair, safe, and enjoyable gaming experience for all our users. 
            These terms help us maintain a positive community for competitive gaming.
          </p>
          <p className="text-sm theme-text-secondary">
            Version 2.1 • Effective January 15, 2024 • © 2024 EsportsHub. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};