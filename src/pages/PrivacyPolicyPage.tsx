import React from 'react';

export const PrivacyPolicyPage: React.FC = () => {
  const sections = [
    {
      title: "Information We Collect",
      content: [
        {
          subtitle: "Personal Information",
          text: "We collect information you provide directly, such as your name, email address, username, profile information, and payment details when you create an account or make purchases."
        },
        {
          subtitle: "Gaming Data",
          text: "We collect gameplay statistics, match results, tournament participation, team affiliations, and performance metrics to provide leaderboards and analytics."
        },
        {
          subtitle: "Technical Information",
          text: "We automatically collect device information, IP addresses, browser type, operating system, and usage patterns to improve our services and security."
        },
        {
          subtitle: "Communication Data",
          text: "We store messages, support tickets, and other communications to provide customer service and maintain platform safety."
        }
      ]
    },
    {
      title: "How We Use Your Information",
      content: [
        {
          subtitle: "Service Provision",
          text: "We use your information to provide and maintain our gaming platform, process transactions, and deliver the features you expect."
        },
        {
          subtitle: "Communication",
          text: "We send important updates about your account, tournaments, matches, and platform changes. You can opt out of promotional communications."
        },
        {
          subtitle: "Improvement and Analytics",
          text: "We analyze usage patterns to improve our platform, develop new features, and enhance user experience."
        },
        {
          subtitle: "Safety and Security",
          text: "We use your information to detect fraud, prevent cheating, enforce our terms of service, and maintain platform integrity."
        }
      ]
    },
    {
      title: "Information Sharing",
      content: [
        {
          subtitle: "Public Information",
          text: "Your username, profile picture, gaming statistics, and tournament results are publicly visible to other users as part of the gaming experience."
        },
        {
          subtitle: "Service Providers",
          text: "We share information with trusted third-party services that help us operate our platform, such as payment processors and cloud hosting providers."
        },
        {
          subtitle: "Legal Requirements",
          text: "We may disclose information when required by law, to protect our rights, or to ensure user safety and platform security."
        },
        {
          subtitle: "Business Transfers",
          text: "In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the business transaction."
        }
      ]
    }
  ];

  const rights = [
    {
      title: "Access and Portability",
      description: "Request a copy of your personal data in a machine-readable format"
    },
    {
      title: "Correction",
      description: "Update or correct inaccurate personal information in your account"
    },
    {
      title: "Deletion",
      description: "Request deletion of your account and associated personal data"
    },
    {
      title: "Restriction",
      description: "Limit how we process your personal information in certain circumstances"
    },
    {
      title: "Objection",
      description: "Object to processing of your personal data for marketing purposes"
    },
    {
      title: "Withdraw Consent",
      description: "Withdraw consent for data processing where consent is the legal basis"
    }
  ];

  return (
    <div className="min-h-screen theme-bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold theme-text-primary mb-4">Privacy Policy</h1>
          <p className="text-lg theme-text-secondary mb-4">
            Last updated: January 15, 2024
          </p>
          <p className="text-xl theme-text-secondary max-w-3xl mx-auto">
            At EsportsHub, we take your privacy seriously. This policy explains how we collect, 
            use, and protect your personal information when you use our gaming platform.
          </p>
        </div>

        {/* Quick Summary */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Privacy at a Glance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold theme-text-primary mb-3 flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                What we do
              </h3>
              <ul className="space-y-2 theme-text-secondary text-sm">
                <li>• Protect your personal information with industry-standard security</li>
                <li>• Only collect data necessary for our gaming services</li>
                <li>• Give you control over your privacy settings</li>
                <li>• Provide transparency about our data practices</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold theme-text-primary mb-3 flex items-center">
                <span className="text-red-500 mr-2">✗</span>
                What we don't do
              </h3>
              <ul className="space-y-2 theme-text-secondary text-sm">
                <li>• Sell your personal information to third parties</li>
                <li>• Share your data without your consent (except as legally required)</li>
                <li>• Use your information for purposes you haven't agreed to</li>
                <li>• Keep your data longer than necessary</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Main Sections */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <div key={index} className="theme-bg-secondary rounded-lg p-8">
              <h2 className="text-2xl font-bold theme-text-primary mb-6">{section.title}</h2>
              <div className="space-y-6">
                {section.content.map((item, itemIndex) => (
                  <div key={itemIndex}>
                    <h3 className="text-lg font-semibold theme-text-primary mb-3">{item.subtitle}</h3>
                    <p className="theme-text-secondary leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Data Retention */}
        <div className="theme-bg-secondary rounded-lg p-8 mt-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Data Retention</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-3">👤</div>
              <h3 className="font-semibold theme-text-primary mb-2">Account Data</h3>
              <p className="theme-text-secondary text-sm">Retained while your account is active, plus 30 days after deletion</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🎮</div>
              <h3 className="font-semibold theme-text-primary mb-2">Gaming Records</h3>
              <p className="theme-text-secondary text-sm">Tournament results and statistics kept for 7 years for historical records</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="font-semibold theme-text-primary mb-2">Analytics Data</h3>
              <p className="theme-text-secondary text-sm">Aggregated usage data retained for 2 years for platform improvement</p>
            </div>
          </div>
        </div>

        {/* Your Rights */}
        <div className="theme-bg-secondary rounded-lg p-8 mt-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Your Privacy Rights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rights.map((right, index) => (
              <div key={index} className="border theme-border rounded-lg p-4">
                <h3 className="font-semibold theme-text-primary mb-2">{right.title}</h3>
                <p className="theme-text-secondary text-sm">{right.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-orange-500/10 rounded-lg border border-orange-500/20">
            <p className="text-orange-500 font-medium mb-2">Exercise Your Rights</p>
            <p className="theme-text-secondary text-sm">
              To exercise any of these rights, contact us at privacy@esportshub.com or use the privacy controls in your account settings.
            </p>
          </div>
        </div>

        {/* Security */}
        <div className="theme-bg-secondary rounded-lg p-8 mt-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Security Measures</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-4">Technical Safeguards</h3>
              <ul className="space-y-2 theme-text-secondary">
                <li>• End-to-end encryption for sensitive data</li>
                <li>• Regular security audits and penetration testing</li>
                <li>• Secure data centers with 24/7 monitoring</li>
                <li>• Multi-factor authentication options</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-4">Organizational Measures</h3>
              <ul className="space-y-2 theme-text-secondary">
                <li>• Employee training on data protection</li>
                <li>• Access controls and need-to-know basis</li>
                <li>• Incident response and breach notification procedures</li>
                <li>• Regular policy reviews and updates</li>
              </ul>
            </div>
          </div>
        </div>

        {/* International Transfers */}
        <div className="theme-bg-secondary rounded-lg p-8 mt-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">International Data Transfers</h2>
          <p className="theme-text-secondary mb-4">
            EsportsHub operates globally, and your information may be transferred to and processed in countries 
            other than your own. We ensure appropriate safeguards are in place for international transfers:
          </p>
          <ul className="space-y-2 theme-text-secondary">
            <li>• Standard Contractual Clauses approved by data protection authorities</li>
            <li>• Adequacy decisions for transfers to countries with equivalent protection</li>
            <li>• Binding Corporate Rules for transfers within our corporate group</li>
            <li>• Your explicit consent where required by law</li>
          </ul>
        </div>

        {/* Children's Privacy */}
        <div className="theme-bg-secondary rounded-lg p-8 mt-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Children's Privacy</h2>
          <p className="theme-text-secondary mb-4">
            EsportsHub is designed for users aged 13 and older. We do not knowingly collect personal information 
            from children under 13. If you are a parent or guardian and believe your child has provided us with 
            personal information, please contact us immediately.
          </p>
          <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/20">
            <p className="text-blue-500 font-medium">
              For users aged 13-17, we recommend parental involvement in account creation and ongoing supervision 
              of platform usage.
            </p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="theme-bg-secondary rounded-lg p-8 mt-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Contact Us</h2>
          <p className="theme-text-secondary mb-6">
            If you have questions about this Privacy Policy or our data practices, please contact us:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold theme-text-primary mb-3">Privacy Team</h3>
              <p className="theme-text-secondary text-sm mb-2">Email: privacy@esportshub.com</p>
              <p className="theme-text-secondary text-sm mb-2">Phone: +1 (555) 123-4567</p>
              <p className="theme-text-secondary text-sm">Response time: Within 48 hours</p>
            </div>
            <div>
              <h3 className="font-semibold theme-text-primary mb-3">Mailing Address</h3>
              <p className="theme-text-secondary text-sm">
                EsportsHub Privacy Team<br />
                123 Gaming Street, Suite 100<br />
                San Francisco, CA 94105<br />
                United States
              </p>
            </div>
          </div>
        </div>

        {/* Updates */}
        <div className="text-center mt-12 theme-bg-secondary rounded-lg p-8">
          <h3 className="text-xl font-bold theme-text-primary mb-4">Policy Updates</h3>
          <p className="theme-text-secondary mb-6">
            We may update this Privacy Policy from time to time. We'll notify you of significant changes 
            via email or through our platform. Your continued use of EsportsHub after changes become 
            effective constitutes acceptance of the updated policy.
          </p>
          <p className="text-sm theme-text-secondary">
            Version 2.1 • Effective January 15, 2024
          </p>
        </div>
      </div>
    </div>
  );
};