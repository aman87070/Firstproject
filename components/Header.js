"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation"; // ⬅️ import usePathname
import React, { useState, useEffect, useRef } from "react";
import { GrApps } from "react-icons/gr";
import "./Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navRef = useRef(null);
  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);

  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { href: "/signIn", label: "Login " },
    { href: "/signUp", label: "Register" },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMenuOpen &&
        navRef.current &&
        !navRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }

      if (
        isDropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen, isDropdownOpen]);

  const handleNavigation = (path) => {
    router.push(path);
    setIsDropdownOpen(false);
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full h-[8vh] flex justify-between items-center px-4 shadow-md bg-white fixed top-0 z-50">
      <Link
        href="/"
        className="font-bold text-blue-500 
                 text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 
                 hover:text-blue-700 transition-colors duration-200"
      >
        This best Company
      </Link>

      <button
        ref={buttonRef}
        onClick={() => setIsMenuOpen((prev) => !prev)}
        className="md:hidden text-xl"
      >
        <GrApps />
      </button>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-6 items-center">
        {navItems.map((item, index) =>
          item.isDropdown ? (
            <div key={index} className="relative group">
              <button
                className={`flex items-center gap-1 text-gray-700 hover:text-blue-600 font-medium`}
              >
                {item.label}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="absolute hidden group-hover:block bg-white shadow-lg rounded mt-0 min-w-[160px] z-50">
                {item.items.map((subItem, subIndex) => (
                  <button
                    key={subIndex}
                    onClick={() => handleNavigation(subItem.href)}
                    className={`block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm ${
                      pathname === subItem.href
                        ? "text-blue-600 font-medium"
                        : "text-gray-700"
                    }`}
                  >
                    {subItem.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <Link
              key={index}
              href={item.href}
              className={`transition duration-300 ease-in-out no-underline
    ${pathname === item.href ? "text-blue-600 font-semibold" : "text-gray-700"}
    ${
      item.label.trim() === "Login" || item.label.trim() === "Signup"
        ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-3 py-1 rounded-full shadow-md hover:shadow-lg font-semibold"
        : ""
    }
  `}
            >
              <span
                className={`relative group inline-block ${
                  item.label !== "Login" ? "pb-1" : ""
                }`}
              >
                {item.label}
                {item.label !== "Login" && (
                  <span className="absolute left-1/2 bottom-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                )}
              </span>
            </Link>
          )
        )}
      </nav>

      {/* Mobile Nav */}
      <nav
        ref={navRef}
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-md transition-all duration-300 overflow-hidden z-40 ${
          isMenuOpen ? "max-h-screen py-4" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-start px-4 space-y-2">
          {navItems.map((item, index) =>
            item.isDropdown ? (
              <div key={index} className="w-full">
                <button
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                  className="w-full flex justify-between items-center text-gray-700 py-2"
                >
                  {item.label}
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isDropdownOpen && (
                  <div className="ml-4">
                    {item.items.map((subItem, subIndex) => (
                      <button
                        key={subIndex}
                        onClick={() => handleNavigation(subItem.href)}
                        className={`block text-left text-sm text-gray-700 py-1 w-full ${
                          pathname === subItem.href
                            ? "text-blue-600 font-medium"
                            : ""
                        }`}
                      >
                        {subItem.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={index}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block w-full text-gray-700 py-2 ${
                  pathname === item.href ? "text-blue-600 font-medium" : ""
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
