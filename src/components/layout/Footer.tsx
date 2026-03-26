import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-stone-950 pt-20 pb-10 text-stone-400">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-black text-white mb-6">TAJ AL SALAMA</div>
            <p className="text-sm leading-relaxed mb-8">
              تاج السلامة هي خياركم الأمثل لأنظمة السلامة ومكافحة الحريق في
              المملكة، نجمع بين الخبرة الهندسية والسرعة في التنفيذ لضمان
              حمايتكم.
            </p>
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span className="text-xs font-bold text-white uppercase tracking-tighter">
                Civil Defense Licensed
              </span>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 font-headline">روابط سريعة</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link className="hover:text-primary transition-colors" href="/#about">
                  عن الشركة
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors" href="/#services">
                  خدمات الإطفاء
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors" href="/#services">
                  خدمات الإنذار
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors" href="/#projects">
                  المشاريع المنفذة
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 font-headline">الخدمات</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link className="hover:text-primary transition-colors" href="/#services">
                  عقود صيانة سنوية
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors" href="/#services">
                  تصميم أنظمة FM200
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors" href="/#services">
                  تمديد شبكات الحريق
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors" href="/#services">
                  استخراج شهادة سلامة
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 font-headline">ساعات العمل</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex justify-between">
                <span>الأحد - الخميس</span><span>8:00 - 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>السبت</span><span>9:00 - 15:00</span>
              </li>
              <li className="flex justify-between text-primary font-bold">
                <span>الجمعة</span><span>مغلق</span>
              </li>
              <li className="mt-6 pt-6 border-t border-white/10">
                <p className="text-xs italic">
                  خدمة الطوارئ متوفرة 24/7 للعملاء المشتركين
                </p>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p>© 2024 تاج السلامة لأنظمة الحريق. جميع الحقوق محفوظة.</p>
          <div className="flex gap-8">
            <Link className="hover:text-white transition-colors" href="#">
              سياسة الخصوصية
            </Link>
            <Link className="hover:text-white transition-colors" href="#">
              الشروط والأحكام
            </Link>
            <Link className="hover:text-white transition-colors" href="#">
              خريطة الموقع
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

