"use client";
import { useState, useEffect, useRef } from "react";

const SearchBar = ({ placeholder = "খবর খুঁজুন...", onSearch }) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const searchRef = useRef(null);

  // Mock search suggestions - replace with actual API call
  const mockSuggestions = [
    { title: "বিসিএস পরীক্ষার ফলাফল প্রকাশ", category: "বিসিএস", href: "/news/bcs-result" },
    { title: "ঢাকা বিশ্ববিদ্যালয় ভর্তি পরীক্ষা", category: "ভর্তি পরীক্ষা", href: "/news/du-admission" },
    { title: "সরকারি চাকরির বিজ্ঞপ্তি", category: "চাকরি", href: "/news/govt-job" },
    { title: "শিক্ষাবৃত্তির আবেদন শুরু", category: "বৃত্তি", href: "/news/scholarship" },
    { title: "এইচএসসি পরীক্ষার রুটিন", category: "শিক্ষা", href: "/news/hsc-routine" },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setIsOpen(true);

    if (value.length > 2) {
      setIsLoading(true);
      // Simulate API call delay
      setTimeout(() => {
        const filtered = mockSuggestions.filter(item =>
          item.title.toLowerCase().includes(value.toLowerCase()) ||
          item.category.toLowerCase().includes(value.toLowerCase())
        );
        setSuggestions(filtered);
        setIsLoading(false);
      }, 300);
    } else {
      setSuggestions([]);
    }
  };

  const handleSearch = (searchQuery = query) => {
    if (searchQuery.trim()) {
      onSearch?.(searchQuery);
      setIsOpen(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion.title);
    setIsOpen(false);
    // Navigate to suggestion URL
    window.location.href = suggestion.href;
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative" ref={searchRef}>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full px-4 py-3 pr-12 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 dark:focus:ring-maroon-500 focus:border-transparent transition-all duration-200"
        />
        
        {/* Search Icon */}
        <button
          onClick={() => handleSearch()}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-orange-500 dark:hover:text-maroon-500 transition-colors duration-200"
        >
          {isLoading ? (
            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )}
        </button>
      </div>

      {/* Search Suggestions Dropdown */}
      {isOpen && (query.length > 2 || suggestions.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
          {isLoading ? (
            <div className="p-4 text-center text-gray-500 dark:text-gray-400">
              <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-orange-500"></div>
              <span className="ml-2">খুঁজছে...</span>
            </div>
          ) : suggestions.length > 0 ? (
            <>
              <div className="p-2 border-b border-gray-100 dark:border-dark-700">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">পরামর্শ</p>
              </div>
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors duration-150"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {suggestion.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {suggestion.category}
                      </p>
                    </div>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              ))}
            </>
          ) : query.length > 2 ? (
            <div className="p-4 text-center text-gray-500 dark:text-gray-400">
              <svg className="mx-auto h-8 w-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M12 12h.01M12 12h.01M12 12h.01M12 12h.01M12 12h.01M12 12h.01M12 12h.01M12 12h.01" />
              </svg>
              <p className="text-sm">কোনো ফলাফল পাওয়া যায়নি</p>
              <p className="text-xs mt-1">অন্য কীওয়ার্ড চেষ্টা করুন</p>
            </div>
          ) : null}
        </div>
      )}

      {/* Recent Searches (when query is empty) */}
      {isOpen && query.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded-lg shadow-lg z-50">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">সাম্প্রতিক অনুসন্ধান</p>
              <button className="text-xs text-orange-500 hover:text-orange-600 dark:text-maroon-500 dark:hover:text-maroon-600">
                সাফ করুন
              </button>
            </div>
            <div className="space-y-2">
              {["বিসিএস প্রস্তুতি", "ভর্তি পরীক্ষা", "চাকরি বিজ্ঞপ্তি"].map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setQuery(item);
                    handleSearch(item);
                  }}
                  className="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-maroon-500 transition-colors duration-150"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{item}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
