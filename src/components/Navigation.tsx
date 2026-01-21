"use client";

import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname?.startsWith(href);
  return (
    <nav className="sticky top-0 bg-black/80 supports-[backdrop-filter]:backdrop-blur-md border-y border-[#9f9f9f4d] z-50">
      <div className="relative max-w-[1230px] mx-auto px-4 md:px-8 py-3 md:py-4">
        <div className="flex items-center justify-between">
          <Link href="/#home" aria-label="Go to Home" className="text-white font-bold text-xl -ml-1 md:ml-0">
            <Image
              src="/Image/VoltsLogo.svg"
              alt="Volts Technologies Logo"
              width={100}
              height={100}
              className="w-16 h-auto md:w-[100px]"
            />
          </Link>
          <div className="hidden md:flex gap-14 items-center space-x-8">
            <Link
              href="/courses"
              className={`relative pb-2 transition-colors ${isActive("/courses") ? "text-yellow-400 font-semibold" : "text-gray-300 hover:text-white"}`}
            >
              Courses
              {isActive("/courses") && (
                <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-2 h-1.5 w-14 rounded-full bg-yellow-400 ring-4 ring-cyan-400/40" />
              )}
            </Link>
            <Link
              href="/electronics"
              className={`relative pb-2 transition-colors ${isActive("/electronics") ? "text-yellow-400 font-semibold" : "text-gray-300 hover:text-white"}`}
            >
              Electronics
              {isActive("/electronics") && (
                <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-2 h-1.5 w-14 rounded-full bg-yellow-400 ring-4 ring-cyan-400/40" />
              )}
            </Link>
            <a
              href="#services"
              className="text-gray-300 hover:text-white transition-colors pb-2"
            >
              Services
            </a>
          </div>
          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex relative items-center justify-center h-12 px-10 text-white font-semibold"
          >
            <span className="relative z-10">Get in Touch</span>
            {/* Outline fills the anchor box so text stays perfectly centered */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 220 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              {/* Tag-like outline with rounded corners and a small angled notch on bottom-right */}
              <path
                d="M18 2h162c8 0 14 6 14 14v16l-18 18H18C9.163 50 2 42.837 2 34V18C2 9.163 9.163 2 18 2Z"
                stroke="#FFB202"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Small notch accent on bottom-right */}
              <path d="M194 31V16" stroke="#FFB202" strokeWidth="2" strokeLinecap="round" />
              {/* Left decorative dots */}
              <circle cx="22" cy="14" r="3" fill="white" />
              <circle cx="22" cy="30" r="3" fill="white" />
            </svg>
          </a>
          {/* Mobile hamburger */}
          <button
            aria-label="Toggle menu"
            className="md:hidden text-white p-1 border border-white/15 rounded-md hover:bg-white/5"
            onClick={() => setOpen(!open)}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {open ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <path d="M3 6h18" />
                  <path d="M3 12h18" />
                  <path d="M3 18h18" />
                </>
              )}
            </svg>
          </button>
        </div>
        {/* Mobile menu */}
        <div
          className={`md:hidden absolute left-0 right-0 top-full bg-black/95 border-t border-[#9F9F9F]/40 shadow-lg transition-all duration-200 ${
            open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="max-w-[1230px] mx-auto px-8 py-4">
            <div className="flex flex-col gap-2">
              <Link
                href="/courses"
                className={`relative px-2 py-2 transition-colors ${isActive("/courses") ? "text-yellow-400 font-semibold" : "text-gray-300 hover:text-white"}`}
              >
                Courses
                {isActive("/courses") && (
                  <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-1 h-1.5 w-14 rounded-full bg-yellow-400 ring-4 ring-cyan-400/40" />
                )}
              </Link>
              <Link
                href="/electronics"
                className={`relative px-2 py-2 transition-colors ${isActive("/electronics") ? "text-yellow-400 font-semibold" : "text-gray-300 hover:text-white"}`}
              >
                Electronics
                {isActive("/electronics") && (
                  <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-1 h-1.5 w-14 rounded-full bg-yellow-400 ring-4 ring-cyan-400/40" />
                )}
              </Link>
              <a href="#services" className="px-2 py-2 text-gray-300 hover:text-white">Services</a>
              <a href="#contact" className="mt-2 relative inline-flex items-center justify-center h-11 px-8 text-white font-semibold">
                <span className="relative z-10">Get in Touch</span>
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 220 52" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                  <path d="M18 2h162c8 0 14 6 14 14v16l-18 18H18C9.163 50 2 42.837 2 34V18C2 9.163 9.163 2 18 2Z" stroke="#FFB202" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M194 31V16" stroke="#FFB202" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="22" cy="14" r="3" fill="white" />
                  <circle cx="22" cy="30" r="3" fill="white" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
