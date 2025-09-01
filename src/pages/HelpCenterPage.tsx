import React from 'react';

export const HelpCenterPage: React.FC = () => {
  const faqs = [
    {
      question: "How do I register for a tournament?",
      answer: "Navigate to the Events page, find your desired tournament, and click 'Register'. Make sure you meet the eligibility requirements and have a complete profile."
    },
    {
      question: "Can I create my own team?",
      answer: "Yes! Go to the Teams page and click 'Create Team'. You'll need to invite other players and they must accept your invitation to join."
    },
    {
      question: "How are rankings calculated?",
      answer: "Rankings are based on tournament performance, match wins/losses, and overall activity. The algorithm considers recent performance more heavily than older matches."
    },
    {
      question: "What games are supported?",
      answer: "We currently support League of Legends, CS:GO, Valorant, Dota 2, and Rocket League. More games are added regularly based on community demand."
    },
    {
      question: "How do I report a player or issue?",
      answer: "Use the report button on player profiles or contact our support team directly. We take all reports seriously and investigate promptly."
    }
  ];

  const categories = [
    {
      title: "Getting Started",
      icon: "🚀",
      articles: [
        "Creating your first profile",
        "Understanding the platform",
        "Setting up notifications",
        "Connecting with friends"
      ]
    },
    {
      title: "Tournaments & Events",
      icon: "🏆",
      articles: [
        "How to register for events",
        "Tournament formats explained",
        "Prize distribution",
        "Event scheduling"
      ]
    },
    {
      title: "Teams & Communities",
      icon: "👥",
      articles: [
        "Creating and managing teams",
        "Team recruitment",
        "Communication tools",
        "Team statistics"
      ]
    },
    {
      title: "Technical Support",
      icon: "⚙️",
      articles: [
        "Troubleshooting login issues",
        "Platform requirements",
        "Mobile app support",
        "Browser compatibility"
      ]
    }
  ];

  return (
    <div className="min-h-screen theme-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold theme-text-primary mb-4">Help Center</h1>
          <p className="text-xl theme-text-secondary max-w-2xl mx-auto">
            Find answers to common questions and get the help you need to make the most of EsportsHub
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for help articles..."
              className="w-full px-6 py-4 theme-bg-secondary theme-text-primary rounded-lg border theme-border focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button className="absolute right-4 top-1/2 transform -translate-y-1/2 text-orange-500">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category, index) => (
            <div key={index} className="theme-bg-secondary rounded-lg p-6 hover:theme-bg-hover transition-colors">
              <div className="text-3xl mb-4">{category.icon}</div>
              <h3 className="text-xl font-semibold theme-text-primary mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.articles.map((article, articleIndex) => (
                  <li key={articleIndex}>
                    <button className="theme-text-secondary hover:text-orange-500 transition-colors text-left">
                      {article}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold theme-text-primary mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="theme-bg-secondary rounded-lg p-6">
                <h3 className="text-xl font-semibold theme-text-primary mb-3">{faq.question}</h3>
                <p className="theme-text-secondary leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="max-w-2xl mx-auto mt-12 text-center theme-bg-secondary rounded-lg p-8">
          <h3 className="text-2xl font-bold theme-text-primary mb-4">Still need help?</h3>
          <p className="theme-text-secondary mb-6">
            Can't find what you're looking for? Our support team is here to help you 24/7.
          </p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};