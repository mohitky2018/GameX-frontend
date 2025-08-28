import React, { useState } from 'react';

export const ContactUsPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'general'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', subject: '', message: '', category: 'general' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMethods = [
    {
      icon: "📧",
      title: "Email Support",
      description: "Get help via email",
      contact: "support@esportshub.com",
      response: "Response within 24 hours"
    },
    {
      icon: "💬",
      title: "Live Chat",
      description: "Chat with our team",
      contact: "Available 24/7",
      response: "Instant response"
    },
    {
      icon: "📞",
      title: "Phone Support",
      description: "Speak directly with us",
      contact: "+1 (555) 123-4567",
      response: "Mon-Fri, 9AM-6PM EST"
    },
    {
      icon: "🐦",
      title: "Social Media",
      description: "Follow us for updates",
      contact: "@EsportsHub",
      response: "Daily updates"
    }
  ];

  const offices = [
    {
      city: "San Francisco",
      address: "123 Gaming Street, Suite 100",
      zipcode: "San Francisco, CA 94105",
      phone: "+1 (555) 123-4567"
    },
    {
      city: "New York",
      address: "456 Esports Avenue, Floor 15",
      zipcode: "New York, NY 10001",
      phone: "+1 (555) 987-6543"
    },
    {
      city: "London",
      address: "789 Tournament Lane",
      zipcode: "London, UK EC1A 1BB",
      phone: "+44 20 1234 5678"
    }
  ];

  return (
    <div className="min-h-screen theme-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold theme-text-primary mb-4">Contact Us</h1>
          <p className="text-xl theme-text-secondary max-w-2xl mx-auto">
            Have questions, feedback, or need support? We're here to help you succeed in your esports journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="theme-bg-secondary rounded-lg p-8">
            <h2 className="text-2xl font-bold theme-text-primary mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium theme-text-primary mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 theme-bg-primary theme-text-primary rounded-lg border theme-border focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium theme-text-primary mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 theme-bg-primary theme-text-primary rounded-lg border theme-border focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium theme-text-primary mb-2">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 theme-bg-primary theme-text-primary rounded-lg border theme-border focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="general">General Inquiry</option>
                  <option value="technical">Technical Support</option>
                  <option value="billing">Billing & Payments</option>
                  <option value="tournament">Tournament Issues</option>
                  <option value="partnership">Partnership Opportunities</option>
                  <option value="feedback">Feedback & Suggestions</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium theme-text-primary mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 theme-bg-primary theme-text-primary rounded-lg border theme-border focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Brief description of your inquiry"
                />
              </div>

              <div>
                <label className="block text-sm font-medium theme-text-primary mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 theme-bg-primary theme-text-primary rounded-lg border theme-border focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                  placeholder="Please provide as much detail as possible..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div className="theme-bg-secondary rounded-lg p-8">
              <h2 className="text-2xl font-bold theme-text-primary mb-6">Get in touch</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactMethods.map((method, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl mb-3">{method.icon}</div>
                    <h3 className="font-semibold theme-text-primary mb-2">{method.title}</h3>
                    <p className="text-sm theme-text-secondary mb-2">{method.description}</p>
                    <p className="font-medium text-orange-500 mb-1">{method.contact}</p>
                    <p className="text-xs theme-text-secondary">{method.response}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Office Locations */}
            <div className="theme-bg-secondary rounded-lg p-8">
              <h2 className="text-2xl font-bold theme-text-primary mb-6">Our Offices</h2>
              <div className="space-y-6">
                {offices.map((office, index) => (
                  <div key={index} className="border-b theme-border last:border-b-0 pb-4 last:pb-0">
                    <h3 className="font-semibold theme-text-primary mb-2">{office.city}</h3>
                    <p className="theme-text-secondary text-sm mb-1">{office.address}</p>
                    <p className="theme-text-secondary text-sm mb-2">{office.zipcode}</p>
                    <p className="text-orange-500 text-sm font-medium">{office.phone}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <div className="theme-bg-secondary rounded-lg p-8">
              <h2 className="text-2xl font-bold theme-text-primary mb-6">Business Hours</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="theme-text-secondary">Monday - Friday</span>
                  <span className="theme-text-primary font-medium">9:00 AM - 6:00 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="theme-text-secondary">Saturday</span>
                  <span className="theme-text-primary font-medium">10:00 AM - 4:00 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="theme-text-secondary">Sunday</span>
                  <span className="theme-text-primary font-medium">Closed</span>
                </div>
                <div className="mt-4 pt-4 border-t theme-border">
                  <p className="text-sm theme-text-secondary">
                    <span className="text-orange-500 font-medium">Live Chat:</span> Available 24/7 for urgent issues
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};