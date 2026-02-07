import React from "react";

const Footer = () => {
  const footerSections = {
    "Education": [
      { name: "School", href: "/section/school" },
      { name: "College", href: "/section/college" },
      { name: "Technical", href: "/section/technical" },
      { name: "Madrasa", href: "/section/madrasha" },
      { name: "English Medium", href: "/section/english-medium" }
    ],
    "Higher Education": [
      { name: "Public University", href: "/section/public-university" },
      { name: "Private University", href: "/section/private-university" },
      { name: "Engineering University", href: "/section/engineering-university" },
      { name: "Medical College", href: "/section/medical-college" },
      { name: "Agriculture University", href: "/section/agri-university" }
    ],
    "BCS & Jobs": [
      { name: "BCS Preparation", href: "/section/bcs-preparation" },
      { name: "BCS Written", href: "/section/bcs-written" },
      { name: "BCS Viva", href: "/section/bcs-viva" },
      { name: "Government Jobs", href: "/section/govt-job" },
      { name: "Private Jobs", href: "/section/private-job" }
    ],
    "Important Links": [
      { name: "Education Ministry", href: "https://moe.gov.bd" },
      { name: "UGC", href: "https://ugc.gov.bd" },
      { name: "DSHE", href: "https://dshe.gov.bd" },
      { name: "PSC", href: "https://bpsc.gov.bd" },
      { name: "Education Board", href: "https://educationboard.gov.bd" }
    ]
  };

  const socialLinks = [
    { name: "Facebook", icon: "📘", href: "#" },
    { name: "Twitter", icon: "🐦", href: "#" },
    { name: "YouTube", icon: "📺", href: "#" },
    { name: "Instagram", icon: "📷", href: "#" },
    { name: "LinkedIn", icon: "💼", href: "#" }
  ];

  const contactInfo = {
    address: "House #12, Road #8, Dhanmondi, Dhaka-1205",
    email: "info@newsora.com",
    phone: "+8801712345678",
    mobile: "+8801912345678"
  };

  return (
    <footer className="bg-dark-900 text-gray-300 transition-colors duration-300">
      {/* Newsletter Section */}
      <div className="bg-dark-800 border-b border-dark-700">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <h3 className="text-xl font-bold text-white mb-2">Subscribe to Newsletter</h3>
            <p className="text-gray-400 mb-4">Get the latest news delivered to your inbox</p>
            <div className="max-w-md mx-auto flex gap-2">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-colors duration-200"
              />
              <button className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* About Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Newsora</h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Bangladesh's leading education-based online news portal. Our main goal is to provide the latest news and information on education, BCS, jobs, higher education, and international affairs.
              </p>
            </div>

            {/* Social Links */}
            <div className="mb-6">
              <h4 className="text-white font-semibold mb-3">Follow Us</h4>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-dark-800 hover:bg-orange-500 rounded-lg flex items-center justify-center text-lg transition-colors duration-200"
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-semibold mb-3">Contact</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="text-orange-500">📍</span>
                  <span>{contactInfo.address}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-orange-500">📧</span>
                  <span>{contactInfo.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-orange-500">📱</span>
                  <span>{contactInfo.mobile}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerSections).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-white font-semibold mb-4">{section}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-dark-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-400 mb-4 md:mb-0">
              © 2026 Newsora. All rights reserved.
            </div>
            
            <div className="flex flex-wrap items-center space-x-4 text-sm">
              <a href="/privacy-policy" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="/terms-conditions" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                Terms & Conditions
              </a>
              <a href="/about-us" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                About Us
              </a>
              <a href="/contact" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 z-50"
        title="Go to Top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;
