"use client";

import { useState, FormEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/context/LanguageContext";

export function ContactForm() {
  const { t, locale } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    const formData = new FormData(e.currentTarget);
    const payload = {
      fullName: formData.get("fullName") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      address: formData.get("address") as string,
      service: formData.get("service") as string,
      details: formData.get("details") as string,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-on-surface mb-2">{t.contact.fullName}</label>
          <Input
            name="fullName"
            className="w-full h-auto bg-surface-container-highest border-none rounded-xl p-4 focus-visible:ring-2 focus-visible:ring-primary/40 focus:ring-2 focus:ring-primary/40 transition-all outline-none"
            placeholder={t.contact.fullNamePlaceholder}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-on-surface mb-2">{t.contact.phone}</label>
          <Input
            name="phone"
            className="w-full h-auto bg-surface-container-highest border-none rounded-xl p-4 focus-visible:ring-2 focus-visible:ring-primary/40 focus:ring-2 focus:ring-primary/40 transition-all outline-none text-right"
            placeholder={t.contact.phonePlaceholder}
            type="tel"
            dir="ltr"
            required
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-on-surface mb-2">{t.contact.email}</label>
          <Input
            name="email"
            className="w-full h-auto bg-surface-container-highest border-none rounded-xl p-4 focus-visible:ring-2 focus-visible:ring-primary/40 focus:ring-2 focus:ring-primary/40 transition-all outline-none"
            placeholder={t.contact.emailPlaceholder}
            type="email"
            dir="ltr"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-on-surface mb-2">{t.contact.address}</label>
          <Input
            name="address"
            className="w-full h-auto bg-surface-container-highest border-none rounded-xl p-4 focus-visible:ring-2 focus-visible:ring-primary/40 focus:ring-2 focus:ring-primary/40 transition-all outline-none"
            placeholder={t.contact.addressPlaceholder}
            type="text"
            required
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-bold text-on-surface mb-2">{t.contact.serviceType}</label>
        <select
          name="service"
          className="w-full bg-surface-container-highest border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/40 transition-all outline-none appearance-none cursor-pointer"
        >
          {t.contact.serviceOptions.map((opt: string) => (
            <option key={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-bold text-on-surface mb-2">{t.contact.details}</label>
        <Textarea
          name="details"
          className="w-full min-h-[150px] bg-surface-container-highest border-none rounded-xl p-4 focus-visible:ring-2 focus-visible:ring-primary/40 focus:ring-2 focus:ring-primary/40 transition-all outline-none"
          placeholder={t.contact.detailsPlaceholder}
          rows={4}
        />
      </div>

      {/* Status Messages */}
      {status === "success" && (
        <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-center font-bold animate-in fade-in">
          ✅ {t.contact.successMessage}
        </div>
      )}
      {status === "error" && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-center font-bold animate-in fade-in">
          ❌ {t.contact.errorMessage}
        </div>
      )}

      <Button
        variant="default"
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-on-primary py-5 h-auto rounded-2xl font-headline font-bold text-xl shadow-xl shadow-primary/20 hover:bg-primary-container transition-all flex items-center justify-center gap-4 [&_svg]:size-6 cursor-pointer disabled:opacity-50"
      >
        {loading ? t.contact.sending : t.contact.submit}
        {!loading && <ArrowLeft className={`w-6 h-6 ${locale === "en" ? "rotate-180" : ""}`} />}
      </Button>
    </form>
  );
}
