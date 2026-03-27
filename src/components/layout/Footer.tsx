"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-stone-950 pt-20 pb-10 text-stone-400">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-black text-white">TAJ AL SALAMA</span>
            </div>
            <p className="text-sm leading-relaxed mb-8">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span className="text-xs font-bold text-white uppercase tracking-tighter">
                {t.footer.civilDefense}
              </span>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 font-headline">{t.footer.quickLinks}</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link className="hover:text-primary transition-colors cursor-pointer" href="/about">
                  {t.footer.aboutUs}
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors cursor-pointer" href="/services">
                  {t.footer.fireFightingServices}
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors cursor-pointer" href="/services">
                  {t.footer.fireAlarmServices}
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors cursor-pointer" href="/projects">
                  {t.footer.projects}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 font-headline">{t.footer.services}</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link className="hover:text-primary transition-colors cursor-pointer" href="/services">
                  {t.footer.annualContracts}
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors cursor-pointer" href="/services">
                  {t.footer.fm200Design}
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors cursor-pointer" href="/services">
                  {t.footer.fireNetworks}
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary transition-colors cursor-pointer" href="/services">
                  {t.footer.safetyCertificate}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 font-headline">{t.footer.workingHours}</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex justify-between">
                <span>{t.footer.sunToThu}</span><span>{t.footer.sunToThuHours}</span>
              </li>
              <li className="flex justify-between">
                <span>{t.footer.saturday}</span><span>{t.footer.saturdayHours}</span>
              </li>
              <li className="flex justify-between text-primary font-bold">
                <span>{t.footer.friday}</span><span>{t.footer.closed}</span>
              </li>
              <li className="mt-6 pt-6 border-t border-white/10">
                <p className="text-xs italic">
                  {t.footer.emergencyService}
                </p>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p>{t.footer.allRightsReserved}</p>
          <div className="flex gap-8">
            <Link className="hover:text-white transition-colors cursor-pointer" href="/privacy-policy">
              {t.footer.privacyPolicy}
            </Link>
            <Link className="hover:text-white transition-colors cursor-pointer" href="/terms-and-conditions">
              {t.footer.terms}
            </Link>
            <Link className="hover:text-white transition-colors cursor-pointer" href="https://maps.google.com/?q=Taj+AlSalama" target="_blank" rel="noopener noreferrer">
              {t.footer.siteMap}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

