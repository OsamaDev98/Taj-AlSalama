"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass-nav shadow-sm" : "bg-transparent py-4"}`}>
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <div className="text-xl font-bold tracking-tighter text-stone-900 flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-primary font-black text-2xl">TAJ</span>
            <span className="font-headline">تاج السلامة</span>
          </Link>
        </div>
        <div className="hidden md:flex gap-8 items-center font-headline font-medium text-sm tracking-tight">
          <Link className="text-primary font-bold border-b-2 border-primary pb-1" href="/">
            الرئيسية
          </Link>
          <Link className="text-stone-600 hover:text-primary transition-colors" href="/#services">
            خدماتنا
          </Link>
          <Link className="text-stone-600 hover:text-primary transition-colors" href="/#projects">
            المشاريع
          </Link>
          <Link className="text-stone-600 hover:text-primary transition-colors" href="/#about">
            عن الشركة
          </Link>
          <Link className="text-stone-600 hover:text-primary transition-colors" href="/#contact">
            اتصل بنا
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-stone-600 font-bold cursor-pointer hover:text-primary transition-colors">
            EN
          </span>
          <Link href="/contact">
            <button className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-headline font-bold text-sm shadow-lg hover:bg-primary-container transition-all active:scale-95 cursor-pointer">
              طلب عرض سعر
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
