import React from 'react';

export const CommunityGuidelinesPage: React.FC = () => {
  const guidelines = [
    {
      title: "Respect and Sportsmanship",
      icon: "🤝",
      rules: [
        "Treat all players, staff, and community members with respect",
        "Practice good sportsmanship in victory and defeat",
        "No harassment, bullying, or discriminatory behavior",
        "Keep communications constructive and positive"
      ]
    },
    {
      title: "Fair Play",
      icon: "⚖️",
      rules: [
        "No cheating, hacking, or use of unauthorized software",
        "Play matches honestly and to the best of your ability",
        "Report suspected cheating or rule violations",
        "Respect tournament rules and match schedules"
      ]
    },
    {
      title: "Communication Standards",
      icon: "💬",
      rules: [
        "Use appropriate language in all communications",
        "No spam, excessive caps, or disruptive messaging",
        "Keep discussions relevant to gaming and esports",
        "Respect others' privacy and personal information"
      ]
    },
    {
      title: "Account Responsibility",
      icon: "👤",
      rules: [
        "Maintain accurate and up-to-date profile information",
        "Keep your account secure and don't share credentials",
        "One account per person - no alternate accounts",
        "Report any unauthorized access immediately"
      ]
    }
  ];

  const violations = [
    {
      level: "Minor Violations",
      color: "text-yellow-500",
      examples: ["Mild unsportsmanlike conduct", "Minor communication violations", "First-time rule infractions"],
      consequences: ["Warning", "Temporary chat restrictions", "Educational resources"]
    },
    {
      level: "Moderate Violations",
      color: "text-orange-500",
      examples: ["Repeated minor violations", "Harassment or bullying", "Intentional rule breaking"],
      consequences: ["Temporary suspension (1-7 days)", "Tournament restrictions", "Mandatory community service"]
    },
    {
      level: "Severe Violations",
      color: "text-red-500",
      examples: ["Cheating or hacking", "Severe harassment", "Account sharing or fraud"],
      consequences: ["Extended suspension (1-6 months)", "Permanent tournament bans", "Account termination"]
    }
  ];

  return (
    <div className="min-h-screen theme-bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold theme-text-primary mb-4">Community Guidelines</h1>
          <p className="text-xl theme-text-secondary max-w-3xl mx-auto">
            Our community guidelines ensure a positive, fair, and enjoyable experience for all EsportsHub members. 
            By participating in our platform, you agree to follow these standards.
          </p>
        </div>

        {/* Core Values */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-semibold theme-text-primary mb-2">Excellence</h3>
              <p className="theme-text-secondary text-sm">Strive for your best performance while helping others improve</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="font-semibold theme-text-primary mb-2">Integrity</h3>
              <p className="theme-text-secondary text-sm">Play fairly, honestly, and with honor in all competitions</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-semibold theme-text-primary mb-2">Community</h3>
              <p className="theme-text-secondary text-sm">Build positive relationships and support fellow gamers</p>
            </div>
          </div>
        </div>

        {/* Guidelines Sections */}
        <div className="space-y-8 mb-12">
          {guidelines.map((section, index) => (
            <div key={index} className="theme-bg-secondary rounded-lg p-8">
              <div className="flex items-center mb-6">
                <span className="text-3xl mr-4">{section.icon}</span>
                <h2 className="text-2xl font-bold theme-text-primary">{section.title}</h2>
              </div>
              <ul className="space-y-3">
                {section.rules.map((rule, ruleIndex) => (
                  <li key={ruleIndex} className="flex items-start">
                    <span className="text-orange-500 mr-3 mt-1">•</span>
                    <span className="theme-text-secondary">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Reporting System */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Reporting Violations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-4">How to Report</h3>
              <ul className="space-y-2 theme-text-secondary">
                <li>• Use the report button on player profiles</li>
                <li>• Contact support through our help center</li>
                <li>• Email violations@esportshub.com</li>
                <li>• Use in-game reporting tools during matches</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-4">What to Include</h3>
              <ul className="space-y-2 theme-text-secondary">
                <li>• Detailed description of the incident</li>
                <li>• Screenshots or video evidence</li>
                <li>• Date, time, and match/event details</li>
                <li>• Names of involved players</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 p-4 bg-orange-500/10 rounded-lg border border-orange-500/20">
            <p className="text-orange-500 font-medium">
              All reports are reviewed within 24 hours. False reporting may result in penalties.
            </p>
          </div>
        </div>

        {/* Violation Consequences */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Violation Consequences</h2>
          <div className="space-y-6">
            {violations.map((violation, index) => (
              <div key={index} className="border theme-border rounded-lg p-6">
                <h3 className={`text-xl font-semibold mb-4 ${violation.color}`}>{violation.level}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium theme-text-primary mb-2">Examples:</h4>
                    <ul className="space-y-1">
                      {violation.examples.map((example, exampleIndex) => (
                        <li key={exampleIndex} className="theme-text-secondary text-sm">• {example}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium theme-text-primary mb-2">Consequences:</h4>
                    <ul className="space-y-1">
                      {violation.consequences.map((consequence, consequenceIndex) => (
                        <li key={consequenceIndex} className="theme-text-secondary text-sm">• {consequence}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Appeal Process */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Appeal Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">1</div>
              <h3 className="font-semibold theme-text-primary mb-2">Submit Appeal</h3>
              <p className="theme-text-secondary text-sm">Email appeals@esportshub.com within 7 days of the penalty</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">2</div>
              <h3 className="font-semibold theme-text-primary mb-2">Review Process</h3>
              <p className="theme-text-secondary text-sm">Our team reviews all evidence and circumstances within 5 business days</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">3</div>
              <h3 className="font-semibold theme-text-primary mb-2">Final Decision</h3>
              <p className="theme-text-secondary text-sm">You'll receive a detailed response with the final decision</p>
            </div>
          </div>
        </div>

        {/* Footer Message */}
        <div className="text-center theme-bg-secondary rounded-lg p-8">
          <h3 className="text-xl font-bold theme-text-primary mb-4">Questions about our guidelines?</h3>
          <p className="theme-text-secondary mb-6">
            If you need clarification on any of these guidelines or have suggestions for improvement, 
            we'd love to hear from you.
          </p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Contact Community Team
          </button>
        </div>
      </div>
    </div>
  );
};