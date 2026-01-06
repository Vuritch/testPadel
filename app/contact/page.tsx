"use client"

import type React from "react"
import { useState } from "react"
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  MessageSquare,
  Building2,
  Loader2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/providers/language-provider"
import { toast } from "sonner"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { FloatingOrbs, GridBackground } from "@/components/ui/floating-elements"
import { cn } from "@/lib/utils"

export default function ContactPage() {
  const { language, direction } = useLanguage()
  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast.success(language === "ar" ? "تم إرسال رسالتك بنجاح!" : "Your message has been sent successfully!", {
      description: language === "ar" ? "سنرد عليك في أقرب وقت" : "We'll get back to you soon",
    })
    setSubmitted(true)
    setLoading(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const contactInfo = [
    {
      icon: Mail,
      title: language === "ar" ? "البريد الإلكتروني" : "Email",
      details: ["support@mal3aby.com", "info@mal3aby.com"],
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: Phone,
      title: language === "ar" ? "الهاتف" : "Phone",
      details: ["+20 100 123 4567", "+20 111 234 5678"],
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      icon: MapPin,
      title: language === "ar" ? "العنوان" : "Address",
      details: [
        language === "ar" ? "التجمع الخامس، القاهرة" : "5th Settlement, Cairo",
        language === "ar" ? "مصر" : "Egypt",
      ],
      color: "text-rose-500",
      bgColor: "bg-rose-500/10",
    },
    {
      icon: Clock,
      title: language === "ar" ? "ساعات العمل" : "Business Hours",
      details: [
        language === "ar" ? "السبت - الخميس: 9ص - 6م" : "Sat - Thu: 9AM - 6PM",
        language === "ar" ? "الجمعة: مغلق" : "Friday: Closed",
      ],
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
  ]

  const subjects = [
    { value: "general", label: language === "ar" ? "استفسار عام" : "General Inquiry" },
    { value: "support", label: language === "ar" ? "الدعم الفني" : "Technical Support" },
    { value: "partnership", label: language === "ar" ? "شراكة تجارية" : "Business Partnership" },
    { value: "feedback", label: language === "ar" ? "ملاحظات واقتراحات" : "Feedback & Suggestions" },
  ]

  return (
    <main className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <GridBackground />
        <FloatingOrbs />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="container relative mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-block text-primary font-semibold mb-4">
                {language === "ar" ? "تواصل معنا" : "Contact Us"}
              </span>
              <h1 className="text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
                {language === "ar" ? (
                  <>
                    نحن هنا
                    <span className="text-gradient bg-gradient-to-r from-primary via-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      {" "}
                      لمساعدتك
                    </span>
                  </>
                ) : (
                  <>
                    We're Here to
                    <span className="text-gradient bg-gradient-to-r from-primary via-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      {" "}
                      Help
                    </span>
                  </>
                )}
              </h1>
              <p className="mt-6 text-lg text-muted-foreground md:text-xl">
                {language === "ar"
                  ? "لديك سؤال أو استفسار؟ فريقنا جاهز للرد على جميع أسئلتك ومساعدتك في أي وقت."
                  : "Have a question or inquiry? Our team is ready to answer all your questions and help you anytime."}
              </p>
            </div>
          </AnimatedContainer>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="container mx-auto px-4 -mt-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((info, index) => (
            <AnimatedContainer key={index} animation="slide-up" delay={index * 100}>
              <Card className="border-border/50 hover:-translate-y-2 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-2xl transition-transform group-hover:scale-110",
                      info.bgColor,
                    )}
                  >
                    <info.icon className={cn("h-7 w-7", info.color)} />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{info.title}</h3>
                  <div className="mt-2 space-y-1">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimatedContainer>
          ))}
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <AnimatedContainer animation="slide-right">
              <Card className="border-border/50 overflow-hidden">
                <CardContent className="p-8 md:p-10">
                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mx-auto mb-6">
                        <CheckCircle2 className="h-10 w-10 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">
                        {language === "ar" ? "شكراً لتواصلك!" : "Thank you for reaching out!"}
                      </h3>
                      <p className="mt-4 text-muted-foreground">
                        {language === "ar"
                          ? "لقد استلمنا رسالتك وسنرد عليك في أقرب وقت ممكن."
                          : "We've received your message and will get back to you as soon as possible."}
                      </p>
                      <Button className="mt-8 rounded-xl" onClick={() => setSubmitted(false)}>
                        {language === "ar" ? "إرسال رسالة أخرى" : "Send Another Message"}
                      </Button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3 mb-8">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                          <MessageSquare className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold text-foreground">
                            {language === "ar" ? "أرسل لنا رسالة" : "Send us a message"}
                          </h2>
                          <p className="text-sm text-muted-foreground">
                            {language === "ar" ? "سنرد عليك خلال 24 ساعة" : "We'll respond within 24 hours"}
                          </p>
                        </div>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid gap-6 sm:grid-cols-2">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                              {language === "ar" ? "الاسم الكامل" : "Full Name"} *
                            </label>
                            <Input
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder={language === "ar" ? "أدخل اسمك" : "Enter your name"}
                              className="h-12 rounded-xl"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                              {language === "ar" ? "البريد الإلكتروني" : "Email"} *
                            </label>
                            <Input
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="name@example.com"
                              className="h-12 rounded-xl"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                              {language === "ar" ? "رقم الهاتف" : "Phone"}
                            </label>
                            <Input
                              name="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="+20 100 123 4567"
                              className="h-12 rounded-xl"
                              dir="ltr"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                              {language === "ar" ? "الموضوع" : "Subject"} *
                            </label>
                            <select
                              name="subject"
                              value={formData.subject}
                              onChange={handleChange}
                              className="h-12 w-full rounded-xl border border-input bg-background px-4 text-foreground"
                              required
                            >
                              <option value="">{language === "ar" ? "اختر الموضوع" : "Select subject"}</option>
                              {subjects.map((subject) => (
                                <option key={subject.value} value={subject.value}>
                                  {subject.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">
                            {language === "ar" ? "الرسالة" : "Message"} *
                          </label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder={language === "ar" ? "اكتب رسالتك هنا..." : "Write your message here..."}
                            className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground min-h-[150px] resize-none"
                            required
                          />
                        </div>

                        <Button type="submit" className="w-full h-12 rounded-xl font-semibold" disabled={loading}>
                          {loading ? (
                            <>
                              <Loader2 className="me-2 h-5 w-5 animate-spin" />
                              {language === "ar" ? "جاري الإرسال..." : "Sending..."}
                            </>
                          ) : (
                            <>
                              <Send className="me-2 h-5 w-5" />
                              {language === "ar" ? "إرسال الرسالة" : "Send Message"}
                            </>
                          )}
                        </Button>
                      </form>
                    </>
                  )}
                </CardContent>
              </Card>
            </AnimatedContainer>

            {/* Map & Additional Info */}
            <AnimatedContainer animation="slide-left">
              <div className="space-y-8">
                {/* Map */}
                <Card className="border-border/50 overflow-hidden">
                  <div className="aspect-video bg-muted relative">
                    <img
                      src="/placeholder.svg?height=400&width=600"
                      alt="Location Map"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 start-4 text-white">
                      <p className="font-semibold">{language === "ar" ? "مقرنا الرئيسي" : "Our Headquarters"}</p>
                      <p className="text-sm text-white/80">
                        {language === "ar" ? "التجمع الخامس، القاهرة" : "5th Settlement, Cairo"}
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Quick Contact Options */}
                <Card className="border-border/50">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">
                      {language === "ar" ? "تواصل سريع" : "Quick Contact"}
                    </h3>
                    <div className="space-y-4">
                      <a
                        href="https://wa.me/201001234567"
                        className="flex items-center gap-4 p-4 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 group-hover:scale-110 transition-transform">
                          <MessageSquare className="h-6 w-6 text-green-500" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-foreground">WhatsApp</p>
                          <p className="text-sm text-muted-foreground">
                            {language === "ar" ? "راسلنا الآن" : "Message us now"}
                          </p>
                        </div>
                        <ArrowIcon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>

                      <a
                        href="tel:+201001234567"
                        className="flex items-center gap-4 p-4 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 group-hover:scale-110 transition-transform">
                          <Phone className="h-6 w-6 text-blue-500" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{language === "ar" ? "اتصل بنا" : "Call Us"}</p>
                          <p className="text-sm text-muted-foreground">+20 100 123 4567</p>
                        </div>
                        <ArrowIcon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Business Inquiries */}
                <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                        <Building2 className="h-7 w-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">
                          {language === "ar" ? "استفسارات الأعمال" : "Business Inquiries"}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {language === "ar"
                            ? "للشراكات والتعاون التجاري"
                            : "For partnerships and business collaboration"}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-4 rounded-xl bg-transparent" asChild>
                      <a href="mailto:business@mal3aby.com">business@mal3aby.com</a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </AnimatedContainer>
          </div>
        </div>
      </section>
    </main>
  )
}
