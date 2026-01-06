// Mock data for Mal3aby platform - Enhanced with more data and real images

export interface Court {
  id: string
  name: string
  nameEn: string
  city: string
  cityEn: string
  location: string
  locationEn: string
  sportType: "padel" | "football" | "basketball" | "tennis" | "volleyball"
  images: string[]
  managerId: string
  managerName: string
  peakPrice: number
  offPeakPrice: number
  pricePerHour: number
  currency: "EGP"
  status: "active" | "inactive" | "maintenance"
  rating: number
  reviewCount: number
  totalBookings: number
  size: string
  maxPlayers: number
  availableSlots: number
  schedule: {
    day: string
    openTime: string
    closeTime: string
    peakStart: string
    peakEnd: string
  }[]
  amenities: string[]
  amenitiesEn: string[]
  description: string
  descriptionEn: string
  createdAt: Date
}

export interface Booking {
  id: string
  courtId: string
  courtName: string
  courtNameEn: string
  playerId: string
  playerName: string
  date: Date
  startTime: string
  endTime: string
  status: "pending_payment" | "confirmed" | "cancelled" | "completed" | "no_show"
  amount: number
  currency: "EGP"
  checkInCode?: string
  checkInVerified: boolean
  createdAt: Date
}

export interface Payment {
  id: string
  bookingId: string
  amount: number
  currency: "EGP"
  status: "pending" | "completed" | "failed" | "refunded"
  method: "card" | "wallet" | "cash"
  createdAt: Date
}

export interface AuditLog {
  id: string
  userId: string
  userName: string
  action: string
  resource: string
  resourceId: string
  details: string
  createdAt: Date
}

export interface Testimonial {
  id: string
  name: string
  nameEn: string
  role: string
  roleEn: string
  image: string
  content: string
  contentEn: string
  rating: number
}

export interface TeamMember {
  id: string
  name: string
  nameEn: string
  role: string
  roleEn: string
  image: string
  bio: string
  bioEn: string
  social: {
    twitter?: string
    linkedin?: string
  }
}

export interface Partner {
  id: string
  name: string
  logo: string
}

// Sport type labels
export const sportTypes = {
  padel: { ar: "بادل", en: "Padel" },
  football: { ar: "كرة قدم", en: "Football" },
  basketball: { ar: "كرة سلة", en: "Basketball" },
  tennis: { ar: "تنس", en: "Tennis" },
  volleyball: { ar: "كرة طائرة", en: "Volleyball" },
}

// Cities
export const cities = [
  { ar: "القاهرة", en: "Cairo" },
  { ar: "الجيزة", en: "Giza" },
  { ar: "الإسكندرية", en: "Alexandria" },
  { ar: "المنصورة", en: "Mansoura" },
  { ar: "طنطا", en: "Tanta" },
  { ar: "أسيوط", en: "Assiut" },
  { ar: "الأقصر", en: "Luxor" },
  { ar: "شرم الشيخ", en: "Sharm El Sheikh" },
  { ar: "الغردقة", en: "Hurghada" },
  { ar: "دمياط", en: "Damietta" },
]

