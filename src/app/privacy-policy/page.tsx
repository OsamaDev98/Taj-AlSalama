"use client";

import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  const { t, locale } = useLanguage();
  const isRtl = locale === 'ar';

  return (
    <>
      {/* Premium Hero */}
      <section className="pt-40 pb-24 bg-surface-low relative overflow-hidden">
        {/* Added background image as requested */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-6 px-4 py-2 bg-primary/5 rounded-full border border-primary/20">
            {t.privacyPage.badge}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface font-headline mb-8 tracking-tight">
            {t.privacyPage.heroTitle}
          </h1>
          <p className="text-xl text-on-surface-variant max-w-3xl mx-auto leading-relaxed font-medium">
            {t.privacyPage.heroDesc}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-20 lg:py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="prose prose-lg md:prose-xl prose-stone max-w-none text-on-surface">
            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-primary">{t.privacyPage.section1Title}</h2>
            <p className="mb-8 text-on-surface-variant leading-relaxed">
              {t.privacyPage.section1Desc}
            </p>

            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-primary">{t.privacyPage.section2Title}</h2>
            <p className="mb-8 text-on-surface-variant leading-relaxed">
              {t.privacyPage.section2Desc}
            </p>

            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-primary">{t.privacyPage.section3Title}</h2>
            <p className="mb-8 text-on-surface-variant leading-relaxed">
              {t.privacyPage.section3Desc}
            </p>

            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-primary">{t.privacyPage.section4Title}</h2>
            <p className="mb-8 text-on-surface-variant leading-relaxed">
              {t.privacyPage.section4Desc}
            </p>

            <hr className="my-12 border-outline-variant/30" />

            <div className="bg-surface-container-low p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 font-headline">{t.privacyPage.contactTitle}</h3>
              <p className="text-on-surface-variant mb-6">
                {t.privacyPage.contactDesc}
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-lg font-bold hover:bg-primary-container transition-colors cursor-pointer w-fit">
                {t.privacyPage.contactBtn}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
