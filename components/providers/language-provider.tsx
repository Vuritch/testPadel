"use client"

import type * as React from "react"
import { createContext, useContext, useState, useCallback, useEffect } from "react"

type Language = "ar" | "en"
type Direction = "rtl" | "ltr"

interface Translations {
  [key: string]: {
    ar: string
    en: string
  }
}

const translations: Translations = {
  // Navigation
  "nav.home": { ar: "الرئيسية", en: "Home" },
  "nav.courts": { ar: "الملاعب", en: "Courts" },
  "nav.bookings": { ar: "الحجوزات", en: "Bookings" },
  "nav.dashboard": { ar: "لوحة التحكم", en: "Dashboard" },
  "nav.settings": { ar: "الإعدادات", en: "Settings" },
  "nav.profile": { ar: "الملف الشخصي", en: "Profile" },
  "nav.logout": { ar: "تسجيل الخروج", en: "Logout" },
  "nav.login": { ar: "تسجيل الدخول", en: "Login" },
  "nav.register": { ar: "إنشاء حساب", en: "Register" },

  // Auth
  "auth.login": { ar: "تسجيل الدخول", en: "Login" },
  "auth.register": { ar: "إنشاء حساب جديد", en: "Create Account" },
  "auth.email": { ar: "البريد الإلكتروني", en: "Email" },
  "auth.phone": { ar: "رقم الهاتف", en: "Phone Number" },
  "auth.password": { ar: "كلمة المرور", en: "Password" },
  "auth.confirmPassword": { ar: "تأكيد كلمة المرور", en: "Confirm Password" },
  "auth.forgotPassword": { ar: "نسيت كلمة المرور؟", en: "Forgot Password?" },
  "auth.resetPassword": { ar: "إعادة تعيين كلمة المرور", en: "Reset Password" },
  "auth.verifyCode": { ar: "التحقق من الرمز", en: "Verify Code" },
  "auth.sendCode": { ar: "إرسال الرمز", en: "Send Code" },
  "auth.resendCode": { ar: "إعادة إرسال الرمز", en: "Resend Code" },
  "auth.noAccount": { ar: "ليس لديك حساب؟", en: "Don't have an account?" },
  "auth.hasAccount": { ar: "لديك حساب بالفعل؟", en: "Already have an account?" },
  "auth.sessionExpired": { ar: "انتهت صلاحية الجلسة", en: "Session Expired" },
  "auth.sessionExpiredDesc": { ar: "يرجى تسجيل الدخول مرة أخرى للمتابعة", en: "Please login again to continue" },
  "auth.name": { ar: "الاسم الكامل", en: "Full Name" },

  // Roles
  "role.admin": { ar: "مدير النظام", en: "Admin" },
  "role.manager": { ar: "مدير الملعب", en: "Manager" },
  "role.player": { ar: "لاعب", en: "Player" },

  // Dashboard
  "dashboard.title": { ar: "لوحة التحكم", en: "Dashboard" },
  "dashboard.welcome": { ar: "مرحباً بك", en: "Welcome" },
  "dashboard.totalRevenue": { ar: "إجمالي الإيرادات", en: "Total Revenue" },
  "dashboard.totalBookings": { ar: "إجمالي الحجوزات", en: "Total Bookings" },
  "dashboard.totalUsers": { ar: "إجمالي المستخدمين", en: "Total Users" },
  "dashboard.totalCourts": { ar: "إجمالي الملاعب", en: "Total Courts" },
  "dashboard.occupancyRate": { ar: "معدل الإشغال", en: "Occupancy Rate" },
  "dashboard.recentBookings": { ar: "الحجوزات الأخيرة", en: "Recent Bookings" },
  "dashboard.topCourts": { ar: "أفضل الملاعب", en: "Top Courts" },
  "dashboard.revenue": { ar: "الإيرادات", en: "Revenue" },
  "dashboard.analytics": { ar: "التحليلات", en: "Analytics" },
  "dashboard.reports": { ar: "التقارير", en: "Reports" },
  "dashboard.auditLogs": { ar: "سجلات المراجعة", en: "Audit Logs" },
  "dashboard.userManagement": { ar: "إدارة المستخدمين", en: "User Management" },
  "dashboard.myCourts": { ar: "ملاعبي", en: "My Courts" },
  "dashboard.myBookings": { ar: "حجوزاتي", en: "My Bookings" },
  "dashboard.myRevenue": { ar: "إيراداتي", en: "My Revenue" },
  "dashboard.checkIn": { ar: "تسجيل الحضور", en: "Check-in" },
  "dashboard.upcomingBookings": { ar: "الحجوزات القادمة", en: "Upcoming Bookings" },
  "dashboard.bookingHistory": { ar: "سجل الحجوزات", en: "Booking History" },
  "dashboard.paymentHistory": { ar: "سجل المدفوعات", en: "Payment History" },

  // Courts
  "courts.title": { ar: "الملاعب", en: "Courts" },
  "courts.addCourt": { ar: "إضافة ملعب", en: "Add Court" },
  "courts.editCourt": { ar: "تعديل الملعب", en: "Edit Court" },
  "courts.name": { ar: "اسم الملعب", en: "Court Name" },
  "courts.city": { ar: "المدينة", en: "City" },
  "courts.location": { ar: "الموقع", en: "Location" },
  "courts.sportType": { ar: "نوع الرياضة", en: "Sport Type" },
  "courts.pricing": { ar: "التسعير", en: "Pricing" },
  "courts.schedule": { ar: "الجدول الزمني", en: "Schedule" },
  "courts.status": { ar: "الحالة", en: "Status" },
  "courts.active": { ar: "نشط", en: "Active" },
  "courts.inactive": { ar: "غير نشط", en: "Inactive" },
  "courts.peakHours": { ar: "ساعات الذروة", en: "Peak Hours" },
  "courts.offPeakHours": { ar: "خارج الذروة", en: "Off-Peak Hours" },
  "courts.perHour": { ar: "للساعة", en: "Per Hour" },

  // Bookings
  "bookings.title": { ar: "الحجوزات", en: "Bookings" },
  "bookings.newBooking": { ar: "حجز جديد", en: "New Booking" },
  "bookings.selectCourt": { ar: "اختر الملعب", en: "Select Court" },
  "bookings.selectDate": { ar: "اختر التاريخ", en: "Select Date" },
  "bookings.selectTime": { ar: "اختر الوقت", en: "Select Time" },
  "bookings.confirmBooking": { ar: "تأكيد الحجز", en: "Confirm Booking" },
  "bookings.cancelBooking": { ar: "إلغاء الحجز", en: "Cancel Booking" },
  "bookings.status.pending": { ar: "في انتظار الدفع", en: "Pending Payment" },
  "bookings.status.confirmed": { ar: "مؤكد", en: "Confirmed" },
  "bookings.status.cancelled": { ar: "ملغي", en: "Cancelled" },
  "bookings.status.completed": { ar: "مكتمل", en: "Completed" },
  "bookings.status.noShow": { ar: "لم يحضر", en: "No Show" },
  "bookings.checkInCode": { ar: "رمز الحضور", en: "Check-in Code" },
  "bookings.cancellationPolicy": { ar: "سياسة الإلغاء", en: "Cancellation Policy" },
  "bookings.freeCancellation": { ar: "إلغاء مجاني قبل", en: "Free cancellation before" },
  "bookings.hours": { ar: "ساعات", en: "hours" },

  // Payments
  "payments.title": { ar: "المدفوعات", en: "Payments" },
  "payments.amount": { ar: "المبلغ", en: "Amount" },
  "payments.currency": { ar: "العملة", en: "Currency" },
  "payments.status": { ar: "الحالة", en: "Status" },
  "payments.pay": { ar: "ادفع الآن", en: "Pay Now" },
  "payments.egp": { ar: "ج.م", en: "EGP" },

  // Reports
  "reports.title": { ar: "التقارير", en: "Reports" },
  "reports.generate": { ar: "إنشاء تقرير", en: "Generate Report" },
  "reports.dateRange": { ar: "الفترة الزمنية", en: "Date Range" },
  "reports.export": { ar: "تصدير", en: "Export" },
  "reports.totalRevenue": { ar: "إجمالي الإيرادات", en: "Total Revenue" },
  "reports.netProfit": { ar: "صافي الربح", en: "Net Profit" },
  "reports.cancellations": { ar: "الإلغاءات", en: "Cancellations" },
  "reports.noShowRate": { ar: "معدل عدم الحضور", en: "No-Show Rate" },
  "reports.activeUsers": { ar: "المستخدمين النشطين", en: "Active Users" },

  // Common
  "common.search": { ar: "بحث...", en: "Search..." },
  "common.filter": { ar: "تصفية", en: "Filter" },
  "common.sort": { ar: "ترتيب", en: "Sort" },
  "common.save": { ar: "حفظ", en: "Save" },
  "common.cancel": { ar: "إلغاء", en: "Cancel" },
  "common.delete": { ar: "حذف", en: "Delete" },
  "common.edit": { ar: "تعديل", en: "Edit" },
  "common.view": { ar: "عرض", en: "View" },
  "common.add": { ar: "إضافة", en: "Add" },
  "common.loading": { ar: "جاري التحميل...", en: "Loading..." },
  "common.noResults": { ar: "لا توجد نتائج", en: "No results found" },
  "common.error": { ar: "حدث خطأ", en: "An error occurred" },
  "common.success": { ar: "تم بنجاح", en: "Success" },
  "common.confirm": { ar: "تأكيد", en: "Confirm" },
  "common.back": { ar: "رجوع", en: "Back" },
  "common.next": { ar: "التالي", en: "Next" },
  "common.previous": { ar: "السابق", en: "Previous" },
  "common.all": { ar: "الكل", en: "All" },
  "common.today": { ar: "اليوم", en: "Today" },
  "common.thisWeek": { ar: "هذا الأسبوع", en: "This Week" },
  "common.thisMonth": { ar: "هذا الشهر", en: "This Month" },
  "common.actions": { ar: "الإجراءات", en: "Actions" },
  "common.details": { ar: "التفاصيل", en: "Details" },
  "common.date": { ar: "التاريخ", en: "Date" },
  "common.time": { ar: "الوقت", en: "Time" },
  "common.from": { ar: "من", en: "From" },
  "common.to": { ar: "إلى", en: "To" },

  // Landing Page
  "landing.hero.title": { ar: "احجز ملعبك المفضل بسهولة", en: "Book Your Favorite Court Easily" },
  "landing.hero.subtitle": {
    ar: "منصة شاملة لحجز وإدارة الملاعب الرياضية في مصر",
    en: "A comprehensive platform for booking and managing sports courts in Egypt",
  },
  "landing.hero.cta": { ar: "ابدأ الآن", en: "Get Started" },
  "landing.hero.exploreCourts": { ar: "استكشف الملاعب", en: "Explore Courts" },
  "landing.features.title": { ar: "لماذا ملعبي؟", en: "Why Mal3aby?" },
  "landing.features.booking": { ar: "حجز سهل وسريع", en: "Easy & Fast Booking" },
  "landing.features.bookingDesc": { ar: "احجز ملعبك في ثوانٍ معدودة", en: "Book your court in seconds" },
  "landing.features.management": { ar: "إدارة متكاملة", en: "Complete Management" },
  "landing.features.managementDesc": {
    ar: "نظام شامل لإدارة الملاعب والحجوزات",
    en: "Comprehensive system for court and booking management",
  },
  "landing.features.analytics": { ar: "تحليلات متقدمة", en: "Advanced Analytics" },
  "landing.features.analyticsDesc": { ar: "تقارير وإحصائيات تفصيلية", en: "Detailed reports and statistics" },
  "landing.features.secure": { ar: "دفع آمن", en: "Secure Payment" },
  "landing.features.secureDesc": { ar: "معاملات مالية آمنة ومشفرة", en: "Secure and encrypted financial transactions" },
  "landing.stats.courts": { ar: "ملعب", en: "Courts" },
  "landing.stats.bookings": { ar: "حجز", en: "Bookings" },
  "landing.stats.users": { ar: "مستخدم", en: "Users" },
  "landing.stats.cities": { ar: "مدينة", en: "Cities" },
  "landing.cta.title": { ar: "هل أنت مالك ملعب؟", en: "Are you a court owner?" },
  "landing.cta.subtitle": {
    ar: "انضم إلينا وابدأ في إدارة ملعبك وزيادة إيراداتك",
    en: "Join us and start managing your court and increasing your revenue",
  },
  "landing.cta.button": { ar: "سجل كمدير ملعب", en: "Register as Court Manager" },
  "landing.footer.rights": { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },

  // Verification
  "verification.title": { ar: "التحقق من الحضور", en: "Check-in Verification" },
  "verification.enterCode": { ar: "أدخل رمز الحضور", en: "Enter Check-in Code" },
  "verification.verify": { ar: "تحقق", en: "Verify" },
  "verification.success": { ar: "تم التحقق بنجاح", en: "Verification Successful" },
  "verification.failed": { ar: "فشل التحقق", en: "Verification Failed" },
  "verification.expired": { ar: "انتهت صلاحية الرمز", en: "Code Expired" },
  "verification.invalid": { ar: "رمز غير صالح", en: "Invalid Code" },

  // Command Palette
  "command.placeholder": { ar: "ابحث عن أمر أو صفحة...", en: "Search for a command or page..." },
  "command.noResults": { ar: "لا توجد نتائج", en: "No results found" },
  "command.navigation": { ar: "التنقل", en: "Navigation" },
  "command.actions": { ar: "الإجراءات", en: "Actions" },
  "command.theme": { ar: "المظهر", en: "Theme" },
  "command.language": { ar: "اللغة", en: "Language" },
}

interface LanguageContextType {
  language: Language
  direction: Direction
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("ar")
  const direction: Direction = language === "ar" ? "rtl" : "ltr"

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
  }, [])

  const t = useCallback(
    (key: string): string => {
      const translation = translations[key]
      if (!translation) {
        console.warn(`Missing translation for key: ${key}`)
        return key
      }
      return translation[language]
    },
    [language],
  )

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = direction
  }, [language, direction])

  return <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
