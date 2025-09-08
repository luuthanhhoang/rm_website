"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

interface NewsSlide {
  id: number;
  title: string;
  subtitle?: string;
  image: string;
  category: string;
}

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: NewsSlide[] = [
    {
      id: 1,
      title: "82-89: El Madrid gana el XIV Torneo Costa del Sol",
      image: "/api/placeholder/1200/600",
      category: "Basketball",
    },
    {
      id: 2,
      title: "0-6: Huijsen starts as Spain cruise to victory",
      image: "/api/placeholder/1200/600",
      category: "International",
    },
    {
      id: 3,
      title: "6-0: Courtois keeps clean sheet in Belgium's emphatic win",
      image: "/api/placeholder/1200/600",
      category: "International",
    },
    {
      id: 4,
      title: "3-1: Rüdiger features in Germany's win over Northern Ireland",
      image: "/api/placeholder/1200/600",
      category: "International",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-play functionality
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden bg-gray-900">
      {/* Slides Container */}
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `linear-gradient(rgba(26, 46, 75, 0.7), rgba(26, 46, 75, 0.7)), url(${slide.image})`,
              }}
            />

            {/* Content */}
            <div className="relative h-full flex items-center">
              <div className="rm-container w-full">
                <div className="max-w-4xl">
                  {/* Category Badge */}
                  <div className="mb-4">
                    <span className="inline-block bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                      {slide.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                    {slide.title}
                  </h1>

                  {/* Subtitle if exists */}
                  {slide.subtitle && (
                    <p className="text-lg md:text-xl text-white/90 mb-8">
                      {slide.subtitle}
                    </p>
                  )}

                  {/* Read More Button */}
                  <button className="bg-white text-[var(--rm-navy)] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
                    Read More
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-200 group"
        aria-label="Previous slide"
      >
        <ChevronLeftIcon className="w-6 h-6 text-white group-hover:text-white" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-200 group"
        aria-label="Next slide"
      >
        <ChevronRightIcon className="w-6 h-6 text-white group-hover:text-white" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentSlide
                ? "bg-white scale-110"
                : "bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
        <div
          className="h-full bg-white transition-all duration-1000 ease-linear"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
