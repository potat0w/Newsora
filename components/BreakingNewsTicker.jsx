"use client";
import { useState, useEffect } from "react";

const BreakingNewsTicker = () => {
  const [breakingNews, setBreakingNews] = useState([
    {
      id: 1,
      title: "BCS Exam Schedule Announced",
      category: "BCS",
      urgency: "urgent",
      link: "/news/bcs-schedule"
    },
    {
      id: 2,
      title: "Dhaka University Admission Results Published",
      category: "Admission Test",
      urgency: "important",
      link: "/news/du-admission-result"
    },
    {
      id: 3,
      title: "Government College Teacher Recruitment Circular Published",
      category: "Jobs",
      urgency: "normal",
      link: "/news/govt-college-teacher"
    },
    {
      id: 4,
      title: "HSC Exam Routine Published",
      category: "Education",
      urgency: "normal",
      link: "/news/hsc-routine"
    },
    {
      id: 5,
      title: "Scholarship Application Deadline Extended",
      category: "Scholarship",
      urgency: "important",
      link: "/news/scholarship-deadline"
    }
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === breakingNews.length - 1 ? 0 : prevIndex + 1
        );
      }, 4000); // Change news every 4 seconds

      return () => clearInterval(interval);
    }
  }, [isPaused, breakingNews.length]);

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'urgent':
        return 'bg-red-500 text-white';
      case 'important':
        return 'bg-orange-500 text-white';
      default:
        return 'bg-blue-500 text-white';
    }
  };

  const getUrgencyText = (urgency) => {
    switch (urgency) {
      case 'urgent':
        return 'URGENT';
      case 'important':
        return 'IMPORTANT';
      default:
        return 'LATEST';
    }
  };

  return (
    <div className="bg-gray-900 dark:bg-dark-950 text-white py-2 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center">
          {/* Breaking News Label */}
          <div className="flex items-center space-x-2 pr-4 border-r border-gray-700">
            <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
              BREAKING NEWS
            </span>
          </div>

          {/* Ticker Content */}
          <div className="flex-1 overflow-hidden">
            <div className="flex items-center space-x-4">
              {/* Current News */}
              <div 
                className="flex-1 flex items-center space-x-3 cursor-pointer"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onClick={() => window.location.href = breakingNews[currentIndex].link}
              >
                <span className={`px-2 py-1 rounded text-xs font-medium ${getUrgencyColor(breakingNews[currentIndex].urgency)}`}>
                  {getUrgencyText(breakingNews[currentIndex].urgency)}
                </span>
                <span className="text-sm">
                  <span className="font-medium text-orange-400 dark:text-maroon-400">
                    [{breakingNews[currentIndex].category}]
                  </span>
                  <span className="ml-2">{breakingNews[currentIndex].title}</span>
                </span>
              </div>

              {/* Navigation Dots */}
              <div className="flex items-center space-x-1">
                {breakingNews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      index === currentIndex 
                        ? 'bg-orange-500 dark:bg-maroon-500 w-6' 
                        : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>

              {/* Control Buttons */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentIndex((prev) => 
                    prev === 0 ? breakingNews.length - 1 : prev - 1
                  )}
                  className="p-1 rounded hover:bg-gray-800 transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                <button
                  onClick={() => setCurrentIndex((prev) => 
                    prev === breakingNews.length - 1 ? 0 : prev + 1
                  )}
                  className="p-1 rounded hover:bg-gray-800 transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreakingNewsTicker;
