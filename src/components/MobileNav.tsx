"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function MobileNav() {
  useEffect(() => {
    const mobileMenuButton = document.getElementById("mobile-menu-button");
    const mobileOverlay = document.getElementById("mobile-overlay");
    const mobileSidebar = document.getElementById("mobile-sidebar");
    const closeSidebar = document.getElementById("close-sidebar");

    function openSidebar() {
      mobileOverlay?.classList.remove("hidden");
      mobileSidebar?.classList.remove("-translate-x-full");
      document.body.style.overflow = "hidden";
    }

    function closeSidebarFunc() {
      mobileOverlay?.classList.add("hidden");
      mobileSidebar?.classList.add("-translate-x-full");
      document.body.style.overflow = "";
    }

    mobileMenuButton?.addEventListener("click", openSidebar);
    closeSidebar?.addEventListener("click", closeSidebarFunc);
    mobileOverlay?.addEventListener("click", closeSidebarFunc);

    const sidebarLinks = mobileSidebar?.querySelectorAll('a[href^="/"]');
    sidebarLinks?.forEach((link) => {
      link.addEventListener("click", closeSidebarFunc);
    });

    return () => {
      mobileMenuButton?.removeEventListener("click", openSidebar);
      closeSidebar?.removeEventListener("click", closeSidebarFunc);
      mobileOverlay?.removeEventListener("click", closeSidebarFunc);
      sidebarLinks?.forEach((link) => {
        link.removeEventListener("click", closeSidebarFunc);
      });
    };
  }, []);

  return (
    <>
      <div className="lg:hidden">
        <button
          id="mobile-menu-button"
          type="button"
          aria-label="Open navigation menu"
          className="text-gray-700 hover:text-green-600 hover:bg-green-50 p-3 rounded-xl transition-all duration-300"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      <div
        id="mobile-overlay"
        className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40 hidden transition-opacity duration-300"
      />

      <div
        id="mobile-sidebar"
        className="lg:hidden fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform -translate-x-full transition-transform duration-300 ease-in-out"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-green-100 bg-gradient-to-r from-green-50 to-white">
            <div className="flex items-center">
              <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-2 rounded-lg mr-3">
                <Image
                  className="h-10 w-10"
                  src="/logo.png"
                  alt="Valliams Technologies logo"
                  width={40}
                  height={40}
                />
              </div>
              <div>
                <span className="text-lg font-black text-gray-900">Valliams</span>
                <div className="flex items-center -mt-1">
                  <span className="text-xs text-green-600 font-bold">
                    Technologies
                  </span>
                  <div className="ml-2 px-1.5 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                    2026
                  </div>
                </div>
              </div>
            </div>
            <button
              id="close-sidebar"
              type="button"
              aria-label="Close navigation menu"
              className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="flex-1 px-6 py-6 space-y-2">
            <Link
              href="/"
              className="flex items-center text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-4 rounded-xl text-base font-semibold transition-all duration-300 group"
            >
              Home
            </Link>
            <Link
              href="/services"
              className="flex items-center text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-4 rounded-xl text-base font-semibold transition-all duration-300 group"
            >
              Services
            </Link>
            <Link
              href="/mvp"
              className="flex items-center text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-4 rounded-xl text-base font-semibold transition-all duration-300 group"
            >
              <span className="flex items-center justify-between w-full">
                Quick MVP
                <div className="ml-2 px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded-full">
                  HOT
                </div>
              </span>
            </Link>
            <Link
              href="/about"
              className="flex items-center text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-4 rounded-xl text-base font-semibold transition-all duration-300 group"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="flex items-center text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-4 rounded-xl text-base font-semibold transition-all duration-300 group"
            >
              Contact
            </Link>
          </div>

          <div className="p-6 border-t border-gray-100">
            <Link
              href="/mvp"
              className="block bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-4 rounded-xl text-center font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 mb-4"
            >
              Get Started Today
            </Link>
            <div className="text-center">
              <div className="text-sm text-gray-500 mb-2">
                Need help? Contact us:
              </div>
              <div className="text-sm font-medium text-green-600">
                +91 6383992292
              </div>
              <div className="text-sm text-gray-600">info@valliams.com</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
