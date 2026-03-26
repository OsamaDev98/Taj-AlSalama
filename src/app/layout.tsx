import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Almarai, Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const almarai = Almarai({
  variable: "--font-almarai",
  subsets: ["arabic"],
  weight: ["400", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "تاج السلامة | Taj Al Salama - رائدون في أنظمة مكافحة الحريق",
    template: "%s | تاج السلامة",
  },
  description:
    "نقدم حلولاً هندسية متكاملة في أنظمة مكافحة الحريق والإنذار المبكر، لضمان حماية منشآتكم بأحدث التقنيات العالمية والمعايير المعتمدة.",
  keywords: [
    "مكافحة الحريق",
    "أنظمة إنذار",
    "سلامة",
    "حماية",
    "الدفاع المدني",
    "تاج السلامة",
    "fire protection",
    "fire safety",
    "Saudi Arabia",
  ],
  openGraph: {
    title: "تاج السلامة | Taj Al Salama",
    description:
      "شركاؤكم في الأمان والسلامة - حلول هندسية متكاملة في أنظمة مكافحة الحريق",
    type: "website",
    locale: "ar_SA",
    alternateLocale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={cn("antialiased", jakarta.variable, inter.variable, almarai.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
