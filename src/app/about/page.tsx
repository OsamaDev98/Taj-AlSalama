"use client";

import Image from "next/image";
import { Target, Eye, ShieldCheck, Users, Briefcase, Award, PenTool } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { t, locale } = useLanguage();
  const isRtl = locale === 'ar';

  return (
    <>
      {/* Premium Hero */}
      <section className="pt-40 pb-24 bg-surface-low relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />

        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-6 px-4 py-2 bg-primary/5 rounded-full border border-primary/20">
            {t.aboutPage.badge}
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-on-surface font-headline mb-8 tracking-tight">
            {t.aboutPage.heroTitle1} <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">{t.aboutPage.heroTitle2}</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-3xl mx-auto leading-relaxed font-medium">
            {t.aboutPage.heroDesc}
          </p>
        </div>
      </section>

      {/* Story & Vision */}
      <section className="py-16 md:py-20 lg:py-24 bg-surface relative">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={`relative aspect-[4/5] lg:aspect-square rounded-[3rem] overflow-hidden shadow-2xl ${isRtl ? 'order-2 lg:order-1' : 'order-2'} border-8 border-white group`}>
              <Image
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1000&q=80"
                alt={t.aboutPage.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-on-surface/40 to-transparent" />

              {/* Floating Stat Component */}
              <div className={`absolute ${isRtl ? '-left-8' : '-right-8'} top-12 bg-white/95 backdrop-blur shadow-2xl p-6 rounded-3xl border border-outline-variant/20 hidden md:flex items-center gap-4 hover:scale-105 transition-smooth`}>
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Briefcase className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <div className="text-3xl font-black text-on-surface">15+</div>
                  <div className="text-sm font-bold text-on-surface-variant">{t.aboutPage.yearsExp}</div>
                </div>
              </div>
            </div>

            <div className={`${isRtl ? 'order-1 lg:order-2' : 'order-1'}`}>
              <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-8 font-headline leading-tight">
                {t.aboutPage.storyTitle1}<br />{t.aboutPage.storyTitle2}
              </h2>
              <p className="text-lg text-on-surface-variant leading-relaxed mb-12 font-medium">
                {t.aboutPage.storyDesc}
              </p>

              <div className="grid sm:grid-cols-2 gap-8">
                <div className="bg-surface-low p-8 rounded-3xl border border-outline-variant/20 hover:border-primary/30 transition-smooth group">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-on-surface mb-4 font-headline">{t.aboutPage.missionTitle}</h3>
                  <p className="text-on-surface-variant font-medium leading-relaxed">{t.aboutPage.missionDesc}</p>
                </div>

                <div className="bg-surface-low p-8 rounded-3xl border border-outline-variant/20 hover:border-secondary/30 transition-smooth group">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Eye className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-on-surface mb-4 font-headline">{t.aboutPage.visionTitle}</h3>
                  <p className="text-on-surface-variant font-medium leading-relaxed">{t.aboutPage.visionDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 lg:py-24 bg-surface-container">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-4">
              <span className="w-8 h-[2px] bg-primary" /> {t.aboutPage.valuesBadge}
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface font-headline">
              {t.aboutPage.valuesTitle}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: t.aboutPage.value1Title, icon: ShieldCheck, desc: t.aboutPage.value1Desc },
              { title: t.aboutPage.value2Title, icon: PenTool, desc: t.aboutPage.value2Desc },
              { title: t.aboutPage.value3Title, icon: Users, desc: t.aboutPage.value3Desc }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-primary/10 border border-outline-variant/20 text-center group transition-all duration-500">
                  <div className="w-20 h-20 bg-surface-container rounded-3xl mx-auto mb-8 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/5 transition-all duration-500">
                    <Icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-on-surface mb-4 font-headline">{item.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed font-medium">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certifications Premium Banner */}
      <section className="py-16 md:py-20 lg:py-24 bg-inverse-surface relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-${isRtl ? 'tl' : 'tr'} from-primary-container/20 to-transparent opacity-50`} />
        <div className={`max-w-6xl mx-auto px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-evenly gap-12 text-center ${isRtl ? 'md:text-right' : 'md:text-left'}`}>
          <div className="flex-1">
            <h2 className={`text-3xl md:text-5xl font-extrabold text-white mb-4 font-headline flex items-center justify-center ${isRtl ? 'md:justify-start' : 'md:justify-start'} gap-4`}>
              <Award className="w-10 h-10 text-primary-fixed" /> {t.aboutPage.certTitle}
            </h2>
            <p className="text-inverse-on-surface/80 text-xl font-medium">{t.aboutPage.certDesc}</p>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-smooth text-center">
              <h4 className="text-2xl font-extrabold text-white mb-2 font-sans font-black">{t.aboutPage.cert1Title}</h4>
              <span className="text-sm font-bold text-surface-container-highest">{t.aboutPage.cert1Desc}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-smooth text-center">
              <h4 className="text-2xl font-extrabold text-white mb-2 font-sans font-black">{t.aboutPage.cert2Title}</h4>
              <span className="text-sm font-bold text-surface-container-highest">{t.aboutPage.cert2Desc}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
