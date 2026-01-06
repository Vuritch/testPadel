"use client"

import Link from "next/link"
import { useLanguage } from "@/components/providers/language-provider"

export default function RefundPage() {
  const { language } = useLanguage()

  return (
    <main className="min-h-screen bg-background pt-20">
      <article className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold text-foreground mb-8">
          {language === "ar" ? "سياسة الاسترجاع" : "Refund Policy"}
        </h1>

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "الحد الزمني للاسترجاع" : "Refund Timeline"}
            </h2>
            <p>
              {language === "ar"
                ? "يمكنك طلب استرجاع حتى 48 ساعة قبل موعد الحجز المحجوز."
                : "You can request a refund up to 48 hours before your scheduled booking."}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "عملية الاسترجاع" : "Refund Process"}
            </h2>
            <ol className="list-decimal list-inside space-y-2">
              <li>{language === "ar" ? "انقر على الحجز في تطبيقك" : "Click on your booking in the app"}</li>
              <li>{language === "ar" ? "اختر 'طلب استرجاع'" : "Select 'Request Refund'"}</li>
              <li>{language === "ar" ? "قدم السبب (اختياري)" : "Provide a reason (optional)"}</li>
              <li>
                {language === "ar"
                  ? "سيتم معالجة طلبك في 3-5 أيام عمل"
                  : "Your request will be processed in 3-5 business days"}
              </li>
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "الحالات التي لا يمكن فيها الاسترجاع" : "Non-Refundable Cases"}
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                {language === "ar" ? "الحجوزات التي مضى عليها أكثر من 48 ساعة" : "Bookings made more than 48 hours ago"}
              </li>
              <li>{language === "ar" ? "الحجوزات التي بدأت بالفعل" : "Bookings that have already started"}</li>
              <li>{language === "ar" ? "في حالة عدم عدم الحضور" : "In case of no-show"}</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {language === "ar" ? "رسوم المعالجة" : "Processing Fees"}
            </h2>
            <p>
              {language === "ar"
                ? "قد يتم خصم رسوم معالجة 5% من قيمة الاسترجاع."
                : "A 5% processing fee may be deducted from your refund amount."}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">{language === "ar" ? "الدعم" : "Support"}</h2>
            <p>
              {language === "ar"
                ? "إذا كان لديك أي مشاكل في استرجاع أموالك، يرجى"
                : "If you have any issues with your refund, please"}{" "}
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
