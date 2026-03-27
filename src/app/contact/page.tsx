"use client";

import { ContactForm } from "@/components/ContactForm";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactPage() {
  const { t, locale } = useLanguage();
  const isRtl = locale === 'ar';

  const contactInfo = [
    { icon: "📞", label: t.contactPage.heroBadge, value: "+966 50 000 0000", href: "tel:+966500000000" },
    { icon: "✉️", label: "البريد الإلكتروني", value: "info@tajalsalama.com", href: "mailto:info@tajalsalama.com" },
    { icon: "📍", label: t.contactPage.locationTitle, value: t.contactPage.locationDesc, href: "https://maps.google.com/?q=طريق+مكة+القديم،+مدائن+الفهد،+جدة+22337" },
  ];

  const certifications = [
    t.contactPage.cert1,
    t.contactPage.cert2,
    t.contactPage.cert3,
    t.contactPage.cert4,
  ];

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 bg-surface-low relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516387938699-a93567ec168e?w=1600&q=80')] bg-cover bg-center opacity-5" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-6 px-4 py-2 bg-primary/5 rounded-full border border-primary/20">
            {t.contactPage.heroBadge}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface font-headline mb-6">
            {t.contactPage.heroTitle}
          </h1>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            {t.contactPage.heroDesc}
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-surface">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6 md:gap-8 mt-20">
            {contactInfo.map((info) => (
              <div key={info.label} className="bg-surface-container-low p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10 text-center group flex flex-col items-center justify-center cursor-pointer">
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-500">
                  <span className="text-2xl">{info.icon}</span>
                </div>
                <h3 className="font-bold text-lg text-on-surface mb-3 font-headline">{info.label}</h3>
                {info.href ? (
                  <a href={info.href} target={info.href.startsWith("https") ? "_blank" : undefined} rel={info.href.startsWith("https") ? "noopener noreferrer" : undefined} className="text-sm font-semibold text-primary hover:underline" dir={info.href.startsWith("tel") ? "ltr" : undefined}>
                    {info.value}
                  </a>
                ) : (
                  <p className="text-sm font-medium text-on-surface-variant max-w-[200px] leading-relaxed">{info.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Details */}
      <section className="py-16 md:py-20 lg:py-24 bg-surface">
        <div className="max-w-6xl mx-auto bg-surface-container-low rounded-[3rem] overflow-hidden shadow-sm border border-outline-variant/10">
          <div className="grid lg:grid-cols-5 gap-12 p-12 lg:p-20">
            {/* Form */}
            <div className={`lg:col-span-3 ${isRtl ? 'order-2 lg:order-1' : 'order-1'}`}>
              <h2 className="text-2xl font-extrabold text-on-surface font-headline mb-6">
                {t.contactPage.formTitle}
              </h2>
              <ContactForm />
            </div>

            {/* Sidebar */}
            <div className={`lg:col-span-2 space-y-8 ${isRtl ? 'order-1 lg:order-2' : 'order-2'}`}>
              {/* Working Hours */}
              <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant/10 shadow-sm relative overflow-hidden group">
                <div className={`absolute top-0 w-24 h-24 bg-primary/5 blur-xl rounded-full group-hover:bg-primary/10 transition-all duration-500 ${isRtl ? 'left-0' : 'right-0'}`} />
                <h3 className="font-bold text-lg text-on-surface mb-6 font-headline flex items-center gap-3 relative z-10">
                  <span className="text-xl">🕐</span> {t.contactPage.workHoursTitle}
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between text-on-surface-variant">
                    <span>{t.contactPage.days1}</span>
                    <span className="font-semibold text-on-surface" dir="ltr">8:00 - 18:00</span>
                  </li>
                  <li className="flex justify-between text-on-surface-variant">
                    <span>{t.contactPage.days2}</span>
                    <span className="font-semibold text-on-surface" dir="ltr">9:00 - 15:00</span>
                  </li>
                  <li className="flex justify-between text-on-surface-variant">
                    <span>{t.contactPage.days3}</span>
                    <span className="text-primary font-semibold">{t.contactPage.closed}</span>
                  </li>
                </ul>
                <div className="mt-4 p-3 rounded-lg bg-primary/5">
                  <p className="text-xs text-primary font-semibold">
                    {t.contactPage.emergency}
                  </p>
                </div>
              </div>

              {/* Certifications */}
              <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant/10 shadow-sm relative overflow-hidden group">
                <div className={`absolute bottom-0 w-24 h-24 bg-primary/5 blur-xl rounded-full group-hover:bg-primary/10 transition-all duration-500 ${isRtl ? 'right-0' : 'left-0'}`} />
                <h3 className="font-bold text-lg text-on-surface mb-6 font-headline flex items-center gap-3 relative z-10">
                  <span className="text-xl">🏅</span> {t.contactPage.certsTitle}
                </h3>
                <ul className="space-y-3">
                  {certifications.map((cert) => (
                    <li key={cert} className="flex items-center gap-3 text-sm text-on-surface-variant">
                      <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Map placeholder */}
              <a 
                href="https://maps.google.com/?q=طريق+مكة+القديم،+مدائن+الفهد،+جدة+22337" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-surface-container p-8 rounded-3xl border border-outline-variant/10 shadow-sm relative overflow-hidden group block cursor-pointer hover:border-primary/50 transition-all duration-300"
              >
                <div className="text-center">
                  <h3 className="font-bold text-lg text-on-surface mb-6 font-headline flex items-center justify-center gap-3 relative z-10 group-hover:text-primary transition-colors">
                    <span className="text-xl">📍</span> {t.contactPage.locationTitle}
                  </h3>
                  <p className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">{t.contactPage.locationDesc}</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
