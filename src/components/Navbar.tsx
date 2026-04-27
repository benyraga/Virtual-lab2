"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/praktikum", label: "Praktikum" },
  { href: "/modul", label: "Modul" },
  { href: "/simulasi", label: "Simulasi" },
  { href: "/referensi", label: "Referensi" },
  { href: "/tentang", label: "Tentang" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg"
          : "bg-gradient-to-r from-blue-900 to-blue-800"
      }`}
    >
      {/* Top bar */}
      <div
        className={`text-xs py-1 px-4 text-center transition-all ${
          scrolled ? "bg-blue-900 text-yellow-300" : "bg-blue-950 text-yellow-300"
        }`}
      >
        Program Studi Teknik Elektro – Fakultas Teknik Industri – Universitas Pertamina
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-blue-900 font-black text-lg shadow-md group-hover:scale-105 transition-transform">
              UP
            </div>
            <div className="leading-tight">
              <div
                className={`font-bold text-sm transition-colors ${
                  scrolled ? "text-blue-900" : "text-white"
                }`}
              >
                E-Modul Elektronika Daya
              </div>
              <div
                className={`text-xs transition-colors ${
                  scrolled ? "text-blue-600" : "text-blue-200"
                }`}
              >
                Universitas Pertamina
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    isActive
                      ? "bg-yellow-400 text-blue-900"
                      : scrolled
                      ? "text-blue-800 hover:bg-blue-50"
                      : "text-white hover:bg-blue-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <button
            className={`md:hidden p-2 rounded-md transition-colors ${
              scrolled
                ? "text-blue-900 hover:bg-blue-50"
                : "text-white hover:bg-blue-700"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className={`md:hidden py-2 border-t ${scrolled ? "border-blue-100 bg-white" : "border-blue-700 bg-blue-800"}`}>
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-yellow-400 bg-blue-900"
                      : scrolled
                      ? "text-blue-800 hover:bg-blue-50"
                      : "text-white hover:bg-blue-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
