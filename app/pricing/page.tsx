"use client"

import Link from "next/link"
import { Check, X, HelpCircle, ArrowRight, ArrowLeft, Zap, Building2, Users, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/components/providers/language-provider"
import { cn } from "@/lib/utils"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { FloatingOrbs, GridBackground } from "@/components/ui/floating-elements"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function PricingPage() {
  const { language, direction } = useLanguage()
  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight

  const plans = [
    {
      name: language === "ar" ? "مجاني" : "Free",
      price: "0",
      period: language === "ar" ? "/شهر" : "/month",
      description: language === "ar" ? "مثالي للاعبين الفرديين" : "Perfect for individual players",
      icon: Users,
      features: [
        { text: language === "ar" ? "حجوزات غير محدودة" : "Unlimited bookings", included: true },
        { text: language === "ar" ? "تطبيق الجوال" : "Mobile app access", included: true },
        { text: language === "ar" ? "دعم البريد الإلكتروني" : "Email support", included: true },
        { text: language === "ar" ? "إشعارات فورية" : "Instant notifications", included: true },
        { text: language === "ar" ? "تحليلات متقدمة" : "Advanced analytics", included: false },
        { text: language === "ar" ? "أولوية الحجز" : "Booking priority", included: false },
        { text: language === "ar" ? "خصومات حصرية" : "Exclusive discounts", included: false },
      ],
      cta: language === "ar" ? "ابدأ مجاناً" : "Start Free",
      highlighted: false,
    },
    {
      name: language === "ar" ? "احترافي" : "Pro",
      price: "299",
      period: language === "ar" ? "/شهر" : "/month",
      description: language === "ar" ? "الأفضل لمديري الملاعب" : "Best for court managers",
      icon: Zap,
      badge: language === "ar" ? "الأكثر شيوعاً" : "Most Popular",
      features: [
        { text: language === "ar" ? "إدارة 3 ملاعب" : "Manage 3 courts", included: true },
        { text: language === "ar" ? "نظام حجز متقدم" : "Advanced booking system", included: true },
        { text: language === "ar" ? "تحليلات ورؤى" : "Analytics & insights", included: true },
        { text: language === "ar" ? "دعم الأولوية 24/7" : "24/7 Priority support", included: true },
        { text: language === "ar" ? "تقارير مفصلة" : "Detailed reports", included: true },
        { text: language === "ar" ? "إدارة الموظفين" : "Staff management", included: true },
        { text: language === "ar" ? "تكامل الدفع" : "Payment integration", included: true },
      ],
      cta: language === "ar" ? "ابدأ الآن" : "Get Started",
      highlighted: true,
    },
    {
      name: language === "ar" ? "المؤسسات" : "Enterprise",
      price: language === "ar" ? "مخصص" : "Custom",
      period: "",
      description: language === "ar" ? "للأندية والمنشآت الكبرى" : "For clubs & large facilities",
      icon: Building2,
      features: [
        { text: language === "ar" ? "ملاعب غير محدودة" : "Unlimited courts", included: true },
        { text: language === "ar" ? "تحليلات بالذكاء الاصطناعي" : "AI-powered analytics", included: true },
        { text: language === "ar" ? "API مخصص" : "Custom API access", included: true },
        { text: language === "ar" ? "مدير حساب مخصص" : "Dedicated account manager", included: true },
        { text: language === "ar" ? "تكامل مخصص" : "Custom integrations", included: true },
        { text: language === "ar" ? "تدريب فريق العمل" : "Staff training", included: true },
        { text: language === "ar" ? "SLA مضمون" : "Guaranteed SLA", included: true },
      ],
      cta: language === "ar" ? "تواصل معنا" : "Contact Us",
      highlighted: false,
    },
  ]

  const faqs = [
    {
      q: language === "ar" ? "هل يمكنني تغيير خطتي في أي وقت؟" : "Can I change my plan at any time?",
      a:
        language === "ar"
          ? "نعم، يمكنك الترقية أو تخفيض خطتك في أي وقت من لوحة التحكم. التغييرات تسري فوراً والفواتير يتم تعديلها تناسبياً."
          : "Yes, you can upgrade or downgrade your plan at any time from your dashboard. Changes take effect immediately and billing is adjusted pro-rata.",
    },
    {
      q: language === "ar" ? "هل هناك فترة تجريبية مجانية؟" : "Is there a free trial?",
      a:
        language === "ar"
          ? "نعم! الخطة المجانية تعطيك وصولاً كاملاً للميزات الأساسية للأبد. للخطط المدفوعة، نقدم فترة تجريبية 14 يوماً بدون بطاقة ائتمان."
          : "Yes! The free plan gives you full access to basic features forever. For paid plans, we offer a 14-day trial without a credit card.",
    },
    {
      q: language === "ar" ? "كيف يعمل نظام الدفع؟" : "How does the payment system work?",
      a:
        language === "ar"
          ? "نقبل جميع طرق الدفع الرئيسية بما فيها بطاقات الائتمان، المحافظ الإلكترونية، والتحويل البنكي. جميع المعاملات مشفرة ومحمية."
          : "We accept all major payment methods including credit cards, digital wallets, and bank transfers. All transactions are encrypted and secure.",
    },
    {
      q: language === "ar" ? "ماذا يحدث إذا ألغيت اشتراكي؟" : "What happens if I cancel my subscription?",
      a:
        language === "ar"
          ? "يمكنك الإلغاء في أي وقت. ستستمر في الوصول لميزات خطتك حتى نهاية فترة الفوترة الحالية، ثم سينتقل حسابك تلقائياً للخطة المجانية."
          : "You can cancel anytime. You'll continue to have access to your plan features until the end of your current billing period, then your account will automatically switch to the free plan.",
    },
    {
      q: language === "ar" ? "هل تقدمون خصومات للدفع السنوي؟" : "Do you offer annual payment discounts?",
      a:
        language === "ar"
          ? "نعم! عند اختيار الدفع السنوي، تحصل على خصم 20% مقارنة بالدفع الشهري. هذا يعني توفير شهرين مجاناً!"
          : "Yes! When you choose annual payment, you get a 20% discount compared to monthly payment. That's two months free!",
    },
    {
      q: language === "ar" ? "هل يمكنني الحصول على فاتورة ضريبية؟" : "Can I get a tax invoice?",
      a:
        language === "ar"
          ? "بالتأكيد! جميع الاشتراكات المدفوعة تأتي مع فاتورة ضريبية كاملة. يمكنك تحميلها من لوحة التحكم في أي وقت."
          : "All paid subscriptions come with a complete tax invoice. You can download it from your dashboard at any time.",
    },
  ]

  const comparisonFeatures = [
    {
      name: language === "ar" ? "عدد الملاعب" : "Number of courts",
      free: "-",
      pro: "3",
      enterprise: language === "ar" ? "غير محدود" : "Unlimited",
    },
    {
      name: language === "ar" ? "الحجوزات الشهرية" : "Monthly bookings",
      free: language === "ar" ? "غير محدود" : "Unlimited",
      pro: language === "ar" ? "غير محدود" : "Unlimited",
      enterprise: language === "ar" ? "غير محدود" : "Unlimited",
    },
    {
      name: language === "ar" ? "تحليلات" : "Analytics",
      free: language === "ar" ? "أساسي" : "Basic",
      pro: language === "ar" ? "متقدم" : "Advanced",
      enterprise: language === "ar" ? "ذكاء اصطناعي" : "AI-powered",
    },
    {
      name: language === "ar" ? "الدعم" : "Support",
      free: language === "ar" ? "بريد إلكتروني" : "Email",
      pro: "24/7",
      enterprise: language === "ar" ? "مخصص" : "Dedicated",
    },
    {
      name: language === "ar" ? "API" : "API Access",
      free: "-",
      pro: language === "ar" ? "محدود" : "Limited",
      enterprise: language === "ar" ? "كامل" : "Full",
    },
    { name: language === "ar" ? "تكامل الدفع" : "Payment integration", free: "-", pro: "✓", enterprise: "✓" },
    { name: language === "ar" ? "تقارير مخصصة" : "Custom reports", free: "-", pro: "✓", enterprise: "✓" },
    { name: language === "ar" ? "علامة تجارية مخصصة" : "Custom branding", free: "-", pro: "-", enterprise: "✓" },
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
                {language === "ar" ? "الأسعار" : "Pricing"}
              </span>
              <h1 className="text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
                {language === "ar" ? (
                  <>
                    أسعار
                    <span className="text-gradient bg-gradient-to-r from-primary via-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      {" "}
                      شفافة{" "}
                    </span>
                    وبسيطة
                  </>
                ) : (
                  <>
                    <span className="text-gradient bg-gradient-to-r from-primary via-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      Transparent{" "}
                    </span>
                    & Simple Pricing
                  </>
                )}
              </h1>
              <p className="mt-6 text-lg text-muted-foreground md:text-xl">
                {language === "ar"
                  ? "اختر الخطة المناسبة لاحتياجاتك. بدون رسوم مخفية أو مفاجآت."
                  : "Choose the plan that fits your needs. No hidden fees or surprises."}
              </p>

              {/* Annual toggle badge */}
              <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm">
                <span className="text-muted-foreground">
                  {language === "ar" ? "وفر 20% مع الدفع السنوي" : "Save 20% with annual payment"}
                </span>
                <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
                  {language === "ar" ? "شهرين مجاناً" : "2 months free"}
                </span>
              </div>
            </div>
          </AnimatedContainer>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid gap-8 lg:grid-cols-3 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <AnimatedContainer key={index} animation="slide-up" delay={index * 150}>
              <Card
                className={cn(
                  "relative overflow-hidden transition-all duration-500 hover:-translate-y-2 flex flex-col h-full",
                  plan.highlighted ? "border-primary shadow-glow lg:scale-105 z-10" : "border-border/50",
                )}
              >
                {plan.badge && (
                  <div className="absolute -end-12 top-6 rotate-45 bg-gradient-to-r from-primary to-emerald-500 px-12 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg">
                    {plan.badge}
                  </div>
                )}
                <CardHeader className="pb-0">
                  <div
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-2xl mb-4",
                      plan.highlighted ? "bg-primary/10" : "bg-muted",
                    )}
                  >
                    <plan.icon className={cn("h-7 w-7", plan.highlighted ? "text-primary" : "text-muted-foreground")} />
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col pt-6">
                  <div className="mb-8">
                    <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                    {plan.price !== (language === "ar" ? "مخصص" : "Custom") && (
                      <>
                        <span className="text-muted-foreground ms-1">{language === "ar" ? "ج.م" : "EGP"}</span>
                        <span className="text-muted-foreground">{plan.period}</span>
                      </>
                    )}
                  </div>

                  <div className="space-y-4 flex-1">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        {feature.included ? (
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                            <Check className="h-4 w-4 text-primary" />
                          </div>
                        ) : (
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted">
                            <X className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                        <span className={cn("text-sm", feature.included ? "text-foreground" : "text-muted-foreground")}>
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button
                    className={cn("mt-8 w-full rounded-xl h-12 font-semibold", plan.highlighted && "shadow-glow")}
                    variant={plan.highlighted ? "default" : "outline"}
                    asChild
                  >
                    <Link href={plan.price === (language === "ar" ? "مخصص" : "Custom") ? "/contact" : "/auth/register"}>
                      {plan.cta}
                      <ArrowIcon className="ms-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </AnimatedContainer>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                {language === "ar" ? "مقارنة الخطط" : "Compare Plans"}
              </h2>
            </div>
          </AnimatedContainer>

          <AnimatedContainer animation="fade-in" delay={200}>
            <div className="max-w-4xl mx-auto overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-4 px-4 text-start text-sm font-semibold text-foreground">
                      {language === "ar" ? "الميزة" : "Feature"}
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold text-foreground">
                      {language === "ar" ? "مجاني" : "Free"}
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold text-primary">
                      {language === "ar" ? "احترافي" : "Pro"}
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold text-foreground">
                      {language === "ar" ? "المؤسسات" : "Enterprise"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature, index) => (
                    <tr key={index} className="border-b border-border/50">
                      <td className="py-4 px-4 text-sm text-muted-foreground">{feature.name}</td>
                      <td className="py-4 px-4 text-center text-sm text-muted-foreground">{feature.free}</td>
                      <td className="py-4 px-4 text-center text-sm text-foreground font-medium bg-primary/5">
                        {feature.pro}
                      </td>
                      <td className="py-4 px-4 text-center text-sm text-muted-foreground">{feature.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedContainer>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="text-center mb-12">
              <span className="inline-block text-primary font-semibold mb-4">
                {language === "ar" ? "أسئلة شائعة" : "FAQ"}
              </span>
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                {language === "ar" ? "الأسئلة المتكررة" : "Frequently Asked Questions"}
              </h2>
            </div>
          </AnimatedContainer>

          <AnimatedContainer animation="fade-in" delay={200}>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="border border-border/50 rounded-xl px-6 bg-card"
                  >
                    <AccordionTrigger className="hover:no-underline py-6">
                      <span className="text-start font-semibold">{faq.q}</span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 text-muted-foreground">{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </AnimatedContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedContainer animation="scale-in">
            <Card className="border-border/50 bg-gradient-to-br from-muted/50 to-muted/30 overflow-hidden">
              <CardContent className="p-12 md:p-16 text-center">
                <HelpCircle className="h-12 w-12 text-primary mx-auto mb-6" />
                <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                  {language === "ar" ? "هل لديك أسئلة أخرى؟" : "Have more questions?"}
                </h2>
                <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
                  {language === "ar"
                    ? "فريق الدعم لدينا جاهز لمساعدتك في اختيار الخطة المناسبة والإجابة على جميع استفساراتك"
                    : "Our support team is ready to help you choose the right plan and answer all your questions"}
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="rounded-xl h-12 px-8" asChild>
                    <Link href="/contact">
                      <Phone className="me-2 h-4 w-4" />
                      {language === "ar" ? "تحدث مع فريقنا" : "Talk to Our Team"}
                    </Link>
                  </Button>
                  <Button variant="outline" className="rounded-xl h-12 px-8 bg-transparent" asChild>
                    <Link href="/auth/register">
                      {language === "ar" ? "ابدأ مجاناً" : "Start Free"}
                      <ArrowIcon className="ms-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>
        </div>
      </section>
    </main>
  )
}
