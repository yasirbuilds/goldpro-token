"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import CreditCardIcon from "../assets/Icons/CreditCardIcon";
import { X } from "lucide-react";

const Header = () => {
  const [showHeader, setShowHeader] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 10);
      if (currentScrollY < lastScrollY.current || currentScrollY < 10) {
        setShowHeader(true);
      } else {
        setShowHeader(false);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <div
        style={{
          transition: "transform 0.3s ease, background 0.3s",
          transform: showHeader ? "translateY(0)" : "translateY(-100%)",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: scrolled ? "white" : "transparent",
        }}
      >
        <header className="flex items-center justify-between px-4 md:px-12 py-4">
          <div>
            <Link href="/">
              <Image
                src="/Images/Logo.svg"
                alt="Logo"
                width={150}
                height={34}
              />
            </Link>
          </div>
          <div>
            <nav className="hidden md:flex items-center gap-12 py-6 shadow-md px-10 bg-white rounded-full">
              {/* Updated navigation links and ids */}
              <Link href="#feature-section">
                <button className="cursor-pointer">Key Features</button>
              </Link>
              <Link href="#use-section">
                <button className="cursor-pointer">Uses of GPRO</button>
              </Link>
              <Link href="#spend-section">
                <button className="cursor-pointer">Spend GPRO</button>
              </Link>
              <Link href="#get-section">
                <button className="cursor-pointer">Get GPRO</button>
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="hidden md:flex gap-4">
              <button className="rounded py-1.5 px-4 bg-[#ffb719]">
                Buy GPRO
              </button>
              <button className="rounded py-1.5 px-4 bg-black text-white flex items-center gap-2">
                <CreditCardIcon />
                Console
              </button>
            </div>
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-2">
              <span className="text-sm font-medium">Menu</span>
              <button
                className="flex flex-col gap-1 p-2"
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
              >
                <span
                  className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${
                    mobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
                  }`}
                ></span>
                <span
                  className={`block w-6 h-0.5 bg-black transition-opacity duration-300 ${
                    mobileMenuOpen ? "opacity-0" : ""
                  }`}
                ></span>
                <span
                  className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${
                    mobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                  }`}
                ></span>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile menu backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile menu sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[70%] bg-[#161920] text-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <Link href="/">
              <Image
                src="/Images/Logo_white.png"
                alt="Logo"
                width={120}
                height={28}
              />
            </Link>
            <button
              onClick={closeMobileMenu}
              className=""
              aria-label="Close menu"
            >
              <X />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-6 p-6 flex-1">
            <Link href="#feature-section" onClick={closeMobileMenu}>
              <button className="text-left text-lg font-medium hover:text-[#ffb719] transition-colors">
                Key Features
              </button>
            </Link>
            <Link href="#use-section" onClick={closeMobileMenu}>
              <button className="text-left text-lg font-medium hover:text-[#ffb719] transition-colors">
                Uses of GPRO
              </button>
            </Link>
            <Link href="#spend-section" onClick={closeMobileMenu}>
              <button className="text-left text-lg font-medium hover:text-[#ffb719] transition-colors">
                Spend GPRO
              </button>
            </Link>
            <Link href="#get-section" onClick={closeMobileMenu}>
              <button className="text-left text-lg font-medium hover:text-[#ffb719] transition-colors">
                Get GPRO
              </button>
            </Link>
          </nav>

          {/* Buttons */}
          <div className="flex flex-col gap-4 p-6 border-t">
            <button className="rounded py-3 px-4 bg-[#ffb719] text-center font-medium text-black">
              Buy GPRO
            </button>
            <button className="rounded py-3 px-4 bg-black text-white flex items-center justify-center gap-2 font-medium">
              <CreditCardIcon />
              Console
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
