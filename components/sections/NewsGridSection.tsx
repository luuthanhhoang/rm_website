"use client";

import React from "react";

interface NewsItem {
  id: number;
  title: string;
  category: string;
  image: string;
  isSmall?: boolean;
}

const NewsGridSection = () => {
  const newsItems: NewsItem[] = [
    {
      id: 1,
      title: "Today marks 70 years since our European Cup debut",
      category: "History",
      image: "/api/placeholder/400/250",
    },
    {
      id: 2,
      title: "Kick-off times for the madridistas on international duty",
      category: "International",
      image: "/api/placeholder/400/250",
    },
    {
      id: 3,
      title: "All the goals from Real Madrid's 100% winning start",
      category: "Football",
      image: "/api/placeholder/400/250",
    },
    {
      id: 4,
      title:
        "REAL MADRID CLOSES THE 2024/25 FINANCIAL YEAR WITH A NET PROFIT OF 24 MILLION EUROS",
      category: "Club",
      image: "/api/placeholder/400/250",
    },
  ];

  return (
    <section className="bg-[var(--rm-gray-50)] py-8">
      <div className="rm-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsItems.map((item, index) => (
            <article
              key={item.id}
              className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-48 bg-gray-200 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-300 group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${item.image})`,
                  }}
                />
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="bg-[var(--rm-navy)] text-white px-2 py-1 rounded text-xs font-medium">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-semibold text-sm leading-5 text-[var(--rm-navy)] group-hover:text-[var(--rm-purple)] transition-colors duration-200">
                  {item.title}
                </h3>

                {/* Read more link */}
                <div className="mt-3 flex items-center text-xs text-[var(--rm-purple)] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span>Read more</span>
                  <svg
                    className="w-3 h-3 ml-1 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsGridSection;
