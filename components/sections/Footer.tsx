"use client";

import React from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  Twitch,
  MessageSquare,
  Music,
} from "lucide-react";

const Footer = () => {
  const footerSections = [
    {
      title: "Football",
      links: ["First Team", "Academy", "Women's Team"],
    },
    {
      title: "Basketball",
      links: ["Basketball First Team"],
    },
    {
      title: "The Club",
      links: [
        "Schedule",
        "Transparency and Sustainability",
        "Sponsors",
        "Values",
        "Honours",
        "History",
        "Fan clubs",
        "Bernabéu Stadium",
        "Real Madrid City",
        "Movistar Arena",
        "Contact",
      ],
    },
    {
      title: "Bernabéu Stadium",
      links: [
        "RMTV live",
        "News",
        "Foundation Real Madrid",
        "RM Next",
        "RM Graduate School",
      ],
    },
    {
      title: "Madridistas",
      links: ["Hospitality", "Shop", "Tour", "Tickets", "RM Play"],
    },
  ];

  const mainSponsors = [
    { name: "Emirates", logo: "🛫", color: "bg-red-600" },
    { name: "adidas", logo: "👟", color: "bg-black" },
    { name: "HP", logo: "💻", color: "bg-blue-600" },
  ];

  const sponsors = [
    "Mahou",
    "DUBAI",
    "BMW",
    "Louis Vuitton",
    "EA Sports",
    "Abbott",
    "NIVEA",
    "Kress",
    "Linglong",
    "Adobe",
    "Palladium",
    "Daktronics",
    "Cisco",
    "Softek",
    "Canon",
    "Unicaja",
    "Orange",
    "Hisense",
    "Codere",
    "Sanitas",
    "Coca-Cola",
    "Corpay",
    "Solar",
    "Euro",
    "开云体育",
    "SportyBet",
    "Bantrab",
    "VOLT",
    "الإمارات الإسلامي",
  ];

  const socialMedia = [
    { name: "Facebook", icon: Facebook, url: "#" },
    { name: "Instagram", icon: Instagram, url: "#" },
    { name: "Twitter", icon: Twitter, url: "#" },
    { name: "YouTube", icon: Youtube, url: "#" },
    { name: "TikTok", icon: Music, url: "#" },
    { name: "LinkedIn", icon: Linkedin, url: "#" },
    { name: "Twitch", icon: Twitch, url: "#" },
    { name: "Discord", icon: MessageSquare, url: "#" },
  ];

  return (
    <footer className="bg-white border-t border-[var(--rm-gray-200)]">
      {/* Main Footer Content */}
      <div className="rm-container py-16">
        {/* Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-bold text-[var(--rm-navy)] mb-4 text-sm uppercase tracking-wide">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-[var(--rm-gray-600)] hover:text-[var(--rm-navy)] text-sm transition-colors duration-200 hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App Download Section */}
        <div className="text-center mb-16">
          <p className="text-[var(--rm-gray-500)] text-sm mb-2">Download Now</p>
          <h3 className="text-[var(--rm-navy)] font-bold text-lg mb-6">
            Official App Fan
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {/* Google Play */}
            <a
              href="#"
              className="bg-black text-white px-6 py-3 rounded-lg flex items-center space-x-3 hover:bg-gray-800 transition-colors duration-200 group"
            >
              <div className="text-2xl">📱</div>
              <div className="text-left">
                <div className="text-xs opacity-80">GET IT ON</div>
                <div className="font-semibold">Google Play</div>
              </div>
            </a>

            {/* App Store */}
            <a
              href="#"
              className="bg-black text-white px-6 py-3 rounded-lg flex items-center space-x-3 hover:bg-gray-800 transition-colors duration-200 group"
            >
              <div className="text-2xl">🍎</div>
              <div className="text-left">
                <div className="text-xs opacity-80">Download on the</div>
                <div className="font-semibold">App Store</div>
              </div>
            </a>

            {/* Huawei AppGallery */}
            <a
              href="#"
              className="bg-black text-white px-6 py-3 rounded-lg flex items-center space-x-3 hover:bg-gray-800 transition-colors duration-200 group"
            >
              <div className="text-2xl">📲</div>
              <div className="text-left">
                <div className="text-xs opacity-80">EXPLORE IT ON</div>
                <div className="font-semibold">AppGallery</div>
              </div>
            </a>
          </div>
        </div>

        {/* Sponsors Section */}
        <div className="text-center mb-16">
          {/* Main Sponsors */}
          <div className="flex justify-center items-center gap-8 mb-12 flex-wrap">
            {mainSponsors.map((sponsor, index) => (
              <div
                key={index}
                className={`${sponsor.color} text-white px-8 py-4 rounded-lg hover:scale-105 transition-transform duration-200 cursor-pointer`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{sponsor.logo}</span>
                  <span className="font-bold text-lg">{sponsor.name}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Secondary Sponsors Grid */}
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-6 items-center justify-center mb-8">
            {sponsors.map((sponsor, index) => (
              <div
                key={index}
                className="text-[var(--rm-gray-600)] hover:text-[var(--rm-navy)] text-xs md:text-sm font-semibold cursor-pointer transition-colors duration-200 text-center p-2"
              >
                {sponsor}
              </div>
            ))}
          </div>

          {/* Bottom Sponsor */}
          <div className="text-[var(--rm-gray-600)] font-semibold text-sm">
            PORCELANOSA
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-[var(--rm-gray-50)] border-t border-[var(--rm-gray-200)]">
        <div className="rm-container py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            {/* Logo and Social Media */}
            <div className="flex items-center space-x-8 mb-6 lg:mb-0">
              {/* Real Madrid Logo */}
              <div className="w-12 h-12 bg-[var(--rm-navy)] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">RM</span>
              </div>

              {/* Social Media Icons */}
              <div className="flex space-x-4">
                {socialMedia.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      className="w-8 h-8 bg-[var(--rm-gray-400)] hover:bg-[var(--rm-navy)] rounded-full flex items-center justify-center transition-colors duration-200 group"
                      aria-label={social.name}
                    >
                      <IconComponent className="w-4 h-4 text-white" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Legal Links */}
            <div className="text-xs text-[var(--rm-gray-500)] text-center lg:text-right">
              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-1">
                <span>Real Madrid © 2025 All rights reserved</span>
                <span className="hidden sm:inline">•</span>
                <a
                  href="#"
                  className="hover:text-[var(--rm-navy)] transition-colors duration-200"
                >
                  SEE ALL SPONSORS
                </a>
                <span>•</span>
                <a
                  href="#"
                  className="hover:text-[var(--rm-navy)] transition-colors duration-200"
                >
                  Legal notice
                </a>
                <span>•</span>
                <a
                  href="#"
                  className="hover:text-[var(--rm-navy)] transition-colors duration-200"
                >
                  Privacy Policy
                </a>
                <span>•</span>
                <a
                  href="#"
                  className="hover:text-[var(--rm-navy)] transition-colors duration-200"
                >
                  Cookies Policy
                </a>
                <span>•</span>
                <a
                  href="#"
                  className="hover:text-[var(--rm-navy)] transition-colors duration-200"
                >
                  Canal de información
                </a>
                <span>•</span>
                <a
                  href="#"
                  className="hover:text-[var(--rm-navy)] transition-colors duration-200"
                >
                  realmadrid.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
