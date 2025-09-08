"use client";

import React, { useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowRightIcon,
} from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  isNew?: boolean;
  colors?: string[];
}

const StoreSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const products: Product[] = [
    {
      id: 1,
      name: "Home Jersey 25/26",
      price: "€99.95",
      image: "/api/placeholder/300/300",
      category: "Jerseys",
      isNew: true,
      colors: ["white", "navy"],
    },
    {
      id: 2,
      name: "Away Jersey 25/26",
      price: "€99.95",
      image: "/api/placeholder/300/300",
      category: "Jerseys",
      isNew: true,
      colors: ["navy", "purple"],
    },
    {
      id: 3,
      name: "25/26 Third Jersey",
      price: "€99.95",
      image: "/api/placeholder/300/300",
      category: "Jerseys",
      colors: ["blue", "white"],
    },
    {
      id: 4,
      name: "Official Mbappé #10 Jersey",
      price: "€119.95",
      image: "/api/placeholder/300/300",
      category: "Player Jerseys",
      isNew: true,
      colors: ["white"],
    },
    {
      id: 5,
      name: "Training Collection",
      price: "€79.95",
      image: "/api/placeholder/300/300",
      category: "Training",
      colors: ["gray", "navy"],
    },
    {
      id: 6,
      name: "Casual Wear",
      price: "€59.95",
      image: "/api/placeholder/300/300",
      category: "Lifestyle",
      colors: ["white", "black"],
    },
  ];

  const itemsPerView = 4;
  const maxIndex = Math.max(0, products.length - itemsPerView);

  const goNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const goPrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const goToIndex = (index: number) => {
    setCurrentIndex(Math.min(index, maxIndex));
  };

  return (
    <section className="rm-section bg-white">
      <div className="rm-container">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--rm-navy)] mb-2">
              Official Store
            </h2>
            <p className="text-[var(--rm-gray-600)] text-lg">
              Featured Collections
            </p>
          </div>

          <button className="hidden md:flex items-center space-x-2 text-[var(--rm-purple)] font-medium hover:underline">
            <span>Find more products</span>
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Products Carousel */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={goPrev}
            disabled={currentIndex === 0}
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center z-10 hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeftIcon className="w-5 h-5 text-[var(--rm-navy)]" />
          </button>

          <button
            onClick={goNext}
            disabled={currentIndex >= maxIndex}
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center z-10 hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRightIcon className="w-5 h-5 text-[var(--rm-navy)]" />
          </button>

          {/* Products Grid */}
          <div className="overflow-hidden rounded-xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${
                  currentIndex * (100 / itemsPerView)
                }%)`,
              }}
            >
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className="w-full md:w-1/2 lg:w-1/4 flex-shrink-0 px-3"
                >
                  <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                    {/* Product Image */}
                    <div className="relative aspect-square bg-gradient-to-br from-[var(--rm-gray-50)] to-[var(--rm-gray-100)] overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-300 group-hover:scale-105"
                        style={{
                          backgroundImage: `url(${product.image})`,
                        }}
                      />

                      {/* New Badge */}
                      {product.isNew && (
                        <div className="absolute top-3 left-3">
                          <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                            New
                          </span>
                        </div>
                      )}

                      {/* Quick View Button */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                        <button className="bg-white text-[var(--rm-navy)] px-4 py-2 rounded-lg font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                          Quick View
                        </button>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      {/* Category */}
                      <p className="text-xs text-[var(--rm-gray-500)] mb-1 uppercase tracking-wide">
                        {product.category}
                      </p>

                      {/* Name */}
                      <h3 className="font-bold text-[var(--rm-navy)] mb-2 group-hover:text-[var(--rm-purple)] transition-colors duration-200">
                        {product.name}
                      </h3>

                      {/* Colors */}
                      {product.colors && (
                        <div className="flex space-x-2 mb-3">
                          {product.colors.map((color, colorIndex) => (
                            <div
                              key={colorIndex}
                              className={`w-4 h-4 rounded-full border-2 border-gray-300 ${
                                color === "white"
                                  ? "bg-white"
                                  : color === "navy"
                                  ? "bg-[var(--rm-navy)]"
                                  : color === "purple"
                                  ? "bg-[var(--rm-purple)]"
                                  : color === "blue"
                                  ? "bg-blue-500"
                                  : color === "gray"
                                  ? "bg-gray-400"
                                  : color === "black"
                                  ? "bg-black"
                                  : "bg-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      )}

                      {/* Price */}
                      <p className="text-lg font-bold text-[var(--rm-navy)] mb-4">
                        {product.price}
                      </p>

                      {/* Shop Now Button */}
                      <button className="w-full bg-[var(--rm-purple)] text-white py-3 rounded-lg font-medium hover:bg-[var(--rm-purple-light)] transition-colors duration-200 transform hover:scale-105">
                        Shop now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: maxIndex + 1 }, (_, index) => (
              <button
                key={index}
                onClick={() => goToIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentIndex
                    ? "bg-[var(--rm-purple)] w-8"
                    : "bg-[var(--rm-gray-300)] hover:bg-[var(--rm-gray-400)]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mobile Find More Button */}
        <div className="mt-8 text-center md:hidden">
          <button className="flex items-center space-x-2 text-[var(--rm-purple)] font-medium mx-auto hover:underline">
            <span>Find more products</span>
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default StoreSection;
