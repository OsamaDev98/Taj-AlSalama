"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, BellRing, Flame, Wrench, PenTool, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ServicesPage() {
  const { t, locale } = useLanguage();
  const isRtl = locale === 'ar';

  const services = [
    {
      id: "alarm",
      icon: BellRing,
      title: t.servicesPage.alarmTitle,
      description: t.servicesPage.alarmDesc,
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
      features: [t.servicesPage.alarmF1, t.servicesPage.alarmF2, t.servicesPage.alarmF3, t.servicesPage.alarmF4],
    },
    {
      id: "firefighting",
      icon: Flame,
      title: t.servicesPage.firefightingTitle,
      description: t.servicesPage.firefightingDesc,
      image: "https://images.unsplash.com/photo-1585585825759-979ec75438cc?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      features: [t.servicesPage.firefightingF1, t.servicesPage.firefightingF2, t.servicesPage.firefightingF3, t.servicesPage.firefightingF4],
    },
    {
      id: "maintenance",
      icon: Wrench,
      title: t.servicesPage.maintenanceTitle,
      description: t.servicesPage.maintenanceDesc,
      image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80",
      features: [t.servicesPage.maintenanceF1, t.servicesPage.maintenanceF2, t.servicesPage.maintenanceF3, t.servicesPage.maintenanceF4],
    },
    {
      id: "consulting",
      icon: PenTool,
      title: t.servicesPage.consultingTitle,
      description: t.servicesPage.consultingDesc,
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
      features: [t.servicesPage.consultingF1, t.servicesPage.consultingF2, t.servicesPage.consultingF3, t.servicesPage.consultingF4],
    },
  ];

  const steps = [
    { num: "01", title: t.servicesPage.step1Title, desc: t.servicesPage.step1Desc },
    { num: "02", title: t.servicesPage.step2Title, desc: t.servicesPage.step2Desc },
    { num: "03", title: t.servicesPage.step3Title, desc: t.servicesPage.step3Desc },
    { num: "04", title: t.servicesPage.step4Title, desc: t.servicesPage.step4Desc },
  ];

  return (
    <>
      {/* Premium Hero */}
      <section className="pt-40 pb-24 bg-surface-low relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80')] bg-cover bg-center opacity-5" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-6 px-4 py-2 bg-primary/5 rounded-full border border-primary/20">
            {t.servicesPage.badge}
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-on-surface font-headline mb-8 leading-tight">
            {t.servicesPage.heroTitle1} <br className="md:hidden" /> {t.servicesPage.heroTitle2}
          </h1>
          <p className="text-xl text-on-surface-variant max-w-3xl mx-auto leading-relaxed font-medium">
            {t.servicesPage.heroDesc}
          </p>
        </div>
      </section>

      {/* Services Premium List */}
      <section className="py-16 md:py-20 lg:py-24 bg-surface">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`flex flex-col lg:flex-row gap-16 items-center ${
                    isRtl 
                      ? (index % 2 !== 0 ? 'lg:flex-row-reverse' : '') 
                      : (index % 2 === 0 ? 'lg:flex-row-reverse' : '')
                  }`}
                >
                  <div className="flex-1 w-full lg:w-1/2">
                    <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/50 bg-surface-container">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-on-surface/30 to-transparent" />
                      <div className={`absolute bottom-6 w-16 h-16 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center shadow-lg border border-white ${isRtl ? 'right-6' : 'left-6'}`}>
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 w-full lg:w-1/2">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-6 font-headline leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-lg text-on-surface-variant leading-relaxed mb-8 font-medium">
                      {service.description}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4 mb-10">
                      {service.features.map((f) => (
                        <div key={f} className="flex items-start gap-3 bg-surface-low p-4 rounded-xl border border-outline-variant/20 hover:border-primary/30 transition-smooth">
                          <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm font-bold text-on-surface">{f}</span>
                        </div>
                      ))}
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-3 text-lg font-bold text-primary hover:text-primary-container transition-all group cursor-pointer"
                    >
                      {t.servicesPage.getQuoteBtn}
                      {isRtl ? (
                        <ArrowLeft className="w-6 h-6 group-hover:-translate-x-2 transition-transform" />
                      ) : (
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                      )}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process / How We Work */}
      <section className="py-16 md:py-20 lg:py-24 bg-surface-container relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-4">
              <span className="w-8 h-[2px] bg-primary" /> {t.servicesPage.processBadge}
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface font-headline mb-6">
              {t.servicesPage.processTitle}
            </h2>
            <p className="text-xl text-on-surface-variant">
              {t.servicesPage.processDesc}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-white p-10 rounded-3xl shadow-sm border border-outline-variant/10 relative group hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`text-8xl font-black text-surface-container-high absolute top-4 group-hover:text-primary/10 transition-colors duration-300 ${isRtl ? 'left-6' : 'right-6'}`}>
                  {step.num}
                </div>
                <div className="relative z-10 pt-16">
                  <h3 className="text-xl font-extrabold text-on-surface mb-4 font-headline">{step.title}</h3>
                  <p className="text-base text-on-surface-variant leading-relaxed font-medium">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium CTA Bottom */}
      <section className="py-16 md:py-20 lg:py-24 bg-surface">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface font-headline mb-8">
            {t.servicesPage.ctaTitle}
          </h2>
          <p className="text-xl text-on-surface-variant mb-10 font-medium">
            {t.servicesPage.ctaDesc}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/contact" className="btn-industrial text-white px-10 py-4 rounded-xl text-lg font-bold shadow-xl shadow-primary/20 cursor-pointer">
              {t.servicesPage.ctaBtn}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
