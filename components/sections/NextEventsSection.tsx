"use client";

import React, { useState } from "react";
import { CalendarIcon, MapPinIcon, MoreHorizontal } from "lucide-react";

interface MatchEvent {
  id: number;
  type: "Training" | "La Liga" | "Champions League" | "Copa del Rey";
  title: string;
  date: string;
  venue: string;
  opponent?: string;
  opponentLogo?: string;
  matchday?: string;
  status?: string;
  isHome?: boolean;
  category: "Football" | "Basketball";
  competition: string;
}

const NextEventsSection = () => {
  const [activeTab, setActiveTab] = useState("all");

  const events: MatchEvent[] = [
    {
      id: 1,
      type: "Training",
      title: "Training",
      date: "Monday, Sep 8, 4:30 PM h",
      venue: "Real Madrid City",
      status: "Closed door",
      category: "Football",
      competition: "Football · First Team · Male",
    },
    {
      id: 2,
      type: "La Liga",
      title: "La Liga",
      date: "Saturday, Sep 13, 4:15 PM h",
      venue: "Anoeta",
      opponent: "Real Sociedad",
      matchday: "Matchday 4",
      isHome: false,
      category: "Football",
      competition: "Football · First Team",
    },
    {
      id: 3,
      type: "Champions League",
      title: "Champions League",
      date: "Tuesday, Sep 16, 9:00 PM h",
      venue: "Estadio Santiago Bernabéu",
      opponent: "Olympique Marseille",
      matchday: "Matchday 1",
      isHome: true,
      category: "Football",
      competition: "Football · First Team",
    },
    {
      id: 4,
      type: "La Liga",
      title: "La Liga",
      date: "Saturday, Sep 20, 4:15 PM h",
      venue: "Estadio Santiago Bernabéu",
      opponent: "Espanyol",
      matchday: "Matchday 5",
      isHome: true,
      category: "Football",
      competition: "Football · First Team",
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Training":
        return "bg-[var(--rm-purple)] text-white";
      case "La Liga":
        return "bg-[var(--rm-navy)] text-white";
      case "Champions League":
        return "bg-[var(--rm-navy)] text-white";
      case "Copa del Rey":
        return "bg-red-600 text-white";
      default:
        return "bg-gray-600 text-white";
    }
  };

  const getCompetitionIcon = (type: string) => {
    switch (type) {
      case "Champions League":
        return "⚽"; // You can replace with actual icons
      case "La Liga":
        return "🏆";
      default:
        return "⚽";
    }
  };

  return (
    <section className="rm-section bg-white">
      <div className="rm-container">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--rm-navy)]">
            Next Events
          </h2>

          {/* Filter Tabs */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <svg
                className="w-4 h-4 text-[var(--rm-purple)]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[var(--rm-purple)] font-medium">
                Teams (1)
              </span>
            </div>

            <button className="flex items-center space-x-2 text-sm text-[var(--rm-purple)] font-medium">
              <CalendarIcon className="w-4 h-4" />
              <span>Subscribe</span>
            </button>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event, index) => (
            <div
              key={event.id}
              className="bg-white border border-[var(--rm-gray-200)] rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Event Type Header */}
              <div
                className={`h-32 flex flex-col items-center justify-center relative ${
                  event.type === "Training"
                    ? "bg-[var(--rm-purple)]"
                    : event.type === "Champions League"
                    ? "bg-[var(--rm-navy)]"
                    : "bg-[var(--rm-navy)]"
                }`}
              >
                {event.type === "Training" ? (
                  <div className="text-white text-center">
                    <div className="w-16 h-16 bg-white/20 rounded-lg mb-2 flex items-center justify-center mx-auto">
                      <svg
                        className="w-8 h-8 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 19V6l12 7-12 6z"
                        />
                      </svg>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-4 text-white">
                    {/* Team logos area */}
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                        <span className="text-[var(--rm-navy)] text-xs font-bold">
                          {event.opponent?.includes("Real Sociedad")
                            ? "RS"
                            : event.opponent?.includes("Marseille")
                            ? "OM"
                            : event.opponent?.includes("Espanyol")
                            ? "ESP"
                            : "RM"}
                        </span>
                      </div>
                      {event.type === "Champions League" && (
                        <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">⭐</span>
                        </div>
                      )}
                      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                        <span className="text-[var(--rm-navy)] text-xs font-bold">
                          RM
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Event Details */}
              <div className="p-4">
                {/* Competition Info */}
                <div className="text-xs text-[var(--rm-gray-500)] mb-2">
                  {event.competition}
                </div>

                {/* Event Title */}
                <h3 className="font-bold text-lg mb-1 text-[var(--rm-navy)]">
                  {event.title}
                </h3>

                {/* Matchday */}
                {event.matchday && (
                  <p className="text-sm text-[var(--rm-gray-500)] mb-3">
                    {event.matchday}
                  </p>
                )}

                {/* Date and Venue */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-[var(--rm-gray-600)]">
                    <CalendarIcon className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-[var(--rm-gray-600)]">
                    <MapPinIcon className="w-4 h-4" />
                    <span>{event.venue}</span>
                  </div>
                </div>

                {/* Status */}
                {event.status && (
                  <div className="mb-4">
                    <span className="inline-block bg-[var(--rm-gray-100)] text-[var(--rm-gray-600)] px-2 py-1 rounded text-xs">
                      {event.status}
                    </span>
                  </div>
                )}

                {/* More Button */}
                <button className="flex items-center space-x-1 text-[var(--rm-purple)] text-sm font-medium hover:underline">
                  <MoreHorizontal className="w-4 h-4" />
                  <span>More</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NextEventsSection;
