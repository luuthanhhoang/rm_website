"use client";

import React from "react";
import { ArrowRightIcon } from "lucide-react";

interface SpecialFeature {
  id: number;
  title: string;
  subtitle?: string;
  image: string;
  gradient: string;
  category: string;
  isHighlighted?: boolean;
}

const SpecialFeaturesSection = () => {
  const features: SpecialFeature[] = [
    {
      id: 1,
      title: "36th league special",
      subtitle: "La Liga Champions 2024",
      image: "/api/placeholder/300/200",
      gradient: "from-gray-600 to-gray-800",
      category: "Achievement",
    },
    {
      id: 2,
      title: "La Decimocuarta!",
      subtitle: "Champions League Winners",
      image: "/api/placeholder/300/200",
      gradient: "from-[var(--rm-purple)] to-blue-600",
      category: "Champions League",
      isHighlighted: true,
    },
    {
      id: 3,
      title: "La Undécima!",
      subtitle: "Historic Victory",
      image: "/api/placeholder/300/200",
      gradient: "from-red-600 to-red-800",
      category: "Historic",
    },
    {
      id: 4,
      title: "The eighth Club World Cup",
      subtitle: "World Champions",
      image: "/api/placeholder/300/200",
      gradient: "from-teal-600 to-cyan-700",
      category: "Club World Cup",
    },
  ];

  return (
    <section className="rm-section bg-white">
      <div className="rm-container">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--rm-navy)]">
            Special features
          </h2>

          <button className="flex items-center space-x-2 text-[var(--rm-purple)] font-medium hover:underline group">
            <span>See all news</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <article
              key={feature.id}
              className="group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 ${
                  feature.isHighlighted
                    ? "ring-2 ring-[var(--rm-purple)]/50"
                    : ""
                }`}
              >
                {/* Image Section */}
                <div
                  className={`h-48 bg-gradient-to-br ${feature.gradient} relative overflow-hidden`}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                      }}
                    />
                  </div>

                  {/* Trophy Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                      🏆
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                      {feature.category}
                    </span>
                  </div>

                  {/* Highlighted Badge */}
                  {feature.isHighlighted && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-[var(--rm-gold)] text-[var(--rm-navy)] px-2 py-1 rounded-full text-xs font-bold">
                        ⭐ Featured
                      </span>
                    </div>
                  )}

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <button className="w-full bg-white/20 backdrop-blur-sm text-white py-2 rounded-lg font-medium hover:bg-white/30 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-bold text-lg text-[var(--rm-navy)] group-hover:text-[var(--rm-purple)] transition-colors duration-200 mb-2">
                    {feature.title}
                  </h3>

                  {feature.subtitle && (
                    <p className="text-[var(--rm-gray-600)] text-sm mb-4">
                      {feature.subtitle}
                    </p>
                  )}

                  {/* Read More Link */}
                  <div className="flex items-center text-[var(--rm-purple)] font-medium text-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span>Explore</span>
                    <ArrowRightIcon className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className={`h-1 bg-gradient-to-r ${feature.gradient}`} />
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-[var(--rm-navy)] to-blue-800 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Relive Our Greatest Moments
            </h3>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              From historic victories to legendary performances, explore the
              moments that have defined Real Madrid's extraordinary legacy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[var(--rm-navy)] px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-200">
                Watch Highlights
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-white hover:text-[var(--rm-navy)] transition-all duration-200">
                Museum Tour
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialFeaturesSection;
