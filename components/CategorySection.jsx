import React from "react";
import NewsCard from "./NewsCard";

const CategorySection = ({ title, newsItems, category, showMore = true, variant = "grid" }) => {
  const getCategoryColor = (category) => {
    const colors = {
      "Education": "bg-blue-500",
      "Higher Education": "bg-purple-500",
      "BCS & Jobs": "bg-green-500",
      "International": "bg-indigo-500",
      "Sports": "bg-orange-500",
      "Entertainment": "bg-pink-500",
      "Health": "bg-red-500",
      "Technology": "bg-cyan-500"
    };
    return colors[category] || "bg-gray-500";
  };

  const getCategoryIcon = (category) => {
    const icons = {
      "Education": "🎓",
      "Higher Education": "🏫",
      "BCS & Jobs": "💼",
      "International": "🌍",
      "Sports": "⚽",
      "Entertainment": "🎬",
      "Health": "🏥",
      "Technology": "💻"
    };
    return icons[category] || "📰";
  };

  return (
    <section className="py-8 surface-primary transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{getCategoryIcon(category)}</span>
            <h2 className="text-2xl font-bold text-primary">{title}</h2>
            <span className="inline-block px-3 py-1 bg-orange-500 dark:bg-maroon-500 text-white text-xs font-medium rounded-full mb-3">
              Featured News
            </span>
            <span className={`px-3 py-1 ${getCategoryColor(category)} text-white text-xs font-medium rounded-full`}>
              {newsItems?.length || 0} News Items
            </span>
          </div>
          {showMore && (
            <button className="flex items-center space-x-1 text-orange-500 dark:text-maroon-500 hover:text-orange-600 dark:hover:text-maroon-600 font-medium transition-colors duration-200">
              <span>View More</span>
              <span className="px-2 py-1 bg-gray-100 dark:bg-dark-700 rounded text-xs">
                News
              </span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>

        {/* News Grid */}
        {variant === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {newsItems?.slice(0, 8).map((news, index) => (
              <NewsCard 
                key={news.id || index} 
                image={news} 
                variant={index === 0 ? "featured" : "default"}
              />
            ))}
          </div>
        )}

        {/* List Variant */}
        {variant === "list" && (
          <div className="space-y-4">
            {newsItems?.slice(0, 6).map((news, index) => (
              <NewsCard 
                key={news.id || index} 
                image={news} 
                variant="compact"
              />
            ))}
          </div>
        )}

        {/* Mixed Layout */}
        {variant === "mixed" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Featured Article */}
            <div className="lg:col-span-2">
              {newsItems?.[0] && (
                <NewsCard 
                  image={newsItems[0]} 
                  variant="featured"
                />
              )}
            </div>
            
            {/* Side List */}
            <div className="space-y-4">
              {newsItems?.slice(1, 5).map((news, index) => (
                <NewsCard 
                  key={news.id || index} 
                  image={news} 
                  variant="compact"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategorySection;
