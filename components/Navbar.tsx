"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Users, Camera, Mail, Menu, X, Gift, Sparkles } from "lucide-react";
import Image from "next/image";

type NavItem = {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  external?: boolean;
};

const navItems: NavItem[] = [
  { name: "About", href: "/?home=1#about", icon: Users },
  { name: "Portfolio", href: "/?home=1#portfolio", icon: Camera },
  { name: "Katalog Sewa", href: "/dekorasi#pricelist", icon: Gift },
  {
    name: "Contact",
    href: "https://wa.me/6281287696679?text=Halo%20Salt%20%26%20Light!%20Saya%20datang%20dari%20website%20dan%20tertarik%20untuk%20mengorganisir%20sebuah%20acara.",
    icon: Mail,
    external: true,
  },
];

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const leftItems = navItems.slice(0, 2);
  const rightItems = navItems.slice(2, 4);

  const handleLogoClick = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleBurgerClick = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const renderNavLink = (
    item: NavItem,
    className: string,
    onClick?: () => void,
  ) => {
    if (item.external) {
      return (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          className={className}
        >
          {item.name}
        </a>
      );
    }

    return (
      <Link
        key={item.name}
        href={item.href}
        onClick={onClick}
        className={className}
      >
        {item.name}
      </Link>
    );
  };

  const LogoContent = (
    <div className="flex h-20 w-20 items-center justify-center transition-transform duration-300 hover:scale-105 p-1">
      <Image
        src="/logo.webp"
        alt="SALT & LIGHT Logo"
        width={72}
        height={72}
        priority
      />
    </div>
  );

  return (
    <nav className="sticky top-0 z-50 w-full shadow-md bg-primary bg-opacity-95 backdrop-blur-sm py-2">
      <div className="relative mx-auto flex h-20 items-center justify-between px-4 lg:px-8 max-w-7xl">
        {/* --- 1. Center Logo/Button (Always Centered) --- */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Link href="/?home=1" aria-label="Home" className="hidden md:block">
            {LogoContent}
          </Link>

          <button
            onClick={handleLogoClick}
            className="md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label="Toggle navigation"
            type="button"
          >
            {LogoContent}
          </button>
        </div>

        {/* --- 2. Left Navigation Links (Desktop Only) --- */}
        <div className="hidden md:flex flex-1 justify-end items-center space-x-8 lg:space-x-12 pr-24 lg:pr-32 text-gray-700">
          {leftItems.map((item) =>
            renderNavLink(
              item,
              "hover:text-amber-600 transition duration-200 text-sm font-medium whitespace-nowrap",
            ),
          )}
        </div>

        {/* --- 3. Right Navigation Links (Desktop Only & Mobile Filler) --- */}
        <div className="flex flex-1 justify-start items-center pl-24 lg:pl-32 text-gray-700">
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
            {rightItems.map((item) =>
              renderNavLink(
                item,
                "hover:text-amber-600 transition duration-200 text-sm font-medium whitespace-nowrap",
              ),
            )}

            <Link
              href="/dekorasi"
              className="inline-flex items-center gap-1.5 rounded-full  px-4 py-2 text-xs font-semibold text-gray-700 shadow-sm transition hover:bg-amber-600 hover:text-gray-200 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Galeri Dekorasi</span>
            </Link>
          </div>

          <div className="md:hidden w-12" aria-hidden="true" />

          <button
            onClick={handleBurgerClick}
            className="absolute right-4 top-1/2 -translate-y-1/2 md:hidden flex items-center justify-center p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            type="button"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Off-canvas menu (Dropdown) */}
      {isMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden absolute w-full bg-primary shadow-xl"
        >
          <div className="flex flex-col items-center py-4 space-y-1">
            <Link
              href="/?home=1"
              onClick={() => setIsMenuOpen(false)}
              className="py-2 text-gray-700 font-medium hover:text-amber-600"
            >
              Home
            </Link>
            {navItems.map((item) =>
              renderNavLink(
                item,
                "py-2 text-gray-700 font-medium hover:text-amber-600",
                () => setIsMenuOpen(false),
              ),
            )}
            <Link
              href="/dekorasi"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-amber-600"
            >
              <Sparkles className="w-4 h-4" />
              <span>Galeri Dekorasi</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
