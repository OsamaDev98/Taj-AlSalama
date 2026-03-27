"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function ProjectsPage() {
  const { t, locale } = useLanguage();
  const isRtl = locale === 'ar';

  const projects = [
    {
      title: t.projectsPage.p1Title,
      category: t.projectsPage.p1Cat,
      description: t.projectsPage.p1Desc,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
      stats: { area: t.projectsPage.p1Area, systems: t.projectsPage.p1Sys, duration: t.projectsPage.p1Dur },
    },
    {
      title: t.projectsPage.p2Title,
      category: t.projectsPage.p2Cat,
      description: t.projectsPage.p2Desc,
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
      stats: { area: t.projectsPage.p2Area, systems: t.projectsPage.p2Sys, duration: t.projectsPage.p2Dur },
    },
    {
      title: t.projectsPage.p3Title,
      category: t.projectsPage.p3Cat,
      description: t.projectsPage.p3Desc,
      image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=600&q=80",
      stats: { area: t.projectsPage.p3Area, systems: t.projectsPage.p3Sys, duration: t.projectsPage.p3Dur },
    },
    {
      title: t.projectsPage.p4Title,
      category: t.projectsPage.p4Cat,
      description: t.projectsPage.p4Desc,
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
      stats: { area: t.projectsPage.p4Area, systems: t.projectsPage.p4Sys, duration: t.projectsPage.p4Dur },
    },
    {
      title: t.projectsPage.p5Title,
      category: t.projectsPage.p5Cat,
      description: t.projectsPage.p5Desc,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
      stats: { area: t.projectsPage.p5Area, systems: t.projectsPage.p5Sys, duration: t.projectsPage.p5Dur },
    },
    {
      title: t.projectsPage.p6Title,
      category: t.projectsPage.p6Cat,
      description: t.projectsPage.p6Desc,
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
      stats: { area: t.projectsPage.p6Area, systems: t.projectsPage.p6Sys, duration: t.projectsPage.p6Dur },
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 bg-surface-low relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80')] bg-cover bg-center opacity-5" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-primary blur-[120px]" />
        </div>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-6 px-4 py-2 bg-primary/5 rounded-full border border-primary/20">
            {t.projectsPage.badge}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface font-headline mb-6">
            {t.projectsPage.heroTitle}
          </h1>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            {t.projectsPage.heroDesc}
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-20 lg:py-24 bg-surface">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface font-headline mb-4">
              {t.projectsPage.gridTitle}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {projects.map((project) => (
              <div key={project.title} className="group bg-surface-low rounded-2xl overflow-hidden card-hover border border-outline-variant/10">
                <div className="relative h-52 bg-surface-container overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/50 to-transparent" />
                  <span className={`absolute top-4 px-3 py-1 rounded-full bg-primary/90 text-on-primary text-xs font-semibold ${isRtl ? 'right-4' : 'left-4'}`}>
                    {project.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-on-surface mb-2 font-headline">
                    {project.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-outline-variant/15">
                    <div className="text-center">
                      <span className="block text-xs text-on-surface-variant">{t.projectsPage.areaLbl}</span>
                      <span className="text-sm font-bold text-on-surface font-[var(--font-jakarta)]">{project.stats.area}</span>
                    </div>
                    <div className="text-center border-x border-outline-variant/15">
                      <span className="block text-xs text-on-surface-variant">{t.projectsPage.systemsLbl}</span>
                      <span className="text-sm font-bold text-on-surface">{project.stats.systems}</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-xs text-on-surface-variant">{t.projectsPage.durationLbl}</span>
                      <span className="text-sm font-bold text-on-surface">{project.stats.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 lg:py-24 bg-surface-container">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="bg-inverse-surface rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-1/3 w-80 h-80 rounded-full bg-primary blur-[100px]" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-inverse-on-surface font-headline mb-4">
                {t.projectsPage.ctaTitle}
              </h2>
              <p className="text-inverse-on-surface/80 max-w-xl mx-auto mb-8">
                {t.projectsPage.ctaDesc}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="btn-industrial text-on-primary px-8 py-3.5 rounded-lg text-base font-semibold">
                  {t.projectsPage.ctaBtn}
                </Link>
                <a href="tel:+966500000000" className="px-8 py-3.5 rounded-lg text-base font-semibold text-inverse-on-surface border border-white/20 hover:bg-white/10 transition-smooth cursor-pointer">
                  {t.projectsPage.ctaCall}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
