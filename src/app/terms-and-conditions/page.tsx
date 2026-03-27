"use client";

import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

export default function TermsAndConditionsPage() {
  const { t, locale } = useLanguage();
  const isRtl = locale === 'ar';

  return (
    <>
      {/* Premium Hero */}
      <section className="pt-40 pb-24 bg-surface-low relative overflow-hidden">
        {/* Added background image as requested */}
        <div className="absolute inset-0 bg-[url('https://plus.unsplash.com/premium_photo-1664297541020-d80c7c8b0c1a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-6 px-4 py-2 bg-primary/5 rounded-full border border-primary/20">
            {t.termsPage.badge}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface font-headline mb-8 tracking-tight">
            {t.termsPage.heroTitle}
          </h1>
          <p className="text-xl text-on-surface-variant max-w-3xl mx-auto leading-relaxed font-medium">
            {t.termsPage.heroDesc}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-20 lg:py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="prose prose-lg md:prose-xl prose-stone max-w-none text-on-surface">
            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-primary">{t.termsPage.section1Title}</h2>
            <p className="mb-8 text-on-surface-variant leading-relaxed">
              {t.termsPage.section1Desc}
            </p>

            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-primary">{t.termsPage.section2Title}</h2>
            <p className="mb-8 text-on-surface-variant leading-relaxed">
              {t.termsPage.section2Desc}
            </p>

            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-primary">{t.termsPage.section3Title}</h2>
            <p className="mb-8 text-on-surface-variant leading-relaxed">
              {t.termsPage.section3Desc}
            </p>

            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-primary">{t.termsPage.section4Title}</h2>
            <p className="mb-8 text-on-surface-variant leading-relaxed">
              {t.termsPage.section4Desc}
            </p>

            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-primary">{t.termsPage.section5Title}</h2>
            <p className="mb-8 text-on-surface-variant leading-relaxed">
              {t.termsPage.section5Desc}
            </p>

            <hr className="my-12 border-outline-variant/30" />

            <div className="bg-surface-container-low p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 font-headline">{t.termsPage.contactTitle}</h3>
              <p className="text-on-surface-variant mb-6">
                {t.termsPage.contactDesc}
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-lg font-bold hover:bg-primary-container transition-colors cursor-pointer w-fit">
                {t.termsPage.contactBtn}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
