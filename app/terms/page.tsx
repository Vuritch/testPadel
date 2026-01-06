"use client"

import Link from "next/link"
import { useLanguage } from "@/components/providers/language-provider"

export default function TermsPage() {
  const { language } = useLanguage()

  return (
    <main className="min-h-screen bg-background pt-20">
      <article className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold text-foreground mb-8">
          {language === "ar" ? "شروط الخدمة" : "Terms of Service"}
        </h1>

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "القبول بالشروط" : "Acceptance of Terms"}
            </h2>
            <p>
              {language === "ar"
                ? "بمجرد استخدام منصة ملعبي، فإنك توافق على شروط الخدمة هذه. إذا لم تقبل هذه الشروط، يرجى عدم استخدام الخدمة."
                : "By using the Mal3aby platform, you agree to these terms of service. If you do not accept these terms, please do not use the service."}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "استخدام الحساب" : "Account Usage"}
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                {language === "ar"
                  ? "أنت مسؤول عن حماية كلمة مرورك"
                  : "You are responsible for protecting your password"}
              </li>
              <li>
                {language === "ar"
                  ? "لا يمكنك المشاركة في أنشطة غير قانونية"
                  : "You cannot engage in illegal activities"}
              </li>
              <li>{language === "ar" ? "يجب عليك توفير معلومات دقيقة" : "You must provide accurate information"}</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "الحجوزات والدفعات" : "Bookings and Payments"}
            </h2>
            <p>
              {language === "ar"
                ? "جميع الحجوزات نهائية بعد التأكيد. لمزيد من معلومات الاسترجاع، يرجى الاطلاع على سياسة الاسترجاع."
                : "All bookings are final after confirmation. For refund information, please see our refund policy."}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "تحديد المسؤولية" : "Limitation of Liability"}
            </h2>
            <p>
              {language === "ar"
                ? "ملعبي غير مسؤولة عن أي أضرار مباشرة أو غير مباشرة ناشئة عن استخدام خدماتنا."
                : "Mal3aby is not liable for any direct or indirect damages arising from the use of our services."}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "التعديلات على الشروط" : "Changes to Terms"}
            </h2>
            <p>
              {language === "ar"
                ? "نحتفظ بالحق في تعديل هذه الشروط في أي وقت. يتم إخطار المستخدمين بأي تغييرات مهمة."
                : "We reserve the right to modify these terms at any time. Users will be notified of any material changes."}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "التواصل معنا" : "Contact Us"}
            </h2>
            <p>
              {language === "ar"
                ? "للأسئلة حول شروط الخدمة، يرجى"
                : "For questions about these terms of service, please"}{" "}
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
