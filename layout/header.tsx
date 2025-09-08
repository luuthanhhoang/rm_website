"use client";

import React, { useState } from "react";
import { ChevronDownIcon, SearchIcon, UserIcon, MenuIcon } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-200">
      {/* Top sponsor bar */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-end items-center text-xs">
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Emirates</span>
            <span className="text-gray-600">Adidas</span>
            <button className="text-[var(--rm-navy)] hover:underline">
              See all the sponsors
            </button>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-[var(--rm-navy)] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">RM</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a
              href="#"
              className="text-gray-700 hover:text-[#001f3d] font-medium"
            >
              Madridistas
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-[#001f3d] font-medium"
            >
              Tickets
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-[#001f3d] font-medium"
            >
              Hospitality
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-[#001f3d] font-medium"
            >
              Tour
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-[#001f3d] font-medium"
            >
              Shop
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-[#001f3d] font-medium"
            >
              RM Play
            </a>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-100 rounded-md">
                <SearchIcon className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex items-center space-x-1 text-sm">
                <span className="text-gray-700">EN</span>
                <ChevronDownIcon className="w-4 h-4 text-gray-600" />
              </div>
            </div>

            <button className="bg-[var(--rm-navy)] text-white px-4 py-2 rounded-md hover:bg-[var(--rm-gray-700)] transition-colors flex items-center space-x-2">
              <UserIcon className="w-4 h-4" />
              <span>Sign in</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-md"
            >
              <MenuIcon className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <div className="space-y-4">
              <a
                href="#"
                className="block text-gray-700 hover:text-[#001f3d] font-medium"
              >
                Madridistas
              </a>
              <a
                href="#"
                className="block text-gray-700 hover:text-[#001f3d] font-medium"
              >
                Tickets
              </a>
              <a
                href="#"
                className="block text-gray-700 hover:text-[#001f3d] font-medium"
              >
                Hospitality
              </a>
              <a
                href="#"
                className="block text-gray-700 hover:text-[#001f3d] font-medium"
              >
                Tour
              </a>
              <a
                href="#"
                className="block text-gray-700 hover:text-[#001f3d] font-medium"
              >
                Shop
              </a>
              <a
                href="#"
                className="block text-gray-700 hover:text-[#001f3d] font-medium"
              >
                RM Play
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
