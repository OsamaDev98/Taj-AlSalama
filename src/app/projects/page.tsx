import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "المشاريع",
  description: "سجل إنجازات تاج السلامة في أنظمة مكافحة الحريق والسلامة بالمملكة العربية السعودية",
};

const projects = [
  {
    title: "مركز الرياض للأعمال",
    category: "تجاري",
    description: "تصميم وتركيب نظام إطفاء متكامل يشمل أنظمة الرش الآلي وكواشف الدخان المتقدمة لحماية مبنى من 25 طابقاً.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    stats: { area: "45,000 م²", systems: "3 أنظمة", duration: "8 أشهر" },
  },
  {
    title: "مجمع الواحة السكني",
    category: "سكني",
    description: "تأمين مجمع سكني يضم 200 وحدة سكنية بأنظمة إنذار مبكر وإطفاء تلقائي وفق أعلى المعايير.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
    stats: { area: "30,000 م²", systems: "2 أنظمة", duration: "6 أشهر" },
  },
  {
    title: "مصنع الحديد والصلب",
    category: "صناعي",
    description: "تصميم نظام إطفاء صناعي متخصص يشمل أنظمة FM200 وCO2 لحماية المعدات والخطوط الإنتاجية.",
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=600&q=80",
    stats: { area: "60,000 م²", systems: "4 أنظمة", duration: "10 أشهر" },
  },
  {
    title: "مستشفى الأمل التخصصي",
    category: "طبي",
    description: "تركيب أنظمة إنذار وإطفاء متطورة تراعي خصوصية المنشآت الصحية وحماية المرضى والأجهزة الطبية.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
    stats: { area: "20,000 م²", systems: "5 أنظمة", duration: "7 أشهر" },
  },
  {
    title: "فندق النخيل الفاخر",
    category: "ضيافة",
    description: "تأمين فندق 5 نجوم بأحدث أنظمة الكشف والإطفاء مع مراعاة الجانب الجمالي والتصميم الداخلي.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
    stats: { area: "35,000 م²", systems: "3 أنظمة", duration: "9 أشهر" },
  },
  {
    title: "مركز البيانات التقني",
    category: "تقني",
    description: "حماية مركز بيانات حساس بأنظمة FM200 وأنظمة إنذار مبكر فائقة الحساسية للكشف عن أدنى تغيرات.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    stats: { area: "5,000 م²", systems: "6 أنظمة", duration: "4 أشهر" },
  },
];

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-surface-low relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-primary blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-semibold text-primary tracking-wider uppercase mb-4 block">أعمالنا</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface font-[var(--font-almarai)] mb-6">
            مشاريعنا إرث من الأمان
          </h1>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            نفخر بسجل حافل من المشاريع الناجحة في مختلف القطاعات، حيث نقدم حلول سلامة متكاملة تتجاوز التوقعات.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-spacing bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface font-[var(--font-almarai)] mb-4">
              سجل الإنجازات
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {projects.map((project) => (
              <div key={project.title} className="group bg-surface-low rounded-2xl overflow-hidden card-hover">
                <div className="relative h-52 bg-surface-container overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-smooth"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/50 to-transparent" />
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/90 text-on-primary text-xs font-semibold">
                    {project.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-on-surface mb-2 font-[var(--font-almarai)]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-outline-variant/15">
                    <div className="text-center">
                      <span className="block text-xs text-on-surface-variant">المساحة</span>
                      <span className="text-sm font-bold text-on-surface font-[var(--font-jakarta)]">{project.stats.area}</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-xs text-on-surface-variant">الأنظمة</span>
                      <span className="text-sm font-bold text-on-surface">{project.stats.systems}</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-xs text-on-surface-variant">المدة</span>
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
      <section className="section-spacing bg-surface-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-inverse-surface rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-1/3 w-80 h-80 rounded-full bg-primary blur-[100px]" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-inverse-on-surface font-[var(--font-almarai)] mb-4">
                هل أنت جاهز لمشروعك القادم؟
              </h2>
              <p className="text-inverse-on-surface/80 max-w-xl mx-auto mb-8">
                تواصل معنا اليوم للحصول على استشارة مجانية وتقييم شامل لاحتياجات السلامة في منشأتك.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="btn-industrial text-on-primary px-8 py-3.5 rounded-lg text-base font-semibold">
                  ابدأ مشروعك
                </Link>
                <a href="tel:+966500000000" className="px-8 py-3.5 rounded-lg text-base font-semibold text-inverse-on-surface border border-white/20 hover:bg-white/10 transition-smooth">
                  📞 اتصل بنا
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
