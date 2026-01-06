"use client"

import Link from "next/link"
import { useLanguage } from "@/components/providers/language-provider"

export default function PrivacyPage() {
  const { language } = useLanguage()

  return (
    <main className="min-h-screen bg-background pt-20">
      <article className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold text-foreground mb-8">
          {language === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
        </h1>

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "مقدمة" : "Introduction"}
            </h2>
            <p>
              {language === "ar"
                ? "في ملعبي، نأخذ خصوصيتك على محمل الجد. توضح هذه السياسة كيفية نجمع وننظم ونستخدم بيانات الشخصية."
                : "At Mal3aby, we take your privacy seriously. This policy outlines how we collect, organize and use your personal data."}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "البيانات التي نجمعها" : "Data We Collect"}
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                {language === "ar"
                  ? "معلومات الحساب (الاسم والبريد الإلكتروني والهاتف)"
                  : "Account information (name, email, phone)"}
              </li>
              <li>{language === "ar" ? "معلومات الحجز والدفع" : "Booking and payment information"}</li>
              <li>{language === "ar" ? "بيانات الاستخدام والتصفح" : "Usage and browsing data"}</li>
              <li>{language === "ar" ? "معلومات الموقع (عند الموافقة)" : "Location information (with consent)"}</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "كيفية استخدام بيانات" : "How We Use Your Data"}
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>{language === "ar" ? "توفير وتحسين خدماتنا" : "Provide and improve our services"}</li>
              <li>{language === "ar" ? "معالجة الدفعات والحجوزات" : "Process payments and bookings"}</li>
              <li>{language === "ar" ? "التواصل معك حول حسابك" : "Communicate about your account"}</li>
              <li>{language === "ar" ? "الامتثال للمتطلبات القانونية" : "Comply with legal requirements"}</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "حقوقك" : "Your Rights"}
            </h2>
            <p>
              {language === "ar"
                ? "لديك الحق في الوصول وتعديل وحذف بياناتك الشخصية في أي وقت. يرجى الاتصال بنا للممارسة هذه الحقوق."
                : "You have the right to access, modify, and delete your personal data at any time. Please contact us to exercise these rights."}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "التواصل معنا" : "Contact Us"}
            </h2>
            <p>
              {language === "ar"
                ? "إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى"
                : "If you have any questions about this privacy policy, please"}{" "}
              <Link href="/contact" className="text-primary hover:underline">
                {language === "ar" ? "تواصل معنا" : "contact us"}
              </Link>
            </p>
          </div>
        </div>
      </article>
    </main>
  )
}
