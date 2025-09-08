"use client";

import React, { useState } from "react";

interface StadiumPoint {
  id: number;
  title: string;
  position: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
}

const StadiumSection = () => {
  const [activePoint, setActivePoint] = useState<number | null>(null);

  const stadiumPoints: StadiumPoint[] = [
    {
      id: 1,
      title: "1 - Main façade Castellana",
      position: { top: "20%", left: "25%" },
    },
    {
      id: 2,
      title: "2 - Plaza Sagrados Corazones",
      position: { bottom: "30%", left: "35%" },
    },
    {
      id: 3,
      title: "3 - Corner of Castellana and Rafael Salgado",
      position: { top: "20%", right: "25%" },
    },
    {
      id: 4,
      title: "4 - Corner of Padre Damián and Rafael Salgado",
      position: { bottom: "30%", right: "35%" },
    },
  ];

  return (
    <section className="rm-section bg-[var(--rm-navy)] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M50 50c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm40 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zM10 50c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="rm-container relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            View the Stadium redevelopment work
          </h2>
          <p className="text-white/80 text-lg">
            Follow the transformation of the Santiago Bernabéu Stadium
          </p>
        </div>

        {/* Stadium Image with Interactive Points */}
        <div className="relative max-w-4xl mx-auto mb-12">
          {/* Stadium Image Placeholder */}
          <div className="relative h-96 md:h-[500px] bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl overflow-hidden shadow-2xl">
            {/* Stadium aerial view background */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='400' height='300' fill='%23374151'/%3E%3Cellipse cx='200' cy='150' rx='150' ry='100' fill='%234B5563'/%3E%3Cellipse cx='200' cy='150' rx='120' ry='80' fill='%235B7C5B'/%3E%3Ctext x='200' y='160' text-anchor='middle' fill='white' font-size='20'%3EStadium Aerial View%3C/text%3E%3C/svg%3E")`,
              }}
            />

            {/* Interactive Points */}
            {stadiumPoints.map((point) => (
              <div
                key={point.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={point.position}
              >
                <div
                  className={`group cursor-pointer transition-all duration-300 ${
                    activePoint === point.id ? "scale-110" : "hover:scale-105"
                  }`}
                  onMouseEnter={() => setActivePoint(point.id)}
                  onMouseLeave={() => setActivePoint(null)}
                >
                  {/* Point Marker */}
                  <div
                    className={`w-4 h-4 bg-[var(--rm-purple)] rounded-full shadow-lg transition-all duration-300 ${
                      activePoint === point.id
                        ? "scale-150 ring-4 ring-white/50"
                        : ""
                    }`}
                  />

                  {/* Tooltip */}
                  <div
                    className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                      activePoint === point.id
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2 pointer-events-none"
                    }`}
                  >
                    <div className="bg-[var(--rm-purple)] text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shadow-xl">
                      {point.title}
                      {/* Arrow */}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[var(--rm-purple)]" />
                    </div>
                  </div>
                </div>

                {/* Pulsing ring animation */}
                <div
                  className={`absolute inset-0 rounded-full bg-[var(--rm-purple)] opacity-30 ${
                    activePoint === point.id ? "animate-ping" : ""
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Stadium Info Cards */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stadiumPoints.map((point, index) => (
              <div
                key={point.id}
                className={`bg-white/10 backdrop-blur-sm rounded-xl p-4 cursor-pointer transition-all duration-300 hover:bg-white/15 hover:scale-105 ${
                  activePoint === point.id ? "bg-white/20 scale-105" : ""
                }`}
                onMouseEnter={() => setActivePoint(point.id)}
                onMouseLeave={() => setActivePoint(null)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-[var(--rm-purple)] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">
                      {point.id}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm leading-tight">
                      {point.title.replace(`${point.id} - `, "")}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stadium Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">81,044</div>
            <p className="text-white/80">Capacity</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">€1.2B</div>
            <p className="text-white/80">Investment</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">2025</div>
            <p className="text-white/80">Completion</p>
          </div>
        </div>

        {/* Learn More Button */}
        <div className="text-center mt-12">
          <button className="bg-white text-[var(--rm-navy)] px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 shadow-lg">
            Explore the New Bernabéu
          </button>
        </div>
      </div>
    </section>
  );
};

export default StadiumSection;
