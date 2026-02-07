import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";

const Breadcrumb = ({ items, separator = ">" }) => {
  const router = useRouter();

  const defaultItems = [
    { name: "হোম", href: "/" },
  ];

  const breadcrumbItems = items || defaultItems;

  return (
    <nav className="bg-gray-50 dark:bg-dark-800 border-b border-gray-200 dark:border-dark-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <ol className="flex items-center space-x-2 text-sm">
          {breadcrumbItems.map((item, index) => (
            <li key={index} className="flex items-center">
              {index > 0 && (
                <span className="mx-2 text-gray-400 dark:text-gray-600">
                  {separator}
                </span>
              )}
              
              {index === breadcrumbItems.length - 1 ? (
                <span className="text-gray-600 dark:text-gray-400 font-medium">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-orange-500 dark:text-maroon-500 hover:text-orange-600 dark:hover:text-maroon-600 transition-colors duration-200"
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumb;
