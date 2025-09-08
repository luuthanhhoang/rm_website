"use client";

import React from "react";

const CommunitySection = () => {
  return (
    <section className="rm-section bg-[var(--rm-gray-50)]">
      <div className="rm-container">
        <h2 className="text-2xl md:text-3xl font-bold text-[var(--rm-navy)] mb-8 text-center">
          Madridista Community
        </h2>

        {/* Community Card */}
        <div className="bg-gradient-to-r from-[var(--rm-navy)] via-[var(--rm-navy)] to-blue-900 rounded-2xl overflow-hidden shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center">
            {/* Left Side - Image/Avatar */}
            <div className="lg:w-1/2 p-8 lg:p-12 flex items-center justify-center">
              <div className="relative">
                {/* Xabi Image Placeholder */}
                <div className="w-40 h-40 md:w-48 md:h-48 bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border-2 border-white/20">
                  <div className="w-full h-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center">
                    <div className="text-6xl">👤</div>
                  </div>
                </div>

                {/* Floating Text */}
                <div className="absolute -top-4 -right-4 bg-white rounded-xl px-4 py-2 shadow-lg">
                  <p className="text-[var(--rm-navy)] font-bold text-sm">
                    Xabi is counting on you
                  </p>
                  <div className="absolute bottom-0 left-6 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[8px] border-l-transparent border-r-transparent border-t-white"></div>
                </div>
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="lg:w-1/2 p-8 lg:p-12">
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-[var(--rm-navy)] mb-6">
                  Join the Madridista Community
                </h3>

                <p className="text-[var(--rm-gray-600)] mb-8 leading-relaxed">
                  Become part of the world's greatest football family. Connect
                  with millions of fans, get exclusive content, and never miss a
                  moment of Real Madrid magic.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-[var(--rm-gray-700)]">
                    <div className="w-2 h-2 bg-[var(--rm-purple)] rounded-full"></div>
                    <span className="text-sm">Exclusive member content</span>
                  </div>
                  <div className="flex items-center space-x-3 text-[var(--rm-gray-700)]">
                    <div className="w-2 h-2 bg-[var(--rm-purple)] rounded-full"></div>
                    <span className="text-sm">Priority access to tickets</span>
                  </div>
                  <div className="flex items-center space-x-3 text-[var(--rm-gray-700)]">
                    <div className="w-2 h-2 bg-[var(--rm-purple)] rounded-full"></div>
                    <span className="text-sm">Connect with global fans</span>
                  </div>
                </div>

                <button className="w-full bg-[var(--rm-purple)] hover:bg-[var(--rm-purple-light)] text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg mt-8">
                  Join the team
                </button>

                <p className="text-xs text-[var(--rm-gray-500)] text-center mt-4">
                  Free to join • Over 10M members worldwide
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-[var(--rm-navy)] mb-2">
              500M+
            </div>
            <p className="text-[var(--rm-gray-600)]">Global Fans</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[var(--rm-navy)] mb-2">
              10M+
            </div>
            <p className="text-[var(--rm-gray-600)]">Community Members</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[var(--rm-navy)] mb-2">
              195
            </div>
            <p className="text-[var(--rm-gray-600)]">Countries</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
