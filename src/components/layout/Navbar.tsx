"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  const toggleLang = () => {
    setLocale(locale === "ar" ? "en" : "ar");
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass-nav shadow-sm" : "bg-transparent"}`}>
      <div className="container mx-auto flex justify-between items-center px-8 py-4">
        <div className="text-xl font-bold tracking-tighter text-stone-900 flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-primary font-black text-2xl">TAJ</span>
            <span className="font-headline">تاج السلامة</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center font-headline font-medium text-sm tracking-tight">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                className={`cursor-pointer transition-colors ${isActive
                  ? "text-primary font-bold border-b-2 border-primary pb-1"
                  : "text-stone-900 font-bold hover:text-primary"
                  }`}
                href={link.href}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface text-sm font-bold cursor-pointer hover:bg-primary/10 transition-all active:scale-95"
            aria-label="Switch language"
          >
            <span className="text-xs">🌐</span>
            {locale === "ar" ? "EN" : "عربي"}
          </button>

          <Link href="/contact" className="cursor-pointer hidden sm:inline-block">
            <button className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-headline font-bold text-sm shadow-lg hover:bg-primary-container transition-all active:scale-95 cursor-pointer">
              {t.nav.getQuote}
            </button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden cursor-pointer text-on-surface"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur-xl border-t border-outline-variant/10 shadow-lg">
          <div className="container mx-auto px-8 py-6 flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  className={`cursor-pointer py-2 text-lg transition-colors ${isActive
                    ? "text-primary font-bold"
                    : "text-stone-900 font-bold hover:text-primary"
                    }`}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link href="/contact" className="mt-2" onClick={() => setMobileOpen(false)}>
              <button className="w-full bg-primary text-on-primary px-6 py-3 rounded-lg font-headline font-bold text-sm shadow-lg hover:bg-primary-container transition-all cursor-pointer">
                {t.nav.getQuote}
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
