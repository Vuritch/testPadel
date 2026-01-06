"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Mail, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/components/providers/language-provider"
import { useToast } from "@/hooks/use-toast"

export default function ForgotPasswordPage() {
  const { language, direction } = useLanguage()
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      toast({
        title: language === "ar" ? "تم الإرسال" : "Email Sent",
        description:
          language === "ar"
            ? "تحقق من بريدك الإلكتروني للحصول على رابط إعادة تعيين كلمة المرور"
            : "Check your email for password reset link",
      })
    }, 1000)
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4 pt-20">
      <Card className="w-full max-w-md border-border/50">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <Link href="/auth/login" className="text-muted-foreground hover:text-foreground transition-colors">
              {direction === "rtl" ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
            </Link>
          </div>
          <CardTitle className="text-2xl">
            {language === "ar" ? "إعادة تعيين كلمة المرور" : "Forgot Password"}
          </CardTitle>
        </CardHeader>

        <CardContent>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-muted-foreground mb-6">
                {language === "ar"
                  ? "أدخل عنوان بريدك الإلكتروني وسنرسل لك رابط لإعادة تعيين كلمة المرور"
                  : "Enter your email address and we'll send you a link to reset your password"}
              </p>

              <div>
                <label className="text-sm font-medium text-foreground">
                  {language === "ar" ? "البريد الإلكتروني" : "Email"}
                </label>
                <Input
                  type="email"
                  placeholder={language === "ar" ? "example@mail.com" : "example@mail.com"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2"
                  required
                />
              </div>

              <Button type="submit" className="w-full rounded-lg" disabled={loading}>
                <Mail className="mr-2 h-4 w-4" />
                {loading
                  ? language === "ar"
                    ? "جاري الإرسال..."
                    : "Sending..."
                  : language === "ar"
                    ? "إرسال رابط الإعادة"
                    : "Send Reset Link"}
              </Button>

              <div className="text-center">
                <Link href="/auth/login" className="text-sm text-primary hover:underline">
                  {language === "ar" ? "العودة إلى تسجيل الدخول" : "Back to login"}
                </Link>
              </div>
            </form>
          ) : (
            <div className="text-center py-8">
              <div className="flex justify-center mb-4">
                <Mail className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {language === "ar" ? "تم إرسال البريد!" : "Email Sent!"}
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                {language === "ar"
                  ? `تحقق من بريدك على ${email} لإعادة تعيين كلمة المرور`
                  : `Check your email at ${email} to reset your password`}
              </p>
              <Button onClick={() => setSubmitted(false)} variant="outline" className="w-full rounded-lg">
                {language === "ar" ? "محاولة بريد آخر" : "Try another email"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  )
}
