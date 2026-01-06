"use client"

import Link from "next/link"
import { Home, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/providers/language-provider"

export default function NotFound() {
  const { language } = useLanguage()

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 px-4">
        <div className="space-y-2">
          <h1 className="text-9xl font-bold text-emerald-600">404</h1>
          <h2 className="text-2xl font-semibold">{language === "ar" ? "الصفحة غير موجودة" : "Page Not Found"}</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            {language === "ar"
              ? "عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها."
              : "Sorry, the page you're looking for doesn't exist or has been moved."}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
            <Link href="/">
              <Home className="h-4 w-4 ltr:mr-2 rtl:ml-2" />
              {language === "ar" ? "الرئيسية" : "Home"}
            </Link>
          </Button>
          <Button variant="outline" onClick={() => window.history.back()}>
            <ArrowLeft className="h-4 w-4 ltr:mr-2 rtl:ml-2 rtl:rotate-180" />
            {language === "ar" ? "رجوع" : "Go Back"}
          </Button>
        </div>
      </div>
    </div>
  )
}
