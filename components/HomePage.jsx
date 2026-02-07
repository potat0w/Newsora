import React, { useState, useEffect } from "react";
import NewsCard from "./NewsCard";
import CategorySection from "./CategorySection";
import BreakingNewsTicker from "./BreakingNewsTicker";

const HomePage = () => {
  const [featuredNews, setFeaturedNews] = useState([]);
  const [latestNews, setLatestNews] = useState([]);
  const [educationNews, setEducationNews] = useState([]);
  const [jobNews, setJobNews] = useState([]);
  const [sportsNews, setSportsNews] = useState([]);
  const [internationalNews, setInternationalNews] = useState([]);

  // Mock data for different news types
  useEffect(() => {
    // Featured/Breaking News
    setFeaturedNews([
      {
        id: 1,
        title: "যখন পুলিশ আমাকে জড়িয়ে বাঁচাতে চেষ্টা করলো, আমি রেগে তাকে ঠেলে দিলাম",
        description: "শাহবাগ মোড়ে অবস্থানরত জুলাই ঐক্যের নেতৃবৃন্দ ও কর্মীরা পুলিশের আক্রমণ এবং ভারতীয় ষড়যন্ত্রের প্রতিবাদে রাজধানীর শাহবাগ মোড়ে অবরোধ কর্মসূচি পালন করেছে।",
        urlToImage: "https://via.placeholder.com/800x400",
        author: "স্টাফ রিপোর্টার",
        publishedAt: "2026-02-07T10:00:00Z",
        category: "জাতীয়"
      },
      {
        id: 2,
        title: "আজ আমি জিতলাম, কিন্তু হাদি ভাই নেই: শান্তা আক্তার",
        description: "আজকের ম্যাচে জয়লাভ করলেও সতীর্থী হাদির অনুপস্থিতিতে আবেগআপ্লুত হয়ে পড়েন জাতীয় দলের ক্রীড়াবিদ শান্তা আক্তার।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "ক্রীড়া প্রতিবেদক",
        publishedAt: "2026-02-07T09:30:00Z",
        category: "খেলাধুলা"
      }
    ]);

    // Latest News
    setLatestNews([
      {
        id: 3,
        title: "আপনার ভোটার কেন্দ্র ও ভোটার নম্বর জানার ৪ উপায়",
        description: "আসন্ন নির্বাচনে ভোটারদের সুবিধার্থে ভোটার কেন্দ্র ও নম্বর জানার সহজ উপায়গুলো তুলে ধরা হয়েছে।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "নির্বাচন প্রতিবেদক",
        publishedAt: "2026-02-07T08:45:00Z",
        category: "জাতীয়"
      },
      {
        id: 4,
        title: "বিসিএস পরীক্ষার সময়সূচী পরিবর্তন, নতুন তারিখ ঘোষণা",
        description: "৪৪তম বিসিএস পরীক্ষার প্রিলিমিনারির সময়সূচী পরিবর্তন করে নতুন তারিখ ঘোষণা করেছে পিএসসি।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "বিসিএস ডেস্ক",
        publishedAt: "2026-02-07T08:00:00Z",
        category: "বিসিএস"
      },
      {
        id: 5,
        title: "ঢাবির ভর্তি পরীক্ষার ফলাফল আজ",
        description: "ঢাকা বিশ্ববিদ্যালয়ের ২০২৫-২৬ শিক্ষাবর্ষের স্নাতক প্রথম বর্ষের ভর্তি পরীক্ষার ফলাফল আজ প্রকাশিত হবে।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "শিক্ষা প্রতিবেদক",
        publishedAt: "2026-02-07T07:30:00Z",
        category: "ভর্তি পরীক্ষা"
      }
    ]);

    // Education News
    setEducationNews([
      {
        id: 6,
        title: "এইচএসসি পরীক্ষার রুটিন প্রকাশ",
        description: "আগামী এইচএসসি ও সমমান পরীক্ষার সময়সূচী প্রকাশ করেছে আন্তঃশিক্ষা বোর্ড।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "শিক্ষা ডেস্ক",
        publishedAt: "2026-02-07T06:00:00Z",
        category: "শিক্ষা"
      },
      {
        id: 7,
        title: "সরকারি স্কুলে ভর্তি লটারির ফলাফল",
        description: "সরকারি মাধ্যমিক বিদ্যালয়ে ১ম শ্রেণিতে ভর্তির লটারির ফলাফল প্রকাশ করা হয়েছে।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "শিক্ষা প্রতিবেদক",
        publishedAt: "2026-02-06T15:00:00Z",
        category: "শিক্ষাঙ্গন"
      }
    ]);

    // Job News
    setJobNews([
      {
        id: 8,
        title: "ব্যাংকের ১০০০ পদে নিয়োগ বিজ্ঞপ্তি",
        description: "একটি বেসরকারি ব্যাংকে ১০০০ পদে কর্মকর্তা নিয়োগের বিজ্ঞপ্তি প্রকাশিত হয়েছে।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "চাকরি ডেস্ক",
        publishedAt: "2026-02-07T05:30:00Z",
        category: "বেসরকারি চাকরি"
      },
      {
        id: 9,
        title: "সরকারি চাকরিতে প্রবেশের বয়সসীমা বাড়ছে",
        description: "সরকারি চাকরিতে আবেদনের বয়সসীমা ৩০ থেকে বাড়িয়ে ৩২ বছর করার প্রস্তাব অনুমোদন হয়েছে।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "চাকরি প্রতিবেদক",
        publishedAt: "2026-02-06T14:00:00Z",
        category: "সরকারি চাকরি"
      }
    ]);

    // Sports News
    setSportsNews([
      {
        id: 10,
        title: "বাংলাদেশের বিপক্ষে পাকিস্তানের সিরিজ খেলার সম্ভাবনা",
        description: "আসন্ন টি-টোয়েন্টি সিরিজে বাংলাদেশ সফরে আসার বিষয়ে ইতিবাচক পাকিস্তান ক্রিকেট বোর্ড।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "ক্রীড়া প্রতিবেদক",
        publishedAt: "2026-02-07T04:00:00Z",
        category: "ক্রিকেট"
      },
      {
        id: 11,
        title: "ফুটবল লিগের নতুন চ্যাম্পিয়ন আজই",
        description: "প্রিমিয়ার লিগের শেষ রাউন্ডে আজই নতুন চ্যাম্পিয়ন নির্ধারিত হবে।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "ফুটবল প্রতিবেদক",
        publishedAt: "2026-02-06T20:00:00Z",
        category: "ফুটবল"
      }
    ]);

    // International News
    setInternationalNews([
      {
        id: 12,
        title: "যুক্তরাষ্ট্রের নতুন ভিসা নীতিমালা",
        description: "যুক্তরাষ্ট্র স্টুডেন্ট ভিসার নতুন নীতিমালা ঘোষণা করেছে, যা বাংলাদেশি শিক্ষার্থীদের জন্য প্রযোজ্য হবে।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "আন্তর্জাতিক ডেস্ক",
        publishedAt: "2026-02-07T02:00:00Z",
        category: "ভিসা"
      },
      {
        id: 13,
        title: "অস্ট্রেলিয়াতে বৃত্তির সুযোগ",
        description: "অস্ট্রেলিয়ান সরকার বাংলাদেশি শিক্ষার্থীদের জন্য নতুন বৃত্তি ঘোষণা করেছে।",
        urlToImage: "https://via.placeholder.com/400x250",
        author: "বৃত্তি ডেস্ক",
        publishedAt: "2026-02-06T18:00:00Z",
        category: "বৃত্তি"
      }
    ]);
  }, []);

  return (
    <div className="min-h-screen surface-primary transition-colors duration-300">
      {/* Breaking News Ticker */}
      <BreakingNewsTicker />

      {/* Featured/Top Stories Section */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-primary">শীর্ষ খবর</h2>
            <div className="flex space-x-2">
              <button className="px-4 py-2 bg-orange-500 dark:bg-maroon-500 text-white rounded-lg hover:bg-orange-600 dark:hover:bg-maroon-600 transition-colors duration-200">
                সব খবর
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredNews.map((news) => (
              <NewsCard key={news.id} image={news} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* Latest News Grid */}
      <section className="py-8 bg-gray-50 dark:bg-dark-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-primary">সর্বশেষ</h2>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 text-xs font-medium rounded-full">
                লাইভ
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestNews.map((news) => (
              <NewsCard key={news.id} image={news} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Sections */}
      <CategorySection 
        title="শিক্ষাঙ্গন" 
        newsItems={educationNews} 
        category="শিক্ষাঙ্গন"
        variant="mixed"
      />

      <CategorySection 
        title="বিসিএস ও চাকরি" 
        newsItems={jobNews} 
        category="বিসিএস ও চাকরি"
        variant="grid"
      />

      <CategorySection 
        title="খেলাধুলা" 
        newsItems={sportsNews} 
        category="খেলাধুলা"
        variant="list"
      />

      <CategorySection 
        title="আন্তর্জাতিক" 
        newsItems={internationalNews} 
        category="আন্তর্জাতিক"
        variant="grid"
      />

      {/* Video News Section */}
      <section className="py-8 bg-gray-50 dark:bg-dark-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-primary">ভিডিও নিউজ</h2>
            <button className="text-orange-500 dark:text-maroon-500 hover:text-orange-600 dark:hover:text-maroon-600 font-medium transition-colors duration-200">
              সব ভিডিও
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="group cursor-pointer">
                <div className="relative">
                  <img
                    src={`https://via.placeholder.com/320x180`}
                    alt={`Video ${item}`}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg flex items-center justify-center group-hover:bg-opacity-50 transition-all duration-200">
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <span className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                    5:42
                  </span>
                </div>
                <h3 className="mt-2 font-medium text-primary text-sm line-clamp-2 group-hover:text-orange-500 dark:group-hover:text-maroon-500 transition-colors duration-200">
                  ভিডিও শিরোনাম {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opinion/Editorial Section */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-primary">মতামত</h2>
            <button className="text-orange-500 dark:text-maroon-500 hover:text-orange-600 dark:hover:text-maroon-600 font-medium transition-colors duration-200">
              সব মতামত
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white dark:bg-dark-800 rounded-lg p-6 border border-gray-200 dark:border-dark-700 hover:shadow-lg transition-all duration-200">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gray-300 dark:bg-dark-600 rounded-full"></div>
                  <div>
                    <h4 className="font-medium text-primary">লেখক {item}</h4>
                    <p className="text-xs text-muted">কলামিস্ট</p>
                  </div>
                </div>
                <h3 className="font-bold text-primary mb-2 line-clamp-2">
                  শিক্ষা ব্যবস্থার সংস্কার: কী করণীয় প্রয়োজন
                </h3>
                <p className="text-sm text-secondary line-clamp-3">
                  আমাদের শিক্ষা ব্যবস্থার অনেক ঘাটতি রয়েছে। এগুলো সংস্কার করতে হলে সমন্বিত উদ্যোগের প্রয়োজন...
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
