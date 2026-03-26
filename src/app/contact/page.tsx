"use client";

import { useState } from "react";
import type { Metadata } from "next";

const contactInfo = [
  { icon: "📞", label: "اتصل بنا", value: "+966 50 000 0000", href: "tel:+966500000000" },
  { icon: "✉️", label: "البريد الإلكتروني", value: "info@tajalsalama.com", href: "mailto:info@tajalsalama.com" },
  { icon: "📍", label: "الموقع", value: "الرياض، المملكة العربية السعودية", href: null },
];

const certifications = [
  "ترخيص الدفاع المدني",
  "عضوية NFPA",
  "كود البناء السعودي",
  "ISO 9001:2015",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-surface-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold text-primary tracking-wider uppercase mb-4 block">تواصل معنا</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface font-[var(--font-almarai)] mb-6">
            تواصل معنا
          </h1>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            نحن هنا لمساعدتك. تواصل معنا للحصول على استشارة مجانية أو لطلب عرض سعر مخصص لمشروعك.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-8 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6 -mt-12">
            {contactInfo.map((info) => (
              <div key={info.label} className="bg-surface-container-lowest p-6 rounded-2xl ambient-shadow text-center card-hover">
                <span className="text-3xl mb-3 block">{info.icon}</span>
                <h3 className="font-bold text-on-surface mb-1 font-[var(--font-almarai)]">{info.label}</h3>
                {info.href ? (
                  <a href={info.href} className="text-sm text-primary hover:underline" dir={info.href.startsWith("tel") ? "ltr" : undefined}>
                    {info.value}
                  </a>
                ) : (
                  <p className="text-sm text-on-surface-variant">{info.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Details */}
      <section className="section-spacing bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-extrabold text-on-surface font-[var(--font-almarai)] mb-6">
                أرسل لنا رسالة
              </h2>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-green-50 text-center animate-fade-in">
                  <span className="text-5xl mb-4 block">✅</span>
                  <h3 className="text-xl font-bold text-green-800 mb-2">تم إرسال رسالتك بنجاح!</h3>
                  <p className="text-green-700">سنتواصل معك في أقرب وقت ممكن.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-on-surface mb-2">الاسم الكامل *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-surface-highest text-on-surface placeholder:text-on-surface-variant/50 transition-smooth"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-on-surface mb-2">البريد الإلكتروني *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-surface-highest text-on-surface placeholder:text-on-surface-variant/50 transition-smooth"
                        placeholder="example@email.com"
                        dir="ltr"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-on-surface mb-2">رقم الهاتف *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-surface-highest text-on-surface placeholder:text-on-surface-variant/50 transition-smooth"
                        placeholder="+966 5X XXX XXXX"
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-on-surface mb-2">اسم الشركة</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-surface-highest text-on-surface placeholder:text-on-surface-variant/50 transition-smooth"
                        placeholder="اسم الشركة أو المنشأة"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">الخدمة المطلوبة</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-surface-highest text-on-surface transition-smooth cursor-pointer"
                    >
                      <option value="">اختر الخدمة</option>
                      <option value="alarm">أنظمة إنذار الحريق</option>
                      <option value="firefighting">أنظمة مكافحة الحريق</option>
                      <option value="maintenance">عقود الصيانة الدورية</option>
                      <option value="consulting">الاستشارات الفنية والتصميم</option>
                      <option value="certificate">استخراج شهادة سلامة</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">رسالتك *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-surface-highest text-on-surface placeholder:text-on-surface-variant/50 transition-smooth resize-none"
                      placeholder="اكتب تفاصيل مشروعك أو استفسارك..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-industrial text-on-primary px-10 py-3.5 rounded-lg text-base font-semibold cursor-pointer w-full sm:w-auto"
                  >
                    إرسال الرسالة
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-8">
              {/* Working Hours */}
              <div className="bg-surface-low p-6 rounded-2xl">
                <h3 className="font-bold text-on-surface mb-4 font-[var(--font-almarai)] flex items-center gap-2">
                  <span>🕐</span> ساعات العمل
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between text-on-surface-variant">
                    <span>الأحد - الخميس</span>
                    <span className="font-semibold text-on-surface" dir="ltr">8:00 - 18:00</span>
                  </li>
                  <li className="flex justify-between text-on-surface-variant">
                    <span>السبت</span>
                    <span className="font-semibold text-on-surface" dir="ltr">9:00 - 15:00</span>
                  </li>
                  <li className="flex justify-between text-on-surface-variant">
                    <span>الجمعة</span>
                    <span className="text-primary font-semibold">مغلق</span>
                  </li>
                </ul>
                <div className="mt-4 p-3 rounded-lg bg-primary/5">
                  <p className="text-xs text-primary font-semibold">
                    🚨 خدمة الطوارئ متوفرة 24/7 للعملاء المشتركين
                  </p>
                </div>
              </div>

              {/* Certifications */}
              <div className="bg-surface-low p-6 rounded-2xl">
                <h3 className="font-bold text-on-surface mb-4 font-[var(--font-almarai)] flex items-center gap-2">
                  <span>🏅</span> تراخيصنا واعتماداتنا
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
              <div className="bg-surface-container rounded-2xl overflow-hidden h-48 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-4xl mb-2 block">📍</span>
                  <p className="text-sm text-on-surface-variant">الرياض، المملكة العربية السعودية</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
