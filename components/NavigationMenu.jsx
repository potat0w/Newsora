"use client";
import { useState } from "react";
import Link from "next/link";

const NavigationMenu = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const categories = {
    "Education": {
      icon: "🎓",
      subcategories: [
        { name: "School", href: "/section/school" },
        { name: "College", href: "/section/college" },
        { name: "Technical", href: "/section/technical" },
        { name: "Madrasa", href: "/section/madrasha" },
        { name: "English Medium", href: "/section/english-medium" },
        { name: "Non-formal", href: "/section/nonformal" }
      ]
    },
    "Higher Education": {
      icon: "🏫",
      subcategories: [
        { name: "Public University", href: "/section/public-university" },
        { name: "Private University", href: "/section/private-university" },
        { name: "Autonomous University", href: "/section/universities" },
        { name: "Engineering & Technology", href: "/section/engineering-university" },
        { name: "Medical", href: "/section/medical-college" },
        { name: "Agriculture University", href: "/section/agri-university" },
        { name: "International University", href: "/section/international-university" }
      ]
    },
    "Education Administration": {
      icon: "🏛️",
      subcategories: [
        { name: "Education Ministry", href: "/section/education-ministry" },
        { name: "Primary & Mass Education", href: "/section/primary-mass-education" },
        { name: "UGC", href: "/section/ugc" },
        { name: "DSHE", href: "/section/dshe" },
        { name: "PSC", href: "/section/psc" },
        { name: "Education Board", href: "/section/education-board" },
        { name: "NAEM", href: "/section/nayem" },
        { name: "NTRCA", href: "/section/ntrca" }
      ]
    },
    "BCS & Jobs": {
      icon: "💼",
      subcategories: [
        { name: "BCS Preparation", href: "/section/bcs-preparation" },
        { name: "BCS Written", href: "/section/bcs-written" },
        { name: "BCS Viva", href: "/section/bcs-viva" },
        { name: "Government Jobs", href: "/section/govt-job" },
        { name: "Private Jobs", href: "/section/private-job" },
        { name: "Bank Jobs", href: "/section/bank-job" },
        { name: "NGO Jobs", href: "/section/ngo-job" }
      ]
    },
    "International": {
      icon: "🌍",
      subcategories: [
        { name: "Global Education", href: "/section/global-education" },
        { name: "Scholarship", href: "/section/scholarship" },
        { name: "Visa", href: "/section/visa" },
        { name: "Immigration", href: "/section/immigration" },
        { name: "International Scholarship", href: "/section/international-scholarship" }
      ]
    },
    "Sports": {
      icon: "⚽",
      subcategories: [
        { name: "Cricket", href: "/section/cricket" },
        { name: "Football", href: "/section/football" },
        { name: "Other Sports", href: "/section/other-sports" },
        { name: "World Cup", href: "/section/world-cup" }
      ]
    },
    "Entertainment": {
      icon: "🎬",
      subcategories: [
        { name: "Literature", href: "/section/literature" },
        { name: "Music", href: "/section/music" },
        { name: "Cinema", href: "/section/cinema" },
        { name: "Drama", href: "/section/drama" },
        { name: "Fashion", href: "/section/fashion" }
      ]
    },
    "Health": {
      icon: "🏥",
      subcategories: [
        { name: "Healthcare", href: "/section/healthcare" },
        { name: "Health Tips", href: "/section/health-tips" },
        { name: "Medical Education", href: "/section/medical-education" },
        { name: "Medicine", href: "/section/medicine" }
      ]
    },
    "Technology": {
      icon: "💻",
      subcategories: [
        { name: "Information Technology", href: "/section/it" },
        { name: "Gadgets", href: "/section/gadget" },
        { name: "Apps", href: "/section/apps" },
        { name: "Cyber Security", href: "/section/cyber-security" },
        { name: "Artificial Intelligence", href: "/section/ai" }
      ]
    }
  };

  return (
    <nav className="bg-white dark:bg-dark-800 border-b border-gray-200 dark:border-dark-700 sticky top-0 z-40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-orange-500 dark:text-maroon-500 transition-colors duration-300">
              Newsora
            </span>
          </Link>

          {/* Main Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {Object.entries(categories).map(([category, data]) => (
              <div
                key={category}
                className="relative"
                onMouseEnter={() => setActiveCategory(category)}
                onMouseLeave={() => setActiveCategory(null)}
              >
                <button
                  className="flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700 hover:text-orange-500 dark:hover:text-maroon-500 transition-all duration-200"
                >
                  <span>{data.icon}</span>
                  <span>{category}</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {activeCategory === category && (
                  <div className="absolute top-full left-0 mt-1 w-64 bg-white dark:bg-dark-800 rounded-lg shadow-lg border border-gray-200 dark:border-dark-700 py-2 transition-all duration-200">
                    {data.subcategories.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700 hover:text-orange-500 dark:hover:text-maroon-500 transition-colors duration-200"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Search and Theme Toggle */}
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors duration-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="lg:hidden border-t border-gray-200 dark:border-dark-700">
        <div className="px-4 py-2 space-y-1">
          {Object.entries(categories).map(([category, data]) => (
            <div key={category} className="py-2">
              <button className="flex items-center space-x-2 w-full text-left font-medium text-gray-700 dark:text-gray-300">
                <span>{data.icon}</span>
                <span>{category}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavigationMenu;
