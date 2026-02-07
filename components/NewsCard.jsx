import React from "react";

const NewsCard = ({ image, variant = "default" }) => {
  const desc = image.description;
  const res = desc.substr(0, 120);
  const publishedDate = image.publishedAt ? new Date(image.publishedAt).toLocaleDateString('en-US') : "Date not available";
  
  if (variant === "featured") {
    return (
      <div className="card overflow-hidden group cursor-pointer">
        <div className="relative">
          <img
            src={image.urlToImage || "https://via.placeholder.com/800x400"}
            alt={image.title}
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="inline-block px-3 py-1 bg-orange-500 dark:bg-maroon-500 text-white text-xs font-medium rounded-full mb-3">
              Featured News
            </span>
            <h2 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-orange-300 dark:group-hover:text-maroon-300 transition-colors duration-200">
              {image.title}
            </h2>
            <p className="text-gray-200 text-sm line-clamp-2 mb-3">
              {res}...
            </p>
            <div className="flex items-center justify-between text-gray-300 text-xs">
              <span>{image.author || "Staff Reporter"}</span>
              <span>{publishedDate}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className="card p-4 group cursor-pointer hover:shadow-lg transition-all duration-200">
        <div className="flex space-x-4">
          <img
            src={image.urlToImage || "https://via.placeholder.com/120x80"}
            alt={image.title}
            className="w-24 h-20 object-cover rounded-lg flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-primary text-sm line-clamp-2 mb-1 group-hover:text-orange-500 dark:group-hover:text-maroon-500 transition-colors duration-200">
              {image.title}
            </h3>
            <div className="flex items-center justify-between text-xs text-muted">
              <span>{publishedDate}</span>
              <span className="px-2 py-1 bg-gray-100 dark:bg-dark-700 rounded text-xs">
                News
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card group cursor-pointer overflow-hidden">
      <div className="relative">
        <img
          src={image.urlToImage || "https://via.placeholder.com/400x250"}
          alt={image.title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-block px-2 py-1 bg-orange-500 dark:bg-maroon-500 text-white text-xs font-medium rounded">
            Latest
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center space-x-2 mb-3">
          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium rounded">
            Education
          </span>
          <span className="text-xs text-muted">
            {publishedDate}
          </span>
        </div>
        
        <h2 className="font-bold text-primary text-lg mb-2 line-clamp-2 group-hover:text-orange-500 dark:group-hover:text-maroon-500 transition-colors duration-200">
          {image.title}
        </h2>
        
        <p className="text-secondary text-sm line-clamp-3 mb-4">
          {res}...
        </p>
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-dark-700">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gray-300 dark:bg-dark-600 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-xs text-muted font-medium">
              {image.author || "Staff Reporter"}
            </span>
          </div>
          
          <div className="flex items-center space-x-3 text-xs text-muted">
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
              <span>1.2k</span>
            </div>
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              <span>42</span>
            </div>
          </div>
        </div>
        
        <a
          href={`/${image.title}`}
          className="block w-full mt-4 bg-orange-500 dark:bg-maroon-500 hover:bg-orange-600 dark:hover:bg-maroon-600 text-white text-center py-2 rounded-lg font-medium transition-colors duration-200"
        >
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
