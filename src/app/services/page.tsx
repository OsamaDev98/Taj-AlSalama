import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BellRing, Flame, Wrench, PenTool, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "الخدمات الهندسية",
  description: "حلول هندسية متكاملة في أنظمة الإنذار والإطفاء والصيانة والاستشارات الفنية لتاج السلامة",
};

const services = [
  {
    id: "alarm",
    icon: BellRing,
    title: "هندسة إنذار الحريق",
    description: "أنظمة كشف ذكية متطورة توفر إنذاراً مبكراً فائق الدقة، متصلة بشبكة تحكم مركزية تضمن سرعة الاستجابة الدقيقة وإخلاء المنشأة قبل تفاقم المخاطر، مع قدرة التكامل التام مع الدفاع المدني.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
    features: ["كواشف الدخان الضوئية والخطية", "كواشف الحرارة والغاز الثابتة", "لوحات تحكم عنونة ذكية (Addressable)", "أنظمة إخلاء صوتي ومرئي عالية الجودة"],
  },
  {
    id: "firefighting",
    icon: Flame,
    title: "مكافحة الحريق التلقائية",
    description: "نصمم ونصنع درعاً مائياً وغازياً لحماية أصولك ومرافقك. حلول متخصصة ومصنعة هندسياً تضمن إخماداً قاطعاً للحرائق فور حدوثها لتناسب طبيعة كل منشأة صناعية أو استراتيجية.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    features: ["شبكات الرش الآلي (Sprinklers)", "أنظمة غاز FM200 لغرف السيرفرات", "أنظمة الكيمياء الجافة للقطاع الصناعي", "توريد وتركيب خزانات ومضخات الحريق"],
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "الصيانة والشهادات المعتمدة",
    description: "رعايتنا لا تنتهي بانتهاء التركيب. نقدم عقود صيانة سنوية صارمة مدعومة بالتقارير الذكية التوثيقية لضمان عمل كافة المعدات بالكفاءة المطلوبة واعتماد شهادات (سلامة).",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80",
    features: ["صيانة وقائية دورية ومعايرة أجهزة", "استخراج وتجديد تراخيص الدفاع المدني", "فريق استجابة طوارئ متاح 24/7", "تقارير فنية دقيقة لمطابقة الكود"],
  },
  {
    id: "consulting",
    icon: PenTool,
    title: "تصميم واستشارات فنية",
    description: "قسم الهندسة لدينا يحلل المخططات ويقدم دراسات دقيقة وحسابات هيدروليكية لتصميم النظام الأمثل والأوفر كلفة، مع تحقيق الامتثال المعتمد محلياً ودولياً.",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
    features: ["دراسات تقييم وتحليل المخاطر", "إعداد واعتماد المخططات التنفيذية", "استخراج التراخيص الإنشائية للسلامة", "المطابقة الدقيقة لمعايير SBC و NFPA"],
  },
];

const steps = [
  { num: "01", title: "دراسة وتخطيط", desc: "نبشخص حالة المشروع ونقيم المخاطر لتصميم المخططات الأولية واعتمادها." },
  { num: "02", title: "الهندسة العكسية", desc: "نحسب الأحجام الكيميائية والهيدروليكية بدقة لتوصيل أفضل نظام آمن وفعّال." },
  { num: "03", title: "التركيب الاحترافي", desc: "فرق مدربة لتنفيذ المشروع في وقت قياسي باحترافية وأجهزة معتمدة (UL/FM)." },
  { num: "04", title: "اعتماد واستلام", desc: "نختبر كل جزء من النظام بكفاءة ثم نصدر ترخيص واشتراطات الدفاع المدني." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Premium Hero */}
      <section className="pt-40 pb-24 bg-surface-low relative overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-6 px-4 py-2 bg-primary/5 rounded-full border border-primary/20">
            الحلول والخدمات
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-on-surface font-[var(--font-almarai)] mb-8 leading-tight">
            بصمة هندسية <br className="md:hidden"/> لسلامة مطلقة
          </h1>
          <p className="text-xl text-on-surface-variant max-w-3xl mx-auto leading-relaxed font-medium">
            تصميم هندسي دقيق، تقنية متطورة، واعتماد فوري. نقدم حزمة حلول متكاملة تضمن تلبية احتياجاتك مع تحقيق المطابقة لكود البناء السعودي.
          </p>
        </div>
      </section>

      {/* Services Premium List */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-4 md:px-8">
          <div className="space-y-32">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`flex flex-col lg:flex-row gap-16 items-center ${
                    index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className="flex-1 w-full lg:w-1/2">
                    <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/50 bg-surface-container">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-on-surface/30 to-transparent" />
                      <div className="absolute bottom-6 right-6 w-16 h-16 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center shadow-lg border border-white">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 w-full lg:w-1/2">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-6 font-[var(--font-almarai)] leading-tight">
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
                      className="inline-flex items-center gap-3 text-lg font-bold text-primary hover:text-primary-container transition-all group"
                    >
                      طلب تسعيرة لهذه الخدمة
                      <ArrowLeft className="w-6 h-6 group-hover:-translate-x-2 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process / How We Work */}
      <section className="py-24 md:py-32 bg-surface-container relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-4">
              <span className="w-8 h-[2px] bg-primary" /> آلية العمل
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface font-[var(--font-almarai)] mb-6">
              كيف ننفذ مشاريعنا؟
            </h2>
            <p className="text-xl text-on-surface-variant">
              نتبع استراتيجية منهجية من أربع خطوات تضمن لك الحصول على أقصى قدر من الجودة والموثوقية بدون مفاجآت.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-white p-10 rounded-3xl shadow-sm border border-outline-variant/10 relative group hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-8xl font-black text-surface-container-high absolute top-4 left-6 group-hover:text-primary/10 transition-colors duration-300">
                  {step.num}
                </div>
                <div className="relative z-10 pt-16">
                  <h3 className="text-xl font-extrabold text-on-surface mb-4 font-[var(--font-almarai)]">{step.title}</h3>
                  <p className="text-base text-on-surface-variant leading-relaxed font-medium">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium CTA Bottom */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface font-[var(--font-almarai)] mb-8">
            دعنا نبدأ بحماية أصولك اليوم!
          </h2>
          <p className="text-xl text-on-surface-variant mb-10 font-medium">
            تحدث إلى مهندسينا الاستشاريين واكتشف كيف يمكننا تأمين منشأتك بفعالية وتقليل التكاليف على المدى الطويل من خلال أنظمتنا.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/contact" className="btn-industrial text-white px-10 py-4 rounded-xl text-lg font-bold shadow-xl shadow-primary/20">
              تواصل معنا لبدء التعاون
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
