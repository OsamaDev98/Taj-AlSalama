import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Target, Eye, ShieldCheck, Users, Briefcase, Award, PenTool } from "lucide-react";

export const metadata: Metadata = {
  title: "عن الشركة | تاج السلامة",
  description: "قصة تأسيس تاج السلامة، رؤيتنا، ورسالتنا في حماية الأرواح والممتلكات",
};

export default function AboutPage() {
  return (
    <>
      {/* Premium Hero */}
      <section className="pt-40 pb-24 bg-surface-low relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888082470-fa402ceecbda?w=1600&q=80')] bg-cover bg-center opacity-5" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />
        
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-6 px-4 py-2 bg-primary/5 rounded-full border border-primary/20">
            معلومات عن الشركة
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-on-surface font-[var(--font-almarai)] mb-8 tracking-tight">
            قصة التأسيس <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">والحماية</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-3xl mx-auto leading-relaxed font-medium">
            تأسست تاج السلامة كاستجابة هندسية عاجلة لتوفير درع واقٍ يحمي الموارد البشرية والمادية بفعالية وخبرة طويلة.
          </p>
        </div>
      </section>

      {/* Story & Vision */}
      <section className="py-24 bg-surface relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/5] lg:aspect-square rounded-[3rem] overflow-hidden shadow-2xl order-2 lg:order-1 border-8 border-white">
              <Image
                src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80"
                alt="مهندسون يعملون في موقع استراتيجي"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-on-surface/40 to-transparent" />
              
              {/* Floating Stat Component */}
              <div className="absolute -left-8 top-12 bg-white/95 backdrop-blur shadow-2xl p-6 rounded-3xl border border-outline-variant/20 hidden md:flex items-center gap-4 hover:scale-105 transition-smooth">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Briefcase className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <div className="text-3xl font-black text-on-surface">15+</div>
                  <div className="text-sm font-bold text-on-surface-variant">عاماً من الخبرة</div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-8 font-[var(--font-almarai)] leading-tight">
                لسنا مجرد مقاولين،<br/>نحن شركاء في الأمان.
              </h2>
              <p className="text-lg text-on-surface-variant leading-relaxed mb-12 font-medium">
                في تاج السلامة، نحن نفهم أن أنظمة الحريق ليست كأي أنظمة أخرى في المبنى. إنها خط الدفاع الأول والأخير. لذلك نكرس كل طاقاتنا الهندسية لضمان عمل كل استشعار وكل صمام بكفاءة كاملة وقت الحاجة الماسة.
              </p>

              <div className="grid sm:grid-cols-2 gap-8">
                <div className="bg-surface-low p-8 rounded-3xl border border-outline-variant/20 hover:border-primary/30 transition-smooth group">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-on-surface mb-4 font-[var(--font-almarai)]">رسالتنا</h3>
                  <p className="text-on-surface-variant font-medium leading-relaxed">توفير بيئة خالية من أخطار الحريق من خلال تصميم وتركيب حلول متطورة تقنياً.</p>
                </div>

                <div className="bg-surface-low p-8 rounded-3xl border border-outline-variant/20 hover:border-secondary/30 transition-smooth group">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Eye className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-on-surface mb-4 font-[var(--font-almarai)]">رؤيتنا</h3>
                  <p className="text-on-surface-variant font-medium leading-relaxed">الريادة المطلقة كأفضل وأوثق مقدم خدمات هندسة الحريق في السعودية.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-surface-container">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 text-sm font-extrabold tracking-widest text-primary uppercase mb-4">
              <span className="w-8 h-[2px] bg-primary" /> القيم الأساسية
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface font-[var(--font-almarai)]">
              ما الذي نؤمن به؟
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "النزاهة والموثوقية", icon: ShieldCheck, desc: "لا نساوم أبداً على جودة أي قطعة أو معيار، لأننا نتعامل مع أرواح بشرية." },
              { title: "الابتكار الهندسي", icon: PenTool, desc: "تحديث دائم لأساليبنا لاستيعاب أحدث بروتوكولات وتكنولوجيا الصناعة (NFPA)." },
              { title: "كفاءة الفريق", icon: Users, desc: "فريقنا مكون من مهندسين وفنيين مؤهلين عالمياً ومحلياً من هيئة المهندسين." }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-primary/10 border border-outline-variant/20 text-center group transition-all duration-500">
                  <div className="w-20 h-20 bg-surface-container rounded-3xl mx-auto mb-8 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/5 transition-all duration-500">
                    <Icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-on-surface mb-4 font-[var(--font-almarai)]">{item.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed font-medium">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certifications Premium Banner */}
      <section className="py-24 bg-inverse-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-container/20 to-transparent opacity-50" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col md:flex-row items-center justify-evenly gap-12 text-center md:text-right">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 font-[var(--font-almarai)] flex items-center justify-center md:justify-start gap-4">
              <Award className="w-10 h-10 text-primary-fixed" /> ريادة معتمدة
            </h2>
            <p className="text-inverse-on-surface/80 text-xl font-medium">مؤسسة معتمدة رسمياً ومصنفة لتوفير الدفاع المدني</p>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-smooth">
              <h4 className="text-2xl font-extrabold text-white mb-2 font-sans font-black">ISO 9001</h4>
              <span className="text-sm font-bold text-primary-fixed">نظام إدارة الجودة</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-smooth">
              <h4 className="text-2xl font-extrabold text-white mb-2 font-sans font-black">NFPA</h4>
              <span className="text-sm font-bold text-primary-fixed">عضوية رسمية</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
