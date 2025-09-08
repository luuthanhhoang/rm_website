"use client";

import React from "react";
import { ArrowRightIcon } from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  category: string;
  image: string;
  gradient: string;
  icon: string;
}

const MadridistasNewsSection = () => {
  const newsItems: NewsItem[] = [
    {
      id: 1,
      title:
        "Take part in our September monthly ticket draw open to Members and Madridista Premium or Junior!",
      category: "Tickets",
      image: "/api/placeholder/400/250",
      gradient: "from-[var(--rm-navy)] to-blue-800",
      icon: "🎫",
    },
    {
      id: 2,
      title:
        "Experience the excitement of Real Madrid World in Dubai with an exclusive 20% discount for Socios and Madridista Premium or Junior members",
      category: "Experience",
      image: "/api/placeholder/400/250",
      gradient: "from-blue-500 to-cyan-500",
      icon: "🎢",
    },
    {
      id: 3,
      title: "A very special proposal... at the Santiago Bernabéu",
      category: "Stadium",
      image: "/api/placeholder/400/250",
      gradient: "from-purple-600 to-pink-600",
      icon: "💍",
    },
  ];

  return (
    <section className="rm-section bg-white">
      <div className="rm-container">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--rm-navy)]">
            Madridistas news
          </h2>

          <button className="flex items-center space-x-2 text-[var(--rm-purple)] font-medium hover:underline group">
            <span>See all news</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <article
              key={item.id}
              className="group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                {/* Image/Icon Section */}
                <div
                  className={`h-48 bg-gradient-to-br ${item.gradient} flex items-center justify-center relative overflow-hidden`}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='20' cy='20' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                      }}
                    />
                  </div>

                  {/* Icon */}
                  <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                      {item.category}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-bold text-lg leading-tight text-[var(--rm-navy)] group-hover:text-[var(--rm-purple)] transition-colors duration-200 mb-4">
                    {item.title}
                  </h3>

                  {/* Read More Link */}
                  <div className="flex items-center text-[var(--rm-purple)] font-medium text-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span>Learn more</span>
                    <ArrowRightIcon className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-[var(--rm-gray-50)] to-white rounded-2xl p-8">
            <h3 className="text-xl font-bold text-[var(--rm-navy)] mb-4">
              Stay Updated with Madridistas News
            </h3>
            <p className="text-[var(--rm-gray-600)] mb-6">
              Get the latest news, exclusive offers, and behind-the-scenes
              content delivered directly to you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 border border-[var(--rm-gray-300)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--rm-purple)] focus:border-transparent w-full sm:w-80"
              />
              <button className="bg-[var(--rm-purple)] hover:bg-[var(--rm-purple-light)] text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 w-full sm:w-auto">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MadridistasNewsSection;