// Expanded mock courts with detailed information and images
export const mockCourts: Court[] = [
  {
    id: "court-1",
    name: "ملعب النادي الأهلي",
    nameEn: "Al Ahly Club Court",
    city: "القاهرة",
    cityEn: "Cairo",
    location: "مدينة نصر، شارع الطيران",
    locationEn: "Nasr City, Tayaran Street",
    sportType: "padel",
    images: ["/professional-padel-court-with-blue-court.jpg"],
    managerId: "manager-1",
    managerName: "محمد علي",
    peakPrice: 450,
    offPeakPrice: 300,
    pricePerHour: 300,
    currency: "EGP",
    status: "active",
    rating: 4.9,
    reviewCount: 285,
    totalBookings: 1850,
    size: "10.97m x 20.1m",
    maxPlayers: 4,
    availableSlots: 12,
    openTime: "06:00 AM",
    closeTime: "11:00 PM",
    schedule: [
      {
        day: "Saturday",
        openTime: "06:00",
        closeTime: "23:00",
        peakStart: "16:00",
        peakEnd: "22:00",
      },
      {
        day: "Sunday",
        openTime: "06:00",
        closeTime: "23:00",
        peakStart: "16:00",
        peakEnd: "22:00",
      },
      {
        day: "Monday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Tuesday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Wednesday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Thursday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Friday",
        openTime: "06:00",
        closeTime: "23:00",
        peakStart: "15:00",
        peakEnd: "22:00",
      },
    ],
    amenities: ["تكييف", "إضاءة LED", "ملابس", "كافتيريا"],
    amenitiesEn: ["AC", "LED Lighting", "Locker Room", "Cafe"],
    description:
      "ملعب بادل احترافي بمعايير عالمية مع أحدث التقنيات. يوفر بيئة مثالية للاعبين المحترفين والهواة. مجهز بكاميرات تصوير وشاشات عرض.",
    descriptionEn:
      "Professional padel court with international standards and latest technology. Provides ideal environment for professional and amateur players. Equipped with cameras and display screens.",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "court-2",
    name: "ملعب نادي الزمالك",
    nameEn: "Zamalek SC Court",
    city: "الجيزة",
    cityEn: "Giza",
    location: "جزيرة الزمالك، شارع إبراهيم",
    locationEn: "Zamalek Island, Ibrahim Street",
    sportType: "tennis",
    images: ["/professional-tennis-court-with-red-clay.jpg"],
    managerId: "manager-1",
    managerName: "محمد علي",
    peakPrice: 500,
    offPeakPrice: 350,
    pricePerHour: 350,
    currency: "EGP",
    status: "active",
    rating: 4.8,
    reviewCount: 312,
    totalBookings: 2100,
    size: "23.77m x 10.97m",
    maxPlayers: 4,
    availableSlots: 15,
    openTime: "06:00 AM",
    closeTime: "10:00 PM",
    schedule: [
      {
        day: "Saturday",
        openTime: "06:00",
        closeTime: "22:00",
        peakStart: "16:00",
        peakEnd: "22:00",
      },
      {
        day: "Sunday",
        openTime: "06:00",
        closeTime: "22:00",
        peakStart: "16:00",
        peakEnd: "22:00",
      },
      {
        day: "Monday",
        openTime: "07:00",
        closeTime: "22:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Tuesday",
        openTime: "07:00",
        closeTime: "22:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Wednesday",
        openTime: "07:00",
        closeTime: "22:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Thursday",
        openTime: "07:00",
        closeTime: "22:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Friday",
        openTime: "06:00",
        closeTime: "22:00",
        peakStart: "15:00",
        peakEnd: "22:00",
      },
    ],
    amenities: ["تكييف", "مدرب احترافي", "استراحة", "مطعم"],
    amenitiesEn: ["AC", "Professional Coach", "Lounge", "Restaurant"],
    description: "ملعب تنس عالي الجودة على جزيرة الزمالك الشهيرة. مزود بأحدث المعايير الدولية ومناسب لجميع المستويات.",
    descriptionEn:
      "High-quality tennis court on the famous Zamalek Island. Equipped with latest international standards suitable for all levels.",
    createdAt: new Date("2024-01-05"),
  },
  {
    id: "court-3",
    name: "ملعب النادي الجديد",
    nameEn: "New Club Court",
    city: "القاهرة",
    cityEn: "Cairo",
    location: "مدينة نصر، شارع التسعين",
    locationEn: "Nasr City, 90th Street",
    sportType: "basketball",
    images: ["/modern-basketball-court-indoors.jpg"],
    managerId: "manager-2",
    managerName: "خالد حسن",
    peakPrice: 400,
    offPeakPrice: 280,
    pricePerHour: 280,
    currency: "EGP",
    status: "active",
    rating: 4.7,
    reviewCount: 198,
    totalBookings: 1420,
    size: "28m x 15m",
    maxPlayers: 10,
    availableSlots: 8,
    openTime: "07:00 AM",
    closeTime: "11:00 PM",
    schedule: [
      {
        day: "Saturday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "16:00",
        peakEnd: "22:00",
      },
      {
        day: "Sunday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "16:00",
        peakEnd: "22:00",
      },
      {
        day: "Monday",
        openTime: "08:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Tuesday",
        openTime: "08:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Wednesday",
        openTime: "08:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Thursday",
        openTime: "08:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Friday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "15:00",
        peakEnd: "22:00",
      },
    ],
    amenities: ["أرضية احترافية", "نظام صوت", "كاميرات", "معدات"],
    amenitiesEn: ["Professional Floor", "Sound System", "Cameras", "Equipment"],
    description: "ملعب كرة سلة حديث مع معايير احترافية. مناسب للفرق والأندية والأفراد. يتوفر تأجير المعدات الرياضية.",
    descriptionEn:
      "Modern basketball court with professional standards. Suitable for teams, clubs and individuals. Sports equipment rental available.",
    createdAt: new Date("2024-01-10"),
  },
  {
    id: "court-4",
    name: "ملعب كرة الطائرة",
    nameEn: "Volleyball Court",
    city: "الإسكندرية",
    cityEn: "Alexandria",
    location: "الساحل، شارع النيل",
    locationEn: "Coastal Area, Nile Street",
    sportType: "volleyball",
    images: ["/indoor-volleyball-court.jpg"],
    managerId: "manager-2",
    managerName: "خالد حسن",
    peakPrice: 350,
    offPeakPrice: 250,
    pricePerHour: 250,
    currency: "EGP",
    status: "active",
    rating: 4.6,
    reviewCount: 156,
    totalBookings: 1100,
    size: "18m x 9m",
    maxPlayers: 12,
    availableSlots: 6,
    openTime: "06:00 AM",
    closeTime: "10:00 PM",
    schedule: [
      {
        day: "Saturday",
        openTime: "06:00",
        closeTime: "22:00",
        peakStart: "16:00",
        peakEnd: "22:00",
      },
      {
        day: "Sunday",
        openTime: "06:00",
        closeTime: "22:00",
        peakStart: "16:00",
        peakEnd: "22:00",
      },
      {
        day: "Monday",
        openTime: "07:00",
        closeTime: "22:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Tuesday",
        openTime: "07:00",
        closeTime: "22:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Wednesday",
        openTime: "07:00",
        closeTime: "22:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Thursday",
        openTime: "06:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Friday",
        openTime: "06:00",
        closeTime: "22:00",
        peakStart: "15:00",
        peakEnd: "22:00",
      },
    ],
    amenities: ["شبكة جديدة", "كراسي مراقبة", "استراحة مكيفة", "دورات مياه"],
    amenitiesEn: ["New Net", "Bleachers", "AC Lounge", "Restrooms"],
    description: "ملعب كرة طائرة بموقع ساحلي مميز. مجهز بأحدث المعايير الرياضية. مثالي للدورات واللقاءات الودية.",
    descriptionEn:
      "Volleyball court with unique coastal location. Equipped with latest sports standards. Perfect for tournaments and friendly matches.",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "court-5",
    name: "ملعب كرة القدم النجيل",
    nameEn: "Football Grass Court",
    city: "الجيزة",
    cityEn: "Giza",
    location: "الدقي، شارع محمد حسن",
    locationEn: "Dokki, Mohamed Hassan Street",
    sportType: "football",
    images: ["/professional-football-pitch-grass-field.jpg"],
    managerId: "manager-1",
    managerName: "محمد علي",
    peakPrice: 500,
    offPeakPrice: 350,
    pricePerHour: 350,
    currency: "EGP",
    status: "active",
    rating: 4.9,
    reviewCount: 425,
    totalBookings: 2800,
    size: "105m x 68m",
    maxPlayers: 22,
    availableSlots: 3,
    openTime: "06:00 AM",
    closeTime: "11:00 PM",
    schedule: [
      {
        day: "Saturday",
        openTime: "06:00",
        closeTime: "23:00",
        peakStart: "16:00",
        peakEnd: "23:00",
      },
      {
        day: "Sunday",
        openTime: "06:00",
        closeTime: "23:00",
        peakStart: "16:00",
        peakEnd: "23:00",
      },
      {
        day: "Monday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "23:00",
      },
      {
        day: "Tuesday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "23:00",
      },
      {
        day: "Wednesday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "23:00",
      },
      {
        day: "Thursday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "23:00",
      },
      {
        day: "Friday",
        openTime: "06:00",
        closeTime: "23:00",
        peakStart: "15:00",
        peakEnd: "23:00",
      },
    ],
    amenities: ["عشب طبيعي", "إضاءة احترافية", "غرفة تبديل", "مراقب"],
    amenitiesEn: ["Natural Grass", "Professional Lighting", "Changing Room", "Referee"],
    description: "ملعب كرة قدم احترافي بعشب طبيعي عالي الجودة. معايير دولية مع إضاءة احترافية. مناسب للفرق والدورات.",
    descriptionEn:
      "Professional football pitch with high-quality natural grass. International standards with professional lighting. Suitable for teams and tournaments.",
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "court-6",
    name: "ملعب بادل الدقي",
    nameEn: "Dokki Padel Court",
    city: "الجيزة",
    cityEn: "Giza",
    location: "الدقي، شارع الجامعة",
    locationEn: "Dokki, University Street",
    sportType: "padel",
    images: ["/indoor-padel-court-with-glass-walls.jpg"],
    managerId: "manager-2",
    managerName: "خالد حسن",
    peakPrice: 400,
    offPeakPrice: 280,
    pricePerHour: 280,
    currency: "EGP",
    status: "active",
    rating: 4.8,
    reviewCount: 267,
    totalBookings: 1650,
    size: "10.97m x 20.1m",
    maxPlayers: 4,
    availableSlots: 10,
    openTime: "06:00 AM",
    closeTime: "11:00 PM",
    schedule: [
      {
        day: "Saturday",
        openTime: "06:00",
        closeTime: "23:00",
        peakStart: "16:00",
        peakEnd: "22:00",
      },
      {
        day: "Sunday",
        openTime: "06:00",
        closeTime: "23:00",
        peakStart: "16:00",
        peakEnd: "22:00",
      },
      {
        day: "Monday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Tuesday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Wednesday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Thursday",
        openTime: "07:00",
        closeTime: "23:00",
        peakStart: "17:00",
        peakEnd: "22:00",
      },
      {
        day: "Friday",
        openTime: "06:00",
        closeTime: "23:00",
        peakStart: "15:00",
        peakEnd: "22:00",
      },
    ],
    amenities: ["جدران زجاجية", "هواء منعش", "نادي أعضاء", "مقهى"],
    amenitiesEn: ["Glass Walls", "Air Fresh", "Member Club", "Cafe"],
    description: "ملعب بادل حديث بجودة عالية. يوفر تجربة لعب ممتعة مع مرافق كاملة. مناسب للمبتدئين والمحترفين.",
    descriptionEn:
      "Modern high-quality padel court. Provides enjoyable playing experience with complete facilities. Suitable for beginners and professionals.",
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "court-7",
    name: "ملعب الزمالك سبورت",
    nameEn: "Zamalek Sport Court",
    city: "الجيزة",
    cityEn: "Giza",
    location: "الشيخ زايد، مول العرب",
    locationEn: "Sheikh Zayed, Mall of Arabia",
    sportType: "padel",
    images: ["/outdoor-padel-court-at-sunset-with-modern-facility.jpg"],
    managerId: "manager-1",
    managerName: "محمد علي",
    peakPrice: 400,
    offPeakPrice: 250,
    pricePerHour: 250,
    currency: "EGP",
    status: "active",
    rating: 4.9,
    reviewCount: 312,
    totalBookings: 980,
    size: "20x10m",
    maxPlayers: 4,
    availableSlots: 12,
    schedule: [
      { day: "السبت", openTime: "07:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الأحد", openTime: "07:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الاثنين", openTime: "07:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الثلاثاء", openTime: "07:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الأربعاء", openTime: "07:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الخميس", openTime: "07:00", closeTime: "00:00", peakStart: "17:00", peakEnd: "23:00" },
      { day: "الجمعة", openTime: "09:00", closeTime: "00:00", peakStart: "17:00", peakEnd: "23:00" },
    ],
    amenities: ["مواقف سيارات", "غرف تغيير", "مطعم", "حمام سباحة", "صالة رياضية"],
    amenitiesEn: ["Parking", "Changing Rooms", "Restaurant", "Swimming Pool", "Gym"],
    description: "ملعب بادل خارجي في قلب مول العرب بمرافق فاخرة",
    descriptionEn: "Outdoor padel court in the heart of Mall of Arabia with luxury facilities",
    createdAt: new Date("2024-02-20"),
  },
  {
    id: "court-8",
    name: "ستاد الإسكندرية",
    nameEn: "Alexandria Stadium",
    city: "الإسكندرية",
    cityEn: "Alexandria",
    location: "سموحة، شارع الحرية",
    locationEn: "Smouha, Horreya Street",
    sportType: "football",
    images: ["/football-field-at-night-with-stadium-lights-and-ar.jpg"],
    managerId: "manager-2",
    managerName: "خالد حسن",
    peakPrice: 500,
    offPeakPrice: 300,
    pricePerHour: 300,
    currency: "EGP",
    status: "active",
    rating: 4.6,
    reviewCount: 189,
    totalBookings: 750,
    size: "40x20m",
    maxPlayers: 14,
    availableSlots: 6,
    schedule: [
      { day: "السبت", openTime: "06:00", closeTime: "00:00", peakStart: "18:00", peakEnd: "22:00" },
      { day: "الأحد", openTime: "06:00", closeTime: "00:00", peakStart: "18:00", peakEnd: "22:00" },
      { day: "الاثنين", openTime: "06:00", closeTime: "00:00", peakStart: "18:00", peakEnd: "22:00" },
      { day: "الثلاثاء", openTime: "06:00", closeTime: "00:00", peakStart: "18:00", peakEnd: "22:00" },
      { day: "الأربعاء", openTime: "06:00", closeTime: "00:00", peakStart: "18:00", peakEnd: "22:00" },
      { day: "الخميس", openTime: "06:00", closeTime: "01:00", peakStart: "18:00", peakEnd: "23:00" },
      { day: "الجمعة", openTime: "08:00", closeTime: "01:00", peakStart: "18:00", peakEnd: "23:00" },
    ],
    amenities: ["مواقف واسعة", "غرف تغيير", "كافيتريا", "شاشة عرض", "تصوير المباريات"],
    amenitiesEn: ["Large Parking", "Changing Rooms", "Cafeteria", "Display Screen", "Match Recording"],
    description: "ملعب كرة قدم مصغر داخلي مع أحدث تقنيات تصوير المباريات",
    descriptionEn: "Indoor mini football field with latest match recording technology",
    createdAt: new Date("2024-03-10"),
  },
  {
    id: "court-9",
    name: "نادي التنس المصري",
    nameEn: "Egyptian Tennis Club",
    city: "القاهرة",
    cityEn: "Cairo",
    location: "الزمالك، شارع 26 يوليو",
    locationEn: "Zamalek, 26th July Street",
    sportType: "tennis",
    images: ["/clay-tennis-court-with-professional-net-and-sunlig.jpg"],
    managerId: "manager-2",
    managerName: "خالد حسن",
    peakPrice: 300,
    offPeakPrice: 180,
    pricePerHour: 180,
    currency: "EGP",
    status: "active",
    rating: 4.7,
    reviewCount: 167,
    totalBookings: 620,
    size: "24x11m",
    maxPlayers: 4,
    availableSlots: 10,
    schedule: [
      { day: "السبت", openTime: "06:00", closeTime: "22:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الأحد", openTime: "06:00", closeTime: "22:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الاثنين", openTime: "06:00", closeTime: "22:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الثلاثاء", openTime: "06:00", closeTime: "22:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الأربعاء", openTime: "06:00", closeTime: "22:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الخميس", openTime: "06:00", closeTime: "22:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الجمعة", openTime: "08:00", closeTime: "22:00", peakStart: "16:00", peakEnd: "20:00" },
    ],
    amenities: ["مواقف سيارات", "غرف تغيير", "مدرب خاص", "معدات للإيجار", "كافيتريا"],
    amenitiesEn: ["Parking", "Changing Rooms", "Private Coach", "Equipment Rental", "Cafeteria"],
    description: "ملعب تنس احترافي بسطح طيني ومرافق تدريب متكاملة",
    descriptionEn: "Professional tennis court with clay surface and complete training facilities",
    createdAt: new Date("2024-03-25"),
  },
  {
    id: "court-10",
    name: "ملعب المعادي الرياضي",
    nameEn: "Maadi Sports Complex",
    city: "القاهرة",
    cityEn: "Cairo",
    location: "المعادي، شارع 9",
    locationEn: "Maadi, Street 9",
    sportType: "basketball",
    images: ["/indoor-basketball-court-with-professional-wooden-f.jpg"],
    managerId: "manager-3",
    managerName: "أحمد سالم",
    peakPrice: 280,
    offPeakPrice: 150,
    pricePerHour: 150,
    currency: "EGP",
    status: "active",
    rating: 4.5,
    reviewCount: 134,
    totalBookings: 445,
    size: "28x15m",
    maxPlayers: 10,
    availableSlots: 8,
    schedule: [
      { day: "السبت", openTime: "08:00", closeTime: "22:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الأحد", openTime: "08:00", closeTime: "22:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الاثنين", openTime: "08:00", closeTime: "22:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الثلاثاء", openTime: "08:00", closeTime: "22:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الأربعاء", openTime: "08:00", closeTime: "22:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الخميس", openTime: "08:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "22:00" },
      { day: "الجمعة", openTime: "10:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "22:00" },
    ],
    amenities: ["مواقف سيارات", "غرف تغيير", "تكييف", "مقاعد للمشاهدين"],
    amenitiesEn: ["Parking", "Changing Rooms", "AC", "Spectator Seating"],
    description: "ملعب كرة سلة داخلي بأرضية خشبية احترافية",
    descriptionEn: "Indoor basketball court with professional wooden flooring",
    createdAt: new Date("2024-04-05"),
  },
  {
    id: "court-11",
    name: "نادي الشاطئ",
    nameEn: "Beach Club",
    city: "الإسكندرية",
    cityEn: "Alexandria",
    location: "العجمي، طريق الساحل",
    locationEn: "Agami, Coastal Road",
    sportType: "volleyball",
    images: ["/beach-volleyball-court-with-sand-and-net-ocean-sun.jpg"],
    managerId: "manager-3",
    managerName: "أحمد سالم",
    peakPrice: 200,
    offPeakPrice: 120,
    pricePerHour: 120,
    currency: "EGP",
    status: "active",
    rating: 4.8,
    reviewCount: 98,
    totalBookings: 320,
    size: "16x8m",
    maxPlayers: 12,
    availableSlots: 6,
    schedule: [
      { day: "السبت", openTime: "07:00", closeTime: "20:00", peakStart: "16:00", peakEnd: "19:00" },
      { day: "الأحد", openTime: "07:00", closeTime: "20:00", peakStart: "16:00", peakEnd: "19:00" },
      { day: "الاثنين", openTime: "07:00", closeTime: "20:00", peakStart: "16:00", peakEnd: "19:00" },
      { day: "الثلاثاء", openTime: "07:00", closeTime: "20:00", peakStart: "16:00", peakEnd: "19:00" },
      { day: "الأربعاء", openTime: "07:00", closeTime: "20:00", peakStart: "16:00", peakEnd: "19:00" },
      { day: "الخميس", openTime: "07:00", closeTime: "21:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الجمعة", openTime: "08:00", closeTime: "21:00", peakStart: "16:00", peakEnd: "20:00" },
    ],
    amenities: ["شاطئ خاص", "مظلات", "مشروبات", "دش خارجي"],
    amenitiesEn: ["Private Beach", "Umbrellas", "Beverages", "Outdoor Shower"],
    description: "ملعب كرة طائرة شاطئي على البحر مباشرة",
    descriptionEn: "Beach volleyball court directly on the sea",
    createdAt: new Date("2024-04-15"),
  },
  {
    id: "court-12",
    name: "ملعب بادل التجمع",
    nameEn: "Tagamoa Padel Arena",
    city: "القاهرة",
    cityEn: "Cairo",
    location: "التجمع الخامس، داون تاون",
    locationEn: "5th Settlement, Downtown",
    sportType: "padel",
    images: ["/padel-court-at-night-with-led-lights-modern-design.jpg"],
    managerId: "manager-1",
    managerName: "محمد علي",
    peakPrice: 380,
    offPeakPrice: 220,
    pricePerHour: 220,
    currency: "EGP",
    status: "active",
    rating: 4.9,
    reviewCount: 421,
    totalBookings: 1100,
    size: "20x10m",
    maxPlayers: 4,
    availableSlots: 15,
    schedule: [
      { day: "السبت", openTime: "06:00", closeTime: "02:00", peakStart: "16:00", peakEnd: "23:00" },
      { day: "الأحد", openTime: "06:00", closeTime: "02:00", peakStart: "16:00", peakEnd: "23:00" },
      { day: "الاثنين", openTime: "06:00", closeTime: "02:00", peakStart: "16:00", peakEnd: "23:00" },
      { day: "الثلاثاء", openTime: "06:00", closeTime: "02:00", peakStart: "16:00", peakEnd: "23:00" },
      { day: "الأربعاء", openTime: "06:00", closeTime: "02:00", peakStart: "16:00", peakEnd: "23:00" },
      { day: "الخميس", openTime: "06:00", closeTime: "03:00", peakStart: "16:00", peakEnd: "01:00" },
      { day: "الجمعة", openTime: "08:00", closeTime: "03:00", peakStart: "16:00", peakEnd: "01:00" },
    ],
    amenities: ["مواقف VIP", "غرف تغيير فاخرة", "مطعم", "بار عصائر", "واي فاي فائق السرعة"],
    amenitiesEn: ["VIP Parking", "Luxury Changing Rooms", "Restaurant", "Juice Bar", "High-Speed WiFi"],
    description: "أحدث ملعب بادل في مصر مع تقنيات إضاءة LED متطورة",
    descriptionEn: "Egypt's newest padel court with advanced LED lighting technology",
    createdAt: new Date("2024-05-01"),
  },
  {
    id: "court-13",
    name: "ملعب 6 أكتوبر",
    nameEn: "6th October Arena",
    city: "الجيزة",
    cityEn: "Giza",
    location: "6 أكتوبر، الحي المتميز",
    locationEn: "6th October, Premium District",
    sportType: "football",
    images: ["/mini-football-field-indoor-modern-turf-with-goals.jpg"],
    managerId: "manager-2",
    managerName: "خالد حسن",
    peakPrice: 450,
    offPeakPrice: 280,
    pricePerHour: 280,
    currency: "EGP",
    status: "active",
    rating: 4.7,
    reviewCount: 203,
    totalBookings: 890,
    size: "30x18m",
    maxPlayers: 10,
    availableSlots: 9,
    schedule: [
      { day: "السبت", openTime: "07:00", closeTime: "01:00", peakStart: "17:00", peakEnd: "23:00" },
      { day: "الأحد", openTime: "07:00", closeTime: "01:00", peakStart: "17:00", peakEnd: "23:00" },
      { day: "الاثنين", openTime: "07:00", closeTime: "01:00", peakStart: "17:00", peakEnd: "23:00" },
      { day: "الثلاثاء", openTime: "07:00", closeTime: "01:00", peakStart: "17:00", peakEnd: "23:00" },
      { day: "الأربعاء", openTime: "07:00", closeTime: "01:00", peakStart: "17:00", peakEnd: "23:00" },
      { day: "الخميس", openTime: "07:00", closeTime: "02:00", peakStart: "17:00", peakEnd: "00:00" },
      { day: "الجمعة", openTime: "09:00", closeTime: "02:00", peakStart: "17:00", peakEnd: "00:00" },
    ],
    amenities: ["مواقف واسعة", "غرف تغيير", "كافيتريا", "شاشة عرض", "تصوير المباريات"],
    amenitiesEn: ["Large Parking", "Changing Rooms", "Cafeteria", "Display Screen", "Match Recording"],
    description: "ملعب كرة قدم مصغر داخلي مع أحدث تقنيات تصوير المباريات",
    descriptionEn: "Indoor mini football field with latest match recording technology",
    createdAt: new Date("2024-05-15"),
  },
  {
    id: "court-14",
    name: "نادي السلام الرياضي",
    nameEn: "El Salam Sports Club",
    city: "القاهرة",
    cityEn: "Cairo",
    location: "مدينة السلام، الشارع الرئيسي",
    locationEn: "El Salam City, Main Street",
    sportType: "tennis",
    images: ["/professional-hard-court-tennis-with-blue-surface-a.jpg"],
    managerId: "manager-3",
    managerName: "أحمد سالم",
    peakPrice: 250,
    offPeakPrice: 150,
    pricePerHour: 150,
    currency: "EGP",
    status: "active",
    rating: 4.4,
    reviewCount: 89,
    totalBookings: 340,
    size: "24x11m",
    maxPlayers: 4,
    availableSlots: 7,
    schedule: [
      { day: "السبت", openTime: "07:00", closeTime: "21:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الأحد", openTime: "07:00", closeTime: "21:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الاثنين", openTime: "07:00", closeTime: "21:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الثلاثاء", openTime: "07:00", closeTime: "21:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الأربعاء", openTime: "07:00", closeTime: "21:00", peakStart: "16:00", peakEnd: "20:00" },
      { day: "الخميس", openTime: "07:00", closeTime: "22:00", peakStart: "16:00", peakEnd: "21:00" },
      { day: "الجمعة", openTime: "09:00", closeTime: "22:00", peakStart: "16:00", peakEnd: "21:00" },
    ],
    amenities: ["مواقف سيارات", "غرف تغيير", "مدرب", "كافيتريا"],
    amenitiesEn: ["Parking", "Changing Rooms", "Coach", "Cafeteria"],
    description: "ملعب تنس بسطح صلب مع إضاءة مميزة",
    descriptionEn: "Hard court tennis with excellent lighting",
    createdAt: new Date("2024-06-01"),
  },
  {
    id: "court-15",
    name: "ملعب الرحاب",
    nameEn: "Rehab Arena",
    city: "القاهرة",
    cityEn: "Cairo",
    location: "مدينة الرحاب، المنطقة التجارية",
    locationEn: "Rehab City, Commercial Area",
    sportType: "basketball",
    images: ["/outdoor-basketball-court-at-sunset-with-modern-hoo.jpg"],
    managerId: "manager-1",
    managerName: "محمد علي",
    peakPrice: 220,
    offPeakPrice: 130,
    pricePerHour: 130,
    currency: "EGP",
    status: "active",
    rating: 4.6,
    reviewCount: 156,
    totalBookings: 520,
    size: "28x15m",
    maxPlayers: 10,
    availableSlots: 10,
    schedule: [
      { day: "السبت", openTime: "06:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الأحد", openTime: "06:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الاثنين", openTime: "06:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الثلاثاء", openTime: "06:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الأربعاء", openTime: "06:00", closeTime: "23:00", peakStart: "17:00", peakEnd: "21:00" },
      { day: "الخميس", openTime: "06:00", closeTime: "00:00", peakStart: "17:00", peakEnd: "22:00" },
      { day: "الجمعة", openTime: "08:00", closeTime: "00:00", peakStart: "17:00", peakEnd: "22:00" },
    ],
    amenities: ["مواقف سيارات", "إضاءة ليلية", "مشروبات"],
    amenitiesEn: ["Parking", "Night Lights", "Beverages"],
    description: "ملعب كرة سلة خارجي مع إضاءة ليلية متميزة",
    descriptionEn: "Outdoor basketball court with excellent night lighting",
    createdAt: new Date("2024-06-10"),
  },
]

export const mockBookings: Booking[] = [
  {
    id: "booking-1",
    courtId: "court-1",
    courtName: "ملعب النادي الأهلي",
    courtNameEn: "Al Ahly Club Court",
    playerId: "player-1",
    playerName: "يوسف أحمد",
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    startTime: "18:00",
    endTime: "19:00",
    status: "confirmed",
    amount: 450,
    currency: "EGP",
    checkInCode: "QR123456",
    checkInVerified: false,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: "booking-2",
    courtId: "court-2",
    courtName: "ملعب نادي الزمالك",
    courtNameEn: "Zamalek SC Court",
    playerId: "player-2",
    playerName: "عمر سعيد",
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    startTime: "17:00",
    endTime: "18:00",
    status: "pending_payment",
    amount: 500,
    currency: "EGP",
    checkInVerified: false,
    createdAt: new Date(),
  },
  {
    id: "booking-3",
    courtId: "court-3",
    courtName: "ملعب النادي الجديد",
    courtNameEn: "New Club Court",
    playerId: "player-3",
    playerName: "كريم محمود",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    startTime: "19:00",
    endTime: "20:00",
    status: "completed",
    amount: 400,
    currency: "EGP",
    checkInCode: "QR789012",
    checkInVerified: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: "booking-4",
    courtId: "court-5",
    courtName: "ملعب كرة القدم النجيل",
    courtNameEn: "Football Grass Court",
    playerId: "player-1",
    playerName: "يوسف أحمد",
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    startTime: "20:00",
    endTime: "21:30",
    status: "confirmed",
    amount: 500,
    currency: "EGP",
    checkInCode: "QR345678",
    checkInVerified: false,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: "booking-5",
    courtId: "court-1",
    courtName: "ملعب النادي الأهلي",
    courtNameEn: "Al Ahly Club Court",
    playerId: "player-2",
    playerName: "عمر سعيد",
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    startTime: "16:00",
    endTime: "17:00",
    status: "confirmed",
    amount: 450,
    currency: "EGP",
    checkInCode: "QR567890",
    checkInVerified: false,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
]

export const mockPayments: Payment[] = [
  {
    id: "payment-1",
    bookingId: "booking-1",
    amount: 450,
    currency: "EGP",
    status: "completed",
    method: "card",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: "payment-2",
    bookingId: "booking-3",
    amount: 400,
    currency: "EGP",
    status: "completed",
    method: "wallet",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: "payment-3",
    bookingId: "booking-4",
    amount: 500,
    currency: "EGP",
    status: "pending",
    method: "card",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: "payment-4",
    bookingId: "booking-5",
    amount: 450,
    currency: "EGP",
    status: "completed",
    method: "card",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "payment-5",
    bookingId: "booking-2",
    amount: 500,
    currency: "EGP",
    status: "pending",
    method: "card",
    createdAt: new Date(),
  },
]

export const mockAuditLogs: AuditLog[] = [
  {
    id: "log-1",
    userId: "admin-1",
    userName: "أحمد محمود",
    action: "create",
    resource: "user",
    resourceId: "manager-2",
    details: "تم إنشاء حساب مدير جديد: خالد حسن",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "log-2",
    userId: "admin-1",
    userName: "أحمد محمود",
    action: "update",
    resource: "court",
    resourceId: "court-1",
    details: "تحديث سعر الملعب من 300 إلى 320 جنيه",
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: "log-3",
    userId: "admin-1",
    userName: "أحمد محمود",
    action: "delete",
    resource: "booking",
    resourceId: "booking-6",
    details: "تم حذف حجز بسبب إلغاء من قبل المستخدم",
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
  },
  {
    id: "log-4",
    userId: "manager-1",
    userName: "محمد علي",
    action: "update",
    resource: "court",
    resourceId: "court-1",
    details: "تحديث حالة الملعب إلى تحت الصيانة",
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
  },
  {
    id: "log-5",
    userId: "admin-1",
    userName: "أحمد محمود",
    action: "create",
    resource: "payment",
    resourceId: "payment-3",
    details: "تم معالجة دفعة بقيمة 500 جنيه",
    createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000),
  },
  {
    id: "log-6",
    userId: "manager-2",
    userName: "خالد حسن",
    action: "update",
    resource: "booking",
    resourceId: "booking-1",
    details: "تم تأكيد حضور اللاعب في الحجز",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
]

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "أحمد محمد",
    nameEn: "Ahmed Mohamed",
    role: "لاعب بادل محترف",
    roleEn: "Professional Padel Player",
    image: "/professional-middle-eastern-man-smiling.png",
    content:
      "أفضل منصة لحجز الملاعب في مصر! سهولة في الاستخدام وتنوع رائع في الملاعب المتاحة. أنصح بها كل محبي الرياضة.",
    contentEn:
      "The best court booking platform in Egypt! Easy to use and great variety of available courts. I recommend it to all sports lovers.",
    rating: 5,
  },
  {
    id: "testimonial-2",
    name: "سارة أحمد",
    nameEn: "Sara Ahmed",
    role: "مديرة نادي رياضي",
    roleEn: "Sports Club Manager",
    image: "/professional-middle-eastern-woman-business-portrai.jpg",
    content: "منذ استخدامنا لملعبي، زادت حجوزاتنا بنسبة 40%. النظام سهل وفريق الدعم ممتاز ويستجيب بسرعة لأي استفسار.",
    contentEn:
      "Since we started using Mal3aby, our bookings increased by 40%. The system is easy and the support team is excellent and responds quickly.",
    rating: 5,
  },
  {
    id: "testimonial-3",
    name: "محمود خالد",
    nameEn: "Mahmoud Khaled",
    role: "لاعب كرة قدم هاوي",
    roleEn: "Amateur Football Player",
    image: "/young-middle-eastern-man-athletic-portrait.jpg",
    content: "تطبيق ممتاز! أستخدمه أسبوعياً لحجز ملاعب كرة القدم مع أصدقائي. الأسعار مناسبة والخدمة ممتازة.",
    contentEn:
      "Excellent app! I use it weekly to book football fields with my friends. The prices are reasonable and the service is excellent.",
    rating: 5,
  },
  {
    id: "testimonial-4",
    name: "نورا سامي",
    nameEn: "Noura Sami",
    role: "مدربة تنس",
    roleEn: "Tennis Coach",
    image: "/professional-middle-eastern-woman-athlete-portrait.jpg",
    content: "أداة رائعة لإدارة حجوزات تدريباتي. أستطيع الآن التركيز على التدريب بدلاً من إدارة المواعيد يدوياً.",
    contentEn:
      "Great tool for managing my training bookings. I can now focus on coaching instead of manually managing schedules.",
    rating: 5,
  },
  {
    id: "testimonial-5",
    name: "كريم حسن",
    nameEn: "Karim Hassan",
    role: "صاحب ملعب بادل",
    roleEn: "Padel Court Owner",
    image: "/middle-eastern-businessman-smiling-portrait.jpg",
    content: "التحليلات المتقدمة ساعدتني على فهم أوقات الذروة وتحسين إيراداتي. استثمار ممتاز لأي صاحب ملعب.",
    contentEn:
      "Advanced analytics helped me understand peak times and improve my revenue. Excellent investment for any court owner.",
    rating: 5,
  },
  {
    id: "testimonial-6",
    name: "ياسمين علي",
    nameEn: "Yasmin Ali",
    role: "لاعبة كرة سلة",
    roleEn: "Basketball Player",
    image: "/young-middle-eastern-woman-athlete-smiling-portrai.jpg",
    content: "الحجز سريع وسهل، والتنبيهات تصلني في الوقت المناسب. لم أفوت أي موعد منذ بدأت استخدام التطبيق!",
    contentEn:
      "Booking is fast and easy, and notifications arrive on time. I haven't missed any appointment since I started using the app!",
    rating: 5,
  },
]

export interface Subscription {
  id: string
  managerId: string
  plan: "starter" | "pro" | "enterprise"
  status: "active" | "cancelled" | "expired"
  startDate: Date
  endDate: Date
  courtsLimit: number
  maxCourts: number
  price: number
  features: string[]
  renewalDate: Date
  autoRenew: boolean
}

export interface ManagerAccount {
  id: string
  userId: string
  businessName: string
  businessNameEn: string
  description: string
  descriptionEn: string
  license: string
  licenseVerified: boolean
  subscription: Subscription
  createdAt: Date
  isActive: boolean
  totalRevenue: number
}

export const mockManagers: ManagerAccount[] = [
  {
    id: "manager-account-1",
    userId: "manager-1",
    businessName: "أكاديمية الإمارات الرياضية",
    businessNameEn: "Emirates Sports Academy",
    description: "مركز رياضي متكامل بأحدث المرافق",
    descriptionEn: "Complete sports center with modern facilities",
    license: "LICENSE-001-EG",
    licenseVerified: true,
    subscription: {
      id: "sub-1",
      managerId: "manager-1",
      plan: "pro",
      status: "active",
      startDate: new Date("2024-01-01"),
      endDate: new Date("2024-12-31"),
      courtsLimit: 10,
      maxCourts: 10,
      price: 500,
      features: ["up to 10 courts", "advanced analytics", "priority support", "custom branding"],
      renewalDate: new Date("2024-12-31"),
      autoRenew: true,
    },
    createdAt: new Date("2024-01-01"),
    isActive: true,
    totalRevenue: 75000,
  },
  {
    id: "manager-account-2",
    userId: "manager-2",
    businessName: "ملاعب القاهرة المتميزة",
    businessNameEn: "Cairo Premier Courts",
    description: "ملاعب متخصصة في كرة الطائرة والإسكواش",
    descriptionEn: "Specialized in volleyball and squash courts",
    license: "LICENSE-002-EG",
    licenseVerified: true,
    subscription: {
      id: "sub-2",
      managerId: "manager-2",
      plan: "starter",
      status: "active",
      startDate: new Date("2024-02-15"),
      endDate: new Date("2024-08-15"),
      courtsLimit: 3,
      maxCourts: 3,
      price: 200,
      features: ["up to 3 courts", "basic analytics", "email support"],
      renewalDate: new Date("2024-08-15"),
      autoRenew: false,
    },
    createdAt: new Date("2024-02-15"),
    isActive: true,
    totalRevenue: 28000,
  },
]

export const subscriptionPlans = [
  {
    id: "plan-starter",
    name: "البداية",
    nameEn: "Starter",
    price: 200,
    description: "للملاعب الصغيرة",
    descriptionEn: "For small venues",
    courtsLimit: 3,
    features: ["up to 3 courts", "basic booking management", "email support", "monthly reports"],
    recommended: false,
  },
  {
    id: "plan-pro",
    name: "احترافي",
    nameEn: "Pro",
    price: 500,
    description: "للملاعب المتوسطة",
    descriptionEn: "For medium venues",
    courtsLimit: 10,
    features: [
      "up to 10 courts",
      "advanced analytics",
      "priority email support",
      "custom pricing",
      "API access",
      "weekly reports",
    ],
    recommended: true,
  },
  {
    id: "plan-enterprise",
    name: "الشركات",
    nameEn: "Enterprise",
    price: 1200,
    description: "للسلاسل الكبيرة",
    descriptionEn: "For large chains",
    courtsLimit: 50,
    features: [
      "unlimited courts",
      "white-label solution",
      "24/7 phone support",
      "dedicated account manager",
      "custom integrations",
      "real-time analytics",
      "priority feature access",
    ],
    recommended: false,
  },
]

export interface UserRole {
  id: string
  name: string
  permissions: string[]
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: UserRole
  avatar?: string
  createdAt: Date
  managerAccount?: ManagerAccount
  subscription?: Subscription
  isSubscriptionActive?: boolean
}

const mockUsers: User[] = [
  {
    id: "admin-1",
    name: "أحمد محمود",
    email: "admin@mal3aby.com",
    phone: "+201234567890",
    role: { id: "admin", name: "Admin", permissions: ["manage_users", "manage_courts", "manage_payments"] },
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "manager-1",
    name: "محمد علي",
    email: "manager@mal3aby.com",
    phone: "+201234567891",
    role: { id: "manager", name: "Manager", permissions: ["manage_courts", "view_bookings"] },
    createdAt: new Date("2024-02-01"),
    managerAccount: mockManagers[0],
    subscription: mockManagers[0].subscription,
    isSubscriptionActive: true,
  },
  {
    id: "manager-2",
    name: "خالد حسن",
    email: "manager2@mal3aby.com",
    phone: "+201234567892",
    role: { id: "manager", name: "Manager", permissions: ["manage_courts", "view_bookings"] },
    createdAt: new Date("2024-02-15"),
    managerAccount: mockManagers[1],
    subscription: mockManagers[1].subscription,
    isSubscriptionActive: true,
  },
]

export const teamMembers: TeamMember[] = [
  {
    id: "team-1",
    name: "أحمد محمود",
    nameEn: "Ahmed Mahmoud",
    role: "المؤسس والرئيس التنفيذي",
    roleEn: "Founder & CEO",
    image: "/placeholder.svg?height=400&width=400",
    bio: "خبرة أكثر من 15 عاماً في قطاع التكنولوجيا والرياضة",
    bioEn: "Over 15 years of experience in technology and sports sectors",
    social: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "team-2",
    name: "سارة خالد",
    nameEn: "Sara Khaled",
    role: "المدير التقني",
    roleEn: "CTO",
    image: "/placeholder.svg?height=400&width=400",
    bio: "مهندسة برمجيات سابقة في شركات عالمية كبرى",
    bioEn: "Former software engineer at major global companies",
    social: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "team-3",
    name: "محمد علي",
    nameEn: "Mohamed Ali",
    role: "مدير المنتج",
    roleEn: "Product Manager",
    image: "/placeholder.svg?height=400&width=400",
    bio: "متخصص في تطوير المنتجات الرقمية للرياضة",
    bioEn: "Specialized in developing digital sports products",
    social: {
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "team-4",
    name: "نور حسين",
    nameEn: "Nour Hussein",
    role: "مديرة التسويق",
    roleEn: "Marketing Director",
    image: "/placeholder.svg?height=400&width=400",
    bio: "خبيرة في التسويق الرقمي والعلامات التجارية",
    bioEn: "Expert in digital marketing and branding",
    social: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
    },
  },
]

export const partners: Partner[] = [
  { id: "partner-1", name: "Al Ahly Club", logo: "/placeholder.svg?height=60&width=120" },
  { id: "partner-2", name: "Zamalek SC", logo: "/placeholder.svg?height=60&width=120" },
  { id: "partner-3", name: "Wadi Degla", logo: "/placeholder.svg?height=60&width=120" },
  { id: "partner-4", name: "Gezira Club", logo: "/placeholder.svg?height=60&width=120" },
  { id: "partner-5", name: "Madinaty", logo: "/placeholder.svg?height=60&width=120" },
  { id: "partner-6", name: "Rehab Club", logo: "/placeholder.svg?height=60&width=120" },
  { id: "partner-7", name: "CFC", logo: "/placeholder.svg?height=60&width=120" },
  { id: "partner-8", name: "Palm Hills", logo: "/placeholder.svg?height=60&width=120" },
]

export const analyticsData = {
  totalCourts: 85,
  totalBookings: 25000,
  totalUsers: 15000,
  totalRevenue: 2500000,
  growthRate: 45,
  avgRating: 4.7,
  activeManagers: 120,
  citiesCovered: 20,
  dailyBookings: 150,
  repeatCustomers: 68,
}
