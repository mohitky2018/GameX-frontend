import React, { useState } from 'react';

export const CookiePolicyPage: React.FC = () => {
  const [cookieSettings, setCookieSettings] = useState({
    essential: true,
    analytics: true,
    marketing: false,
    preferences: true
  });

  const handleCookieToggle = (type: keyof typeof cookieSettings) => {
    if (type === 'essential') return; // Essential cookies cannot be disabled
    setCookieSettings(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const cookieTypes = [
    {
      name: "Essential Cookies",
      key: "essential" as const,
      required: true,
      description: "These cookies are necessary for the website to function and cannot be switched off. They are usually only set in response to actions made by you which amount to a request for services.",
      examples: [
        "Authentication and login status",
        "Security and fraud prevention",
        "Shopping cart and checkout process",
        "Basic website functionality"
      ],
      duration: "Session or up to 1 year"
    },
    {
      name: "Analytics Cookies",
      key: "analytics" as const,
      required: false,
      description: "These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our services.",
      examples: [
        "Page views and user journeys",
        "Performance and loading times",
        "Error tracking and debugging",
        "Feature usage statistics"
      ],
      duration: "Up to 2 years"
    },
    {
      name: "Marketing Cookies",
      key: "marketing" as const,
      required: false,
      description: "These cookies are used to deliver advertisements more relevant to you and your interests. They may also be used to limit the number of times you see an advertisement.",
      examples: [
        "Targeted advertising",
        "Social media integration",
        "Cross-site tracking",
        "Conversion tracking"
      ],
      duration: "Up to 1 year"
    },
    {
      name: "Preference Cookies",
      key: "preferences" as const,
      required: false,
      description: "These cookies enable the website to remember information that changes the way the website behaves or looks, like your preferred language or theme.",
      examples: [
        "Language preferences",
        "Theme settings (dark/light mode)",
        "Layout customizations",
        "Accessibility settings"
      ],
      duration: "Up to 1 year"
    }
  ];

  const thirdPartyServices = [
    {
      name: "Google Analytics",
      purpose: "Website analytics and performance tracking",
      cookies: "_ga, _ga_*, _gid",
      privacy: "https://policies.google.com/privacy",
      optOut: "https://tools.google.com/dlpage/gaoptout"
    },
    {
      name: "Stripe",
      purpose: "Payment processing and fraud prevention",
      cookies: "__stripe_mid, __stripe_sid",
      privacy: "https://stripe.com/privacy",
      optOut: "Contact support to disable payment features"
    },
    {
      name: "Discord",
      purpose: "Social login and community integration",
      cookies: "__dcfduid, __sdcfduid",
      privacy: "https://discord.com/privacy",
      optOut: "Don't use Discord login feature"
    },
    {
      name: "Cloudflare",
      purpose: "Security, performance, and content delivery",
      cookies: "__cflb, __cf_bm, cf_clearance",
      privacy: "https://www.cloudflare.com/privacypolicy/",
      optOut: "Cannot be disabled (essential for security)"
    }
  ];

  const handleSaveSettings = () => {
    // In a real app, this would save to localStorage and update cookie consent
    console.log('Cookie settings saved:', cookieSettings);
    alert('Cookie preferences saved successfully!');
  };

  return (
    <div className="min-h-screen theme-bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold theme-text-primary mb-4">Cookie Policy</h1>
          <p className="text-lg theme-text-secondary mb-4">
            Last updated: January 15, 2024
          </p>
          <p className="text-xl theme-text-secondary max-w-3xl mx-auto">
            This Cookie Policy explains how EsportsHub uses cookies and similar technologies to 
            recognize you when you visit our platform and enhance your gaming experience.
          </p>
        </div>

        {/* What are Cookies */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">What are Cookies?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-4">Definition</h3>
              <p className="theme-text-secondary mb-4">
                Cookies are small text files that are stored on your device when you visit a website. 
                They help websites remember information about your visit, making your next visit easier 
                and the site more useful to you.
              </p>
              <div className="text-6xl text-center">🍪</div>
            </div>
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-4">How We Use Them</h3>
              <ul className="space-y-2 theme-text-secondary">
                <li>• Remember your login status and preferences</li>
                <li>• Analyze how you use our platform to improve it</li>
                <li>• Provide personalized content and features</li>
                <li>• Ensure security and prevent fraud</li>
                <li>• Deliver relevant advertisements (with your consent)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Cookie Settings */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Manage Your Cookie Preferences</h2>
          <p className="theme-text-secondary mb-6">
            You can control which cookies we use by adjusting the settings below. Note that disabling 
            certain cookies may affect your experience on our platform.
          </p>
          
          <div className="space-y-6">
            {cookieTypes.map((type, index) => (
              <div key={index} className="border theme-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold theme-text-primary">{type.name}</h3>
                  <div className="flex items-center">
                    {type.required && (
                      <span className="text-xs bg-orange-500 text-white px-2 py-1 rounded mr-3">
                        Required
                      </span>
                    )}
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cookieSettings[type.key]}
                        onChange={() => handleCookieToggle(type.key)}
                        disabled={type.required}
                        className="sr-only peer"
                      />
                      <div className={`w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500 ${type.required ? 'opacity-50 cursor-not-allowed' : ''}`}></div>
                    </label>
                  </div>
                </div>
                
                <p className="theme-text-secondary mb-4">{type.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium theme-text-primary mb-2">Examples:</h4>
                    <ul className="space-y-1">
                      {type.examples.map((example, exampleIndex) => (
                        <li key={exampleIndex} className="theme-text-secondary text-sm">• {example}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium theme-text-primary mb-2">Duration:</h4>
                    <p className="theme-text-secondary text-sm">{type.duration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <button
              onClick={handleSaveSettings}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors mr-4"
            >
              Save Preferences
            </button>
            <button
              onClick={() => setCookieSettings({ essential: true, analytics: false, marketing: false, preferences: false })}
              className="theme-bg-primary theme-text-primary border theme-border px-8 py-3 rounded-lg font-semibold hover:theme-bg-hover transition-colors"
            >
              Reject All (Except Essential)
            </button>
          </div>
        </div>

        {/* Third-Party Services */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Third-Party Services</h2>
          <p className="theme-text-secondary mb-6">
            We use various third-party services that may set their own cookies. Here's information 
            about the main services we use:
          </p>
          
          <div className="space-y-6">
            {thirdPartyServices.map((service, index) => (
              <div key={index} className="border theme-border rounded-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold theme-text-primary mb-2">{service.name}</h3>
                    <p className="theme-text-secondary text-sm mb-3">{service.purpose}</p>
                    <p className="theme-text-secondary text-sm">
                      <strong>Cookies:</strong> {service.cookies}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <a
                      href={service.privacy}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-orange-500 hover:text-orange-600 text-sm transition-colors"
                    >
                      View Privacy Policy →
                    </a>
                    <p className="theme-text-secondary text-sm">
                      <strong>Opt-out:</strong> {service.optOut}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Browser Controls */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Browser Cookie Controls</h2>
          <p className="theme-text-secondary mb-6">
            Most web browsers allow you to control cookies through their settings. Here's how to 
            manage cookies in popular browsers:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-3">🌐</div>
              <h3 className="font-semibold theme-text-primary mb-2">Chrome</h3>
              <p className="theme-text-secondary text-sm">Settings → Privacy and security → Cookies and other site data</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🦊</div>
              <h3 className="font-semibold theme-text-primary mb-2">Firefox</h3>
              <p className="theme-text-secondary text-sm">Options → Privacy & Security → Cookies and Site Data</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🧭</div>
              <h3 className="font-semibold theme-text-primary mb-2">Safari</h3>
              <p className="theme-text-secondary text-sm">Preferences → Privacy → Manage Website Data</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🔷</div>
              <h3 className="font-semibold theme-text-primary mb-2">Edge</h3>
              <p className="theme-text-secondary text-sm">Settings → Cookies and site permissions → Cookies and site data</p>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <p className="text-yellow-600 font-medium mb-2">⚠️ Important Note</p>
            <p className="theme-text-secondary text-sm">
              Disabling all cookies may prevent you from using certain features of our platform, 
              including logging in, saving preferences, and accessing personalized content.
            </p>
          </div>
        </div>

        {/* Mobile Apps */}
        <div className="theme-bg-secondary rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold theme-text-primary mb-6">Mobile Apps and Similar Technologies</h2>
          <p className="theme-text-secondary mb-6">
            Our mobile applications may use similar technologies to cookies, including:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-4">Local Storage</h3>
              <ul className="space-y-2 theme-text-secondary text-sm">
                <li>• App preferences and settings</li>
                <li>• Offline data caching</li>
                <li>• User authentication tokens</li>
                <li>• Performance optimization data</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold theme-text-primary mb-4">Device Identifiers</h3>
              <ul className="space-y-2 theme-text-secondary text-sm">
                <li>• Advertising ID (IDFA/GAID)</li>
                <li>• Device fingerprinting</li>
                <li>• Push notification tokens</li>
                <li>• Analytics identifiers</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="text-lg font-semibold theme-text-primary mb-3">Managing Mobile Privacy</h3>
            <p className="theme-text-secondary text-sm mb-3">
              You can control these technologies through your device settings:
            </p>
            <ul className="space-y-1 theme-text-secondary text-sm">
              <li>• <strong>iOS:</strong> Settings → Privacy & Security → Tracking</li>
              <li>• <strong>Android:</strong> Settings → Privacy → Ads → Reset advertising ID</li>
              <li>• <strong>App Permissions:</strong> Review and modify in your device's app settings</li>
            </ul>
          </div>
        </div>

        {/* Updates and Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="theme-bg-secondary rounded-lg p-8">
            <h2 className="text-2xl font-bold theme-text-primary mb-6">Policy Updates</h2>
            <p className="theme-text-secondary mb-4">
              We may update this Cookie Policy from time to time to reflect changes in our practices 
              or for other operational, legal, or regulatory reasons.
            </p>
            <ul className="space-y-2 theme-text-secondary text-sm">
              <li>• Email notifications for significant changes</li>
              <li>• In-app notifications about updates</li>
              <li>• 30-day notice period for material changes</li>
              <li>• Updated revision date at the top of this page</li>
            </ul>
          </div>
          
          <div className="theme-bg-secondary rounded-lg p-8">
            <h2 className="text-2xl font-bold theme-text-primary mb-6">Contact Us</h2>
            <p className="theme-text-secondary mb-4">
              If you have questions about our use of cookies or this Cookie Policy, please contact us:
            </p>
            <div className="space-y-2 theme-text-secondary text-sm">
              <p><strong>Email:</strong> privacy@esportshub.com</p>
              <p><strong>Phone:</strong> +1 (555) 123-4567</p>
              <p><strong>Address:</strong> 123 Gaming Street, Suite 100<br />San Francisco, CA 94105</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center theme-bg-secondary rounded-lg p-8">
          <h3 className="text-xl font-bold theme-text-primary mb-4">Your Privacy Matters</h3>
          <p className="theme-text-secondary mb-6">
            We're committed to being transparent about how we use cookies and giving you control 
            over your privacy preferences. Thank you for trusting EsportsHub with your gaming experience.
          </p>
          <p className="text-sm theme-text-secondary">
            Version 2.1 • Effective January 15, 2024 • © 2024 EsportsHub. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};