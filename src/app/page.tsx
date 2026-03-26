import { ArrowLeft, Phone, ShieldCheck, BadgeCheck, Flame, BellRing, Wrench, HeartHandshake, MapPin, Mail, Settings, Briefcase } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-surface">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-l from-surface via-surface/60 to-transparent z-10"></div>
          <img
            alt="Fire Safety Professional"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIQ0CR5Sdo2gvVgjL6yNbMylSQg2yU4wrMk190HRqV3rWk6N7Ixl37ISPAMTjKpO0eiWkPd8iTx3N26m35PlPBjy4wknErrI48gvSFUe7shU6Ie8Ia2P3iVEL0ndPW-tkzgg2_ck4TgnOOk6UqXe87DNQJ0l_SjrVn1yQCCqQxFwlEWCVsRmZZPTwCpcddkHbDRDf2e_GHHXwDCjRSqg0PBIvVkJGyz4MVT_DKCgJFfmmYL4_UnwBlfQ6M6Du1_TtGWaO7tg2DOh0A"
          />
        </div>
        <div className="container mx-auto px-8 z-20 relative">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-primary-fixed text-on-primary-fixed px-4 py-1.5 rounded-full mb-6 text-sm font-bold tracking-wide">
              <ShieldCheck className="w-5 h-5" />
              مرخصة من الدفاع المدني
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-on-surface leading-[1.1] mb-8">
              شركاؤكم في <span className="text-primary">الأمان</span> والسلامة
            </h1>
            <p className="text-lg md:text-xl text-secondary mb-10 leading-relaxed max-w-lg">
              نقدم حلولاً هندسية متكاملة في أنظمة مكافحة الحريق والإنذار المبكر، لضمان حماية منشآتكم بأحدث التقنيات العالمية والمعايير المعتمدة.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-headline font-bold text-lg shadow-xl shadow-primary/20 hover:bg-primary-container transition-all active:scale-95 flex items-center gap-3">
                طلب عرض سعر
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button className="bg-white/50 backdrop-blur-md border border-outline-variant/30 text-on-surface px-8 py-4 rounded-xl font-headline font-bold text-lg hover:bg-white transition-all">
                خدماتنا
              </button>
            </div>
          </div>
        </div>
        {/* Stats Overlay */}
        <div className="absolute bottom-12 right-8 hidden lg:flex gap-12 bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-sm border border-white/20">
          <div className="text-center">
            <div className="text-3xl font-black text-primary font-headline tracking-tighter">
              +500
            </div>
            <div className="text-xs text-secondary font-bold uppercase tracking-widest mt-1">
              مشروع منجز
            </div>
          </div>
          <div className="w-px bg-outline-variant/30 h-10 self-center"></div>
          <div className="text-center">
            <div className="text-3xl font-black text-primary font-headline tracking-tighter">
              15
            </div>
            <div className="text-xs text-secondary font-bold uppercase tracking-widest mt-1">
              عاماً من الخبرة
            </div>
          </div>
          <div className="w-px bg-outline-variant/30 h-10 self-center"></div>
          <div className="text-center">
            <div className="text-3xl font-black text-primary font-headline tracking-tighter">
              24/7
            </div>
            <div className="text-xs text-secondary font-bold uppercase tracking-widest mt-1">
              دعم فني
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Section */}
      <section className="py-24 bg-surface" id="about">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 relative">
              <div className="aspect-square bg-surface-container-high rounded-3xl overflow-hidden relative group">
                <img
                  alt="Professional Technician"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB4itCLfxX9QzEOT1HZvLK3NsznQ6HkoD57k9g5tPTeUffbbxuErRQ6DJAZf6c_4kaBwYQ8q1_uc34Rd8P7DEsZkDamJW88lrF9SJ17aplGOe0QqzEurBq_XIw0ew25wLtFCS9GQPNAB2fBtqTgWwaN4Lc0Yn2sXofXtcJSWWPaUuo1Fai5AyoWo7PnRt7tAfGpaf_t1IiSoNCzlx1S-Hn3sg44dQjbHRPsOFzNiYXrKKv7hzIN-j_o48nMPXLh6sTYeXXVdxXX3hF"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply transition-opacity group-hover:opacity-0"></div>
              </div>
              <div className="absolute -bottom-8 -left-8 bg-primary p-8 rounded-2xl shadow-2xl text-on-primary max-w-[200px]">
                <BadgeCheck className="w-10 h-10 mb-4" />
                <p className="font-headline font-bold leading-snug">
                  شهادة اعتماد الدفاع المدني السعودي
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <h4 className="text-primary font-bold tracking-[0.2em] mb-4 font-headline uppercase">
                نبذة عنا
              </h4>
              <h2 className="text-4xl md:text-5xl font-headline font-extrabold text-on-surface leading-tight mb-8">
                ريادة هندسية في <br />حلول السلامة المتكاملة
              </h2>
              <p className="text-lg text-secondary mb-8 leading-relaxed">
                شركة تاج السلامة هي مؤسسة وطنية متخصصة في توريد وتركيب وصيانة
                أنظمة الحريق والأمن والسلامة. نحن نفخر بتقديم حلول مبتكرة تتوافق
                مع كود البناء السعودي ومعايير الدفاع المدني لضمان أقصى درجات
                الحماية للمنشآت الحيوية والتجارية والسكنية.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-4 items-start p-4 rounded-xl bg-surface-container-low border border-outline-variant/20">
                  <ShieldCheck className="text-primary w-8 h-8 shrink-0" />
                  <div>
                    <h4 className="font-bold text-on-surface mb-1">حلول معتمدة</h4>
                    <p className="text-sm text-secondary">
                      نلتزم بكافة اشتراطات الدفاع المدني العالمي والمحلي.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start p-4 rounded-xl bg-surface-container-low border border-outline-variant/20">
                  <Wrench className="text-primary w-8 h-8 shrink-0" />
                  <div>
                    <h4 className="font-bold text-on-surface mb-1">فريق محترف</h4>
                    <p className="text-sm text-secondary">
                      نخبة من المهندسين والفنيين ذوي الكفاءة العالية.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-24 bg-surface-container-low" id="services">
        <div className="container mx-auto px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h4 className="text-primary font-bold tracking-[0.2em] mb-4 font-headline uppercase">
              خدماتنا الأساسية
            </h4>
            <h2 className="text-4xl md:text-5xl font-headline font-extrabold text-on-surface">
              نصمم مستقبلاً آمناً
            </h2>
            <p className="text-secondary mt-6 text-lg">
              نقدم مجموعة شاملة من خدمات هندسة الإطفاء والسلامة المصممة خصيصاً
              لتلبية احتياجات مشروعك.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10">
              <div className="h-64 overflow-hidden relative">
                <img
                  alt="Fire Suppression"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAH38YkL0U_RIKtKmxSgLxRJ7FQ2_5EMw5Jy1J4UklTdAqVIUbgsOT4AimmvW4IpZw_anbe6s2os2CNWHxT0PtS-6vHEBfPVjc2v-nftRPkeVPcnMabZEKlKE5AVSra2hWJWo6_e51gjY11eYJP0AkruwiafI5lX-sEGPGTrzh5B_A7K-VtG0O_MR-aTmrXq1e69WJ7vnC1MlOU9aiSHCLu3GTdo3QdHXcWA72IYDr0PCXh7ME7ZX97IA1uVVLjV1WqYNBElQBGYUri"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 right-6">
                  <Flame className="text-white w-10 h-10" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-headline font-bold mb-4 group-hover:text-primary transition-colors">
                  أنظمة مكافحة الحريق
                </h3>
                <p className="text-secondary leading-relaxed mb-6">
                  تصميم وتركيب أنظمة الرش الآلي، غاز CO2، وأنظمة FM200 لحماية غرف
                  السيرفرات والمستودعات.
                </p>
                <a className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all" href="#">
                  اكتشف المزيد
                  <ArrowLeft className="w-4 h-4" />
                </a>
              </div>
            </div>
            {/* Service 2 */}
            <div className="group bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10">
              <div className="h-64 overflow-hidden relative">
                <img
                  alt="Fire Alarm Systems"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLFFUYNy9B1btVHXlKfQVl7m2BDByTpGnVA9FSoV5nBCNz8aanldx1zhBBu4-iABxGS3x0Vc0kHY9aN3XVKaBr6lWtGuYUlM3DlVIq7Hm1ATvI_LmwJ4O29CRXdOIEOtGD_8jH7ENv82PBC0wLbv28TdWm75w1brsysGJ8iBvTa7Czyc0YVoMJqok2R0OT4Ck-NouqDWlAHezWrSxIkdOQ9_mQfEjgroJZf23cNoCAuHperHjX8jJjHbfhjfUnzfBmlLlG8J26vSBZ"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 right-6">
                  <BellRing className="text-white w-10 h-10" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-headline font-bold mb-4 group-hover:text-primary transition-colors">
                  أنظمة الإنذار المبكر
                </h3>
                <p className="text-secondary leading-relaxed mb-6">
                  أنظمة كشف الدخان والحرارة المتطورة التي تعمل بتكامل تام لإطلاق
                  التحذيرات قبل تفاقم المخاطر.
                </p>
                <a className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all" href="#">
                  اكتشف المزيد
                  <ArrowLeft className="w-4 h-4" />
                </a>
              </div>
            </div>
            {/* Service 3 */}
            <div className="group bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10">
              <div className="h-64 overflow-hidden relative">
                <img
                  alt="Maintenance Services"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3KwHgYwJ_1ex8igimmUCoBp0CUKeIN2zSYVDS6UAxo2dfVzTcaYmyr-JHVixkQTpmA02kAxzSIILXxbcPdC9CY4qwTG5igXZTaoce-YWzjSfgYlr-TBzYjQtz5rQ1kYUi20b6j5K04dazrgIDaaU4Sr-WslXb3xSMEI88HB3oOGinAa9LXzGZO5txYqrD4nyyjncFvk0qfkY_tLZAzZiiTYXbHYaEYG6EIJoCyf6qAI6jpDul3zQ3dr1GRsk9a5KEGWlFOm_EAx-T"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 right-6">
                  <Settings className="text-white w-10 h-10" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-headline font-bold mb-4 group-hover:text-primary transition-colors">
                  عقود الصيانة الدورية
                </h3>
                <p className="text-secondary leading-relaxed mb-6">
                  صيانة وقائية شاملة وزيارات تفتيشية منتظمة لضمان جاهزية الأنظمة
                  في حالات الطوارئ القصوى.
                </p>
                <a className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all" href="#">
                  اكتشف المزيد
                  <ArrowLeft className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us / Bento Grid */}
      <section className="py-24 bg-surface overflow-hidden">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-2 bg-inverse-surface text-inverse-on-surface p-12 rounded-3xl relative overflow-hidden flex flex-col justify-end min-h-[400px]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-3xl rounded-full"></div>
              <h2 className="text-4xl font-headline font-extrabold mb-6">
                لماذا يختارنا كبار العملاء؟
              </h2>
              <p className="text-lg opacity-80 mb-8">
                نحن لا نبيع أنظمة فقط، بل نبني علاقات ثقة طويلة الأمد قائمة على
                الدقة والاحترافية والامتثال التام للقوانين.
              </p>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-on-primary" />
                </div>
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <BadgeCheck className="w-6 h-6 text-on-secondary" />
                </div>
              </div>
            </div>
            <div className="bg-surface-container-high p-8 rounded-3xl border border-outline-variant/10 flex flex-col items-center text-center justify-center group hover:bg-primary transition-all duration-500">
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20">
                <Briefcase className="text-primary w-10 h-10 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-white">
                امتثال قانوني
              </h3>
              <p className="text-sm text-secondary group-hover:text-white/80">
                اعتماد كامل من الدفاع المدني والهيئة السعودية للمهندسين.
              </p>
            </div>
            <div className="bg-surface-container-high p-8 rounded-3xl border border-outline-variant/10 flex flex-col items-center text-center justify-center group hover:bg-primary transition-all duration-500">
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20">
                <Settings className="text-primary w-10 h-10 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-white">
                سرعة التنفيذ
              </h3>
              <p className="text-sm text-secondary group-hover:text-white/80">
                نلتزم بالجدول الزمني المحدد لكل مشروع مع أعلى معايير الجودة.
              </p>
            </div>
            <div className="lg:col-span-1 bg-surface-container p-8 rounded-3xl flex flex-col justify-between">
              <HeartHandshake className="text-primary w-12 h-12" />
              <div>
                <h3 className="text-xl font-bold mb-2 mt-8">دعم فني 24/7</h3>
                <p className="text-sm text-secondary">
                  فريق طوارئ متاح على مدار الساعة للتعامل مع أي عطل مفاجئ في
                  الأنظمة.
                </p>
              </div>
            </div>
            <div className="lg:col-span-3 bg-primary-fixed p-12 rounded-3xl flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                <h3 className="text-2xl font-headline font-black text-on-primary-fixed mb-4">
                  شهادات سلامة فورية
                </h3>
                <p className="text-on-primary-fixed/80">
                  نساعدكم في استخراج وتجديد شهادات الدفاع المدني (سلامة) للمنشآت
                  التجارية في وقت قياسي.
                </p>
              </div>
              <button className="bg-primary text-on-primary px-10 py-5 rounded-2xl font-bold text-lg whitespace-nowrap shadow-lg hover:scale-105 transition-transform">
                تواصل معنا الآن
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Social Proof / Logos */}
      <section className="py-16 bg-surface border-y border-outline-variant/10" id="projects">
        <div className="container mx-auto px-8">
          <p className="text-center font-bold text-secondary text-sm tracking-widest uppercase mb-12">
            شركاء النجاح والمشاريع المعتمدة
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-1000">
            <div className="font-headline font-black text-2xl text-stone-400">
              PROJECT A
            </div>
            <div className="font-headline font-black text-2xl text-stone-400">
              PROJECT B
            </div>
            <div className="font-headline font-black text-2xl text-stone-400">
              PROJECT C
            </div>
            <div className="font-headline font-black text-2xl text-stone-400">
              PROJECT D
            </div>
            <div className="font-headline font-black text-2xl text-stone-400">
              PROJECT E
            </div>
          </div>
        </div>
      </section>

      {/* 6. Contact Section */}
      <section className="py-24 bg-surface" id="contact">
        <div className="container mx-auto px-8">
          <div className="bg-surface-container-low rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-sm border border-outline-variant/10">
            {/* Form Area */}
            <div className="flex-1 p-12 lg:p-20">
              <h4 className="text-primary font-bold tracking-[0.2em] mb-4 font-headline uppercase">
                تواصل معنا
              </h4>
              <h2 className="text-4xl font-headline font-extrabold text-on-surface mb-8">
                لنبدأ في تأمين مشروعك
              </h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-on-surface mb-2">الاسم بالكامل</label>
                    <input
                      className="w-full bg-surface-container-highest border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/40 transition-all outline-none"
                      placeholder="أدخل اسمك هنا"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-on-surface mb-2">رقم الجوال</label>
                    <input
                      className="w-full bg-surface-container-highest border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/40 transition-all outline-none text-right"
                      placeholder="05XXXXXXXX"
                      type="tel"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2">نوع الخدمة المطلوب</label>
                  <select className="w-full bg-surface-container-highest border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/40 transition-all outline-none appearance-none">
                    <option>توريد وتركيب أنظمة حريق</option>
                    <option>عقود صيانة سنوية</option>
                    <option>إصدار شهادات سلامة</option>
                    <option>استشارات فنية</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2">تفاصيل المشروع</label>
                  <textarea
                    className="w-full bg-surface-container-highest border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/40 transition-all outline-none"
                    placeholder="كيف يمكننا مساعدتك؟"
                    rows={4}
                  ></textarea>
                </div>
                <button type="button" className="w-full bg-primary text-on-primary py-5 rounded-2xl font-headline font-bold text-xl shadow-xl shadow-primary/20 hover:bg-primary-container transition-all flex items-center justify-center gap-4">
                  إرسال الطلب
                  <ArrowLeft className="w-5 h-5" />
                </button>
              </form>
            </div>
            {/* Contact Info / Visual */}
            <div className="lg:w-1/3 bg-primary p-12 lg:p-20 text-on-primary flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl font-headline font-bold mb-10">
                  معلومات الاتصال
                </h3>
                <div className="space-y-8">
                  <div className="flex gap-6 items-center">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-primary-fixed/60 text-sm">اتصل بنا</p>
                      <p className="text-xl font-bold tracking-widest">+966 50 000 0000</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-center">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-primary-fixed/60 text-sm">البريد الإلكتروني</p>
                      <p className="text-xl font-bold">info@tajalsalama.com</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-center">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-primary-fixed/60 text-sm">المقر الرئيسي</p>
                      <p className="text-xl font-bold">الرياض، المملكة العربية السعودية</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative z-10 mt-12 pt-12 border-t border-white/10 flex gap-6">
                <a className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all" href="#">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
                  </svg>
                </a>
                <a className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all" href="#">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                  </svg>
                </a>
              </div>
              {/* Abstract Background Shape */}
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
