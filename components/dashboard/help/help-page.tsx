"use client"

import { useState } from "react"
import {
  HelpCircle,
  MessageCircle,
  ChevronRight,
  Search,
  Mail,
  Phone,
  Clock,
  BookOpen,
  Lightbulb,
  Shield,
  CreditCard,
  Calendar,
  User,
  Plus,
  Minus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/providers/language-provider"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { PageHeader } from "@/components/ui/page-header"

interface FAQ {
  id: string
  question: { ar: string; en: string }
  answer: { ar: string; en: string }
  category: string
}

const faqs: FAQ[] = [
  {
    id: "1",
    category: "booking",
    question: { ar: "كيف يمكنني حجز ملعب؟", en: "How do I book a court?" },
    answer: {
      ar: "يمكنك حجز ملعب من خلال تصفح الملاعب المتاحة، اختيار التاريخ والوقت المناسب، ثم إتمام عملية الدفع.",
      en: "You can book a court by browsing available courts, selecting your preferred date and time, then completing the payment.",
    },
  },
  {
    id: "2",
    category: "booking",
    question: { ar: "هل يمكنني إلغاء حجزي؟", en: "Can I cancel my booking?" },
    answer: {
      ar: "نعم، يمكنك إلغاء حجزك مجاناً قبل 24 ساعة من موعد الحجز. بعد ذلك قد يتم خصم رسوم الإلغاء.",
      en: "Yes, you can cancel your booking for free up to 24 hours before the scheduled time. After that, cancellation fees may apply.",
    },
  },
  {
    id: "3",
    category: "payment",
    question: { ar: "ما هي طرق الدفع المتاحة؟", en: "What payment methods are available?" },
    answer: {
      ar: "نقبل البطاقات الائتمانية، المحافظ الإلكترونية (فوري، فودافون كاش)، والدفع النقدي في بعض الملاعب.",
      en: "We accept credit cards, e-wallets (Fawry, Vodafone Cash), and cash payment at some courts.",
    },
  },
  {
    id: "4",
    category: "account",
    question: { ar: "كيف أغير كلمة المرور؟", en: "How do I change my password?" },
    answer: {
      ar: "اذهب إلى الملف الشخصي > الأمان > تغيير كلمة المرور، ثم أدخل كلمة المرور الحالية والجديدة.",
      en: "Go to Profile > Security > Change Password, then enter your current and new password.",
    },
  },
  {
    id: "5",
    category: "booking",
    question: { ar: "ما هو كود تسجيل الدخول؟", en: "What is the check-in code?" },
    answer: {
      ar: "كود تسجيل الدخول هو رمز مكون من 6 أرقام تحصل عليه بعد تأكيد الحجز. قدمه لموظف الملعب عند الوصول.",
      en: "The check-in code is a 6-digit code you receive after booking confirmation. Present it to the court staff upon arrival.",
    },
  },
]

const helpCategories = [
  {
    id: "booking",
    icon: Calendar,
    title: { ar: "الحجوزات", en: "Bookings" },
    articles: 12,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    id: "payment",
    icon: CreditCard,
    title: { ar: "المدفوعات", en: "Payments" },
    articles: 8,
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    id: "account",
    icon: User,
    title: { ar: "الحساب", en: "Account" },
    articles: 10,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    id: "security",
    icon: Shield,
    title: { ar: "الأمان", en: "Security" },
    articles: 6,
    color: "text-warning",
    bg: "bg-warning/10",
  },
]

export function HelpPage() {
  const { language } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null)

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer[language].toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <AnimatedContainer animation="fade-up">
        <PageHeader
          title={language === "ar" ? "مركز المساعدة" : "Help Center"}
          description={language === "ar" ? "كيف يمكننا مساعدتك اليوم؟" : "How can we help you today?"}
        />
      </AnimatedContainer>

      {/* Search */}
      <AnimatedContainer animation="fade-up" delay={100}>
        <Card className="glass-card border-0 overflow-hidden">
          <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent p-8">
            <div className="max-w-xl mx-auto text-center">
              <h2 className="text-2xl font-bold mb-2">{language === "ar" ? "ابحث عن إجابات" : "Search for answers"}</h2>
              <p className="text-muted-foreground mb-6">
                {language === "ar" ? "اكتب سؤالك للعثور على المساعدة" : "Type your question to find help"}
              </p>
              <div className="relative">
                <Search className="absolute start-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder={language === "ar" ? "ابحث هنا..." : "Search here..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-14 ps-12 pe-4 rounded-2xl text-lg bg-background/80 backdrop-blur-sm border-border/50 shadow-lg"
                />
              </div>
            </div>
          </div>
        </Card>
      </AnimatedContainer>

      {/* Quick Actions */}
      <AnimatedContainer animation="fade-up" delay={150}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: MessageCircle,
              title: { ar: "دردشة مباشرة", en: "Live Chat" },
              desc: { ar: "تحدث معنا الآن", en: "Chat with us now" },
              color: "text-primary",
              bg: "bg-primary/10",
            },
            {
              icon: Mail,
              title: { ar: "البريد الإلكتروني", en: "Email Support" },
              desc: { ar: "support@mal3aby.com", en: "support@mal3aby.com" },
              color: "text-blue-500",
              bg: "bg-blue-500/10",
            },
            {
              icon: Phone,
              title: { ar: "اتصل بنا", en: "Call Us" },
              desc: { ar: "+20 123 456 7890", en: "+20 123 456 7890" },
              color: "text-success",
              bg: "bg-success/10",
            },
            {
              icon: Clock,
              title: { ar: "ساعات العمل", en: "Working Hours" },
              desc: { ar: "9ص - 10م يومياً", en: "9AM - 10PM Daily" },
              color: "text-warning",
              bg: "bg-warning/10",
            },
          ].map((item, index) => (
            <Card
              key={index}
              className="glass-card border-0 cursor-pointer group hover:shadow-xl transition-all duration-300"
            >
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bg} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <item.icon className={`h-6 w-6 ${item.color}`} />
                  </div>
                  <div>
                    <p className="font-semibold">{language === "ar" ? item.title.ar : item.title.en}</p>
                    <p className="text-sm text-muted-foreground">{language === "ar" ? item.desc.ar : item.desc.en}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </AnimatedContainer>

      {/* Help Categories */}
      <AnimatedContainer animation="fade-up" delay={200}>
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              {language === "ar" ? "تصفح حسب الفئة" : "Browse by Category"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {helpCategories.map((category) => (
                <button
                  key={category.id}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-start"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${category.bg} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <category.icon className={`h-6 w-6 ${category.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{language === "ar" ? category.title.ar : category.title.en}</p>
                    <p className="text-sm text-muted-foreground">
                      {category.articles} {language === "ar" ? "مقالة" : "articles"}
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* FAQs */}
      <AnimatedContainer animation="fade-up" delay={250}>
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              {language === "ar" ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredFaqs.map((faq) => (
              <div
                key={faq.id}
                className="rounded-xl border border-border/50 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                  className="flex w-full items-center justify-between p-4 text-start hover:bg-muted/30 transition-colors"
                >
                  <span className="font-medium pe-4">{language === "ar" ? faq.question.ar : faq.question.en}</span>
                  <div className="shrink-0">
                    {expandedFaq === faq.id ? (
                      <Minus className="h-5 w-5 text-primary" />
                    ) : (
                      <Plus className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                </button>
                {expandedFaq === faq.id && (
                  <div className="px-4 pb-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {language === "ar" ? faq.answer.ar : faq.answer.en}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Contact CTA */}
      <AnimatedContainer animation="fade-up" delay={300}>
        <Card className="glass-card border-0 overflow-hidden">
          <CardContent className="p-0">
            <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent p-8 text-center">
              <HelpCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">
                {language === "ar" ? "لم تجد ما تبحث عنه؟" : "Didn't find what you're looking for?"}
              </h3>
              <p className="text-muted-foreground mb-6">
                {language === "ar" ? "فريق الدعم لدينا جاهز لمساعدتك" : "Our support team is ready to help you"}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button className="rounded-xl gap-2">
                  <MessageCircle className="h-4 w-4" />
                  {language === "ar" ? "بدء محادثة" : "Start a Chat"}
                </Button>
                <Button variant="outline" className="rounded-xl gap-2 bg-transparent">
                  <Mail className="h-4 w-4" />
                  {language === "ar" ? "إرسال بريد" : "Send Email"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>
    </div>
  )
}
