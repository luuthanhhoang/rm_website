"use client";

import React, { useState } from "react";
import { TrophyIcon } from "lucide-react";

interface Honor {
  id: number;
  title: string;
  count: number;
  icon: string;
  category: "football" | "basketball";
}

const HonorsSection = () => {
  const [activeTab, setActiveTab] = useState<"football" | "basketball">(
    "football"
  );

  const footballHonors: Honor[] = [
    {
      id: 1,
      title: "The Best Club of the 20th Century FIFA Trophy",
      count: 1,
      icon: "🏆",
      category: "football",
    },
    {
      id: 2,
      title: "European Cups",
      count: 15,
      icon: "🏆",
      category: "football",
    },
    {
      id: 3,
      title: "FIFA Club World Cups",
      count: 9,
      icon: "🏆",
      category: "football",
    },
    {
      id: 4,
      title: "European Super Cups",
      count: 6,
      icon: "🏆",
      category: "football",
    },
    { id: 5, title: "UEFA Cups", count: 2, icon: "🏆", category: "football" },
    {
      id: 6,
      title: "National Leagues",
      count: 36,
      icon: "🏆",
      category: "football",
    },
    {
      id: 7,
      title: "Spanish Cups",
      count: 20,
      icon: "🏆",
      category: "football",
    },
    {
      id: 8,
      title: "Spanish Super Cups",
      count: 13,
      icon: "🏆",
      category: "football",
    },
  ];

  const basketballHonors: Honor[] = [
    {
      id: 1,
      title: "EuroLeague",
      count: 11,
      icon: "🏀",
      category: "basketball",
    },
    {
      id: 2,
      title: "Spanish League",
      count: 36,
      icon: "🏀",
      category: "basketball",
    },
    {
      id: 3,
      title: "Spanish Cup",
      count: 28,
      icon: "🏀",
      category: "basketball",
    },
    {
      id: 4,
      title: "Spanish Super Cup",
      count: 6,
      icon: "🏀",
      category: "basketball",
    },
  ];

  const currentHonors =
    activeTab === "football" ? footballHonors : basketballHonors;
  const establishedYear = "2025";

  return (
    <section className="rm-section bg-[var(--rm-navy)] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="rm-container relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            A legendary track record
          </h2>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-full p-1 flex">
              <button
                onClick={() => setActiveTab("football")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeTab === "football"
                    ? "bg-[var(--rm-purple)] text-white shadow-lg"
                    : "text-white hover:bg-white/10"
                }`}
              >
                Football
              </button>
              <button
                onClick={() => setActiveTab("basketball")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeTab === "basketball"
                    ? "bg-[var(--rm-purple)] text-white shadow-lg"
                    : "text-white hover:bg-white/10"
                }`}
              >
                Basketball
              </button>
            </div>
          </div>

          {/* See all honours link */}
          <button className="text-[var(--rm-purple)] font-medium hover:underline">
            See all honours →
          </button>
        </div>

        {/* Trophy Display */}
        <div className="relative mb-12">
          {/* Main Trophy Image Placeholder */}
          <div className="h-64 md:h-80 bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-2xl flex items-center justify-center backdrop-blur-sm mb-8">
            <div className="text-center">
              <div className="text-6xl md:text-8xl mb-4">🏆</div>
              <p className="text-white/80 text-lg">Trophy Cabinet</p>
            </div>
          </div>
        </div>

        {/* Honors Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 mb-12">
          {currentHonors.map((honor, index) => (
            <div
              key={honor.id}
              className="text-center group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group mb-4">
                {/* Trophy Icon */}
                <div className="mb-4">
                  <div className="w-12 h-12 mx-auto mb-2 text-[var(--rm-gold)] text-3xl flex items-center justify-center">
                    <TrophyIcon className="w-8 h-8 group-hover:animate-pulse" />
                  </div>
                </div>

                {/* Count */}
                <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                  {honor.count}
                </div>
              </div>

              {/* Title */}
              <p className="text-white text-sm leading-tight group-hover:text-[var(--rm-gold)] transition-colors duration-200">
                {honor.title}
              </p>
            </div>
          ))}
        </div>

        {/* Established Year */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-4">
            <div className="h-px bg-white/30 w-12"></div>
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="text-white font-bold text-lg">
                {establishedYear}
              </span>
            </div>
            <div className="h-px bg-white/30 w-12"></div>
          </div>
          <p className="text-white/60 text-sm mt-2">Founded</p>
        </div>

        {/* Floating Trophy Animation */}
        <div className="absolute top-10 right-10 opacity-10 animate-bounce">
          <TrophyIcon className="w-16 h-16 text-[var(--rm-gold)]" />
        </div>
        <div
          className="absolute bottom-10 left-10 opacity-10 animate-bounce"
          style={{ animationDelay: "1s" }}
        >
          <TrophyIcon className="w-12 h-12 text-[var(--rm-gold)]" />
        </div>
      </div>
    </section>
  );
};

export default HonorsSection;
