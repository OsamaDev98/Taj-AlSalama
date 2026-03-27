import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Almarai, Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LanguageProvider } from "@/context/LanguageContext";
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
    "Jeddah",
    "fire alarm systems",
    "NFPA",
  ],
  openGraph: {
    title: "تاج السلامة | Taj Al Salama",
    description:
      "شركاؤكم في الأمان والسلامة - حلول هندسية متكاملة في أنظمة مكافحة الحريق",
    type: "website",
    locale: "ar_SA",
    alternateLocale: "en_US",
    siteName: "تاج السلامة | Taj AlSalama",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Taj AlSalama Logo" }],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "https://tajalsalama.com",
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
      suppressHydrationWarning
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b2239" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-on-surface">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
