import "dotenv/config";
import { PrismaClient } from "../lib/generated/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const rawUrl =
  process.env.DATABASE_URL ||
  "postgresql://neondb_owner:npg_9lVqvbQngWE7@ep-patient-dew-bggte7a0-pooler.c-9.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

const pool = new Pool({
  connectionString: rawUrl,
  ssl: { rejectUnauthorized: false },
});

const adapter = new PrismaPg(pool, { schema: "public" });
const prisma = new PrismaClient({ adapter });

async function seed() {
  console.log("🌸 Starting BEAUTY SALON HAKIM (Hadayek El Kobba - Ladies VIP) Clean Seed...");

  // 1. Clean slate
  await prisma.ticket.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.chatMessage.deleteMany();
  await prisma.cashShift.deleteMany();
  await prisma.treasuryExpense.deleteMany();
  await prisma.specialistLedger.deleteMany();
  await prisma.attendanceRecord.deleteMany();
  await prisma.stockPurchase.deleteMany();
  await prisma.stockTransfer.deleteMany();
  await prisma.materialConsumptionLog.deleteMany();
  await prisma.securityCamera.deleteMany();
  await prisma.offer.deleteMany();
  await prisma.service.deleteMany();
  await prisma.product.deleteMany();
  await prisma.specialist.deleteMany();
  await prisma.staffDossier.deleteMany();
  await prisma.user.deleteMany();
  await prisma.branch.deleteMany();

  // 2. System Settings
  await prisma.systemSettings.upsert({
    where: { id: "default-settings" },
    update: {
      salonNameAr: "بيوتي صالون حكيم للسيدات VIP - حدائق القبة",
      salonNameEn: "BEAUTY SALON HAKIM",
      logoUrl: "/hakim-logo.jpg",
      systemLocked: false,
      lockMessage: "النظام مغلق مؤقتاً لأعمال الصيانة والتحديث.",
      hadayekPhone: "01145899775",
      nasrCityPhone: "01145899775",
      hotline: "01145899775",
      whatsappNumber: "01145899775",
      facebookUrl: "https://www.facebook.com/p/Beauty-salon-Hakim-100047319985859/",
      instagramUrl: "https://share.google/TjgjC0Uu23ByZY5Hz",
      defaultOpenHour: "11:00 AM",
      defaultCloseHour: "10:00 PM",
      weeklyDayOff: "NONE",
      isDayOffEnabled: false,
      dayOffMessage:
        "عفواً، بيوتي صالون حكيم في عطلة أسبوعية اليوم — نتشرف بحجز موعدك في الأيام الأخرى 🌸",
      receiptFooterNotes:
        "شكراً لزيارتك بيوتي صالون حكيم للسيدات VIP • 37 شارع الجراج، حدائق القبة 🌸",
    },
    create: {
      id: "default-settings",
      salonNameAr: "بيوتي صالون حكيم للسيدات VIP - حدائق القبة",
      salonNameEn: "BEAUTY SALON HAKIM",
      logoUrl: "/hakim-logo.jpg",
      systemLocked: false,
      lockMessage: "النظام مغلق مؤقتاً لأعمال الصيانة والتحديث.",
      hadayekPhone: "01145899775",
      nasrCityPhone: "01145899775",
      hotline: "01145899775",
      whatsappNumber: "01145899775",
      facebookUrl: "https://www.facebook.com/p/Beauty-salon-Hakim-100047319985859/",
      instagramUrl: "https://share.google/TjgjC0Uu23ByZY5Hz",
      defaultOpenHour: "11:00 AM",
      defaultCloseHour: "10:00 PM",
      weeklyDayOff: "NONE",
      isDayOffEnabled: false,
      dayOffMessage:
        "عفواً، بيوتي صالون حكيم في عطلة أسبوعية اليوم — نتشرف بحجز موعدك في الأيام الأخرى 🌸",
      receiptFooterNotes:
        "شكراً لزيارتك بيوتي صالون حكيم للسيدات VIP • 37 شارع الجراج، حدائق القبة 🌸",
    },
  });
  console.log("✅ System Settings seeded for Beauty Salon Hakim");

  // 3. Branch (Beauty Salon Hakim - Hadayek El Kobba)
  const hakimBranch = await prisma.branch.create({
    data: {
      name: "بيوتي صالون حكيم للسيدات VIP (حدائق القبة)",
      code: "BR-HAKIM-KOBBA",
      address: "37 شارع الجراج، متفرع من شارع مصر والسودان، حدائق القبة، القاهرة",
      phone: "01145899775",
      whatsapp: "01145899775",
      googleMapsUrl: "https://share.google/TjgjC0Uu23ByZY5Hz",
      isActive: true,
    },
  });
  console.log("✅ Branch seeded:", hakimBranch.name);

  // 4. Strict 4 Single-Word Staff Accounts (Maestro invisible & fortified + Admin + Coordinator + Cashier)
  await prisma.user.createMany({
    data: [
      {
        name: "المايسترو (المالك الأساسي والمطور)",
        username: "maestro",
        passwordHash: "123456789",
        pin: "157230",
        phone: "01145899775",
        role: "owner",
        branchId: null,
        isActive: true,
      },
      {
        name: "إدارة بيوتي صالون حكيم",
        username: "admin",
        passwordHash: "Hakim@7391",
        pin: "842619",
        phone: "01145899775",
        role: "general_manager",
        branchId: null,
        isActive: true,
      },
      {
        name: "منسقة الحجوزات والاستقبال",
        username: "coordinator",
        passwordHash: "Hakim@4820",
        pin: "593714",
        phone: "01145899775",
        role: "coordinator",
        branchId: hakimBranch.id,
        isActive: true,
      },
      {
        name: "كاشير بيوتي صالون حكيم",
        username: "cashier",
        passwordHash: "Hakim@9153",
        pin: "361842",
        phone: "01145899775",
        role: "cashier",
        branchId: hakimBranch.id,
        isActive: true,
      },
    ],
  });
  console.log("✅ 4 Single-word accounts seeded (maestro, admin, coordinator, cashier)");

  // 5. 4 Ladies Beauty Specialists (Clean unbranded photos)
  const specialists = [
    {
      name: "خبيرة التجميل أميرة حكيم",
      title: "كبيرة مصففات الشعر والصبغات والبروتين والعرائس",
      phone: "01145899775",
      chairNumber: 1,
      commissionRate: 30,
      rating: 5.0,
      photo: "/services/hakim/specialist-amina.jpg",
    },
    {
      name: "خبيرة التجميل سارة عادل",
      title: "أخصائية البشرة والهيدرافيشال والميكاب السواريه",
      phone: "01145899775",
      chairNumber: 2,
      commissionRate: 25,
      rating: 4.96,
      photo: "/services/hakim/specialist-sara.jpg",
    },
    {
      name: "خبيرة التجميل ياسمين شريف",
      title: "فنانة الأكريليك والهارد جل والباديكير الإيطالي",
      phone: "01145899775",
      chairNumber: 3,
      commissionRate: 25,
      rating: 4.94,
      photo: "/services/hakim/specialist-yasmin.jpg",
    },
    {
      name: "خبيرة التجميل مروة كمال",
      title: "خبيرة الحمام المغربي الملكي والمساج والسبا",
      phone: "01145899775",
      chairNumber: 4,
      commissionRate: 25,
      rating: 4.95,
      photo: "/services/hakim/specialist-marwa.jpg",
    },
  ];

  for (const s of specialists) {
    await prisma.specialist.create({
      data: {
        name: s.name,
        title: s.title,
        phone: s.phone,
        chairNumber: s.chairNumber,
        commissionRate: s.commissionRate,
        branchId: hakimBranch.id,
        rating: s.rating,
        photo: s.photo,
        status: "AVAILABLE",
        statusReason: "متاحة الآن لاستقبال العميلات على الكرسي 🌸",
        isActive: true,
      },
    });
  }
  console.log("✅ 4 Ladies Beauty Specialists seeded");

  // 6. Original Ladies Beauty Salon Hakim Menu (20 Curated Services)
  const services = [
    // HAIR (3)
    {
      nameAr: "قص وتصفيف وسيشوار الشعر الاحترافي",
      nameEn: "Hakim Signature Haircut & Blowdry",
      category: "HAIR",
      price: 220,
      durationMinutes: 40,
      description: "قص وتدريج يناسب ملامح الوجه مع غسيل وسيروم حماية حرارية وسيشوار ثابت.",
      image: "/services/hakim/ladies-hair-styling.jpg",
      sortOrder: 1,
    },
    {
      nameAr: "سيشوار ويفي / ليس وتصفيف مناسبات",
      nameEn: "Wavy & Sleek Occasion Blowdry",
      category: "HAIR",
      price: 180,
      durationMinutes: 35,
      description: "تصفيف احترافي بلمسة ويفي انسيابية أو ليس حريري يدوم طوال السهرة.",
      image: "/services/hakim/ladies-hair-styling.jpg",
      sortOrder: 2,
    },
    {
      nameAr: "تسريحة شينيون وسواريه للعرائس والسهرات",
      nameEn: "Luxury Bridal & Soiree Updo",
      category: "HAIR",
      price: 450,
      durationMinutes: 60,
      description: "تصميم تسريحة شعر أنيقة مثبتة بإكسسوارات راقية للخطوبة والزفاف والسهرات.",
      image: "/services/hakim/ladies-hair-color.jpg",
      sortOrder: 3,
    },

    // COLOR_KERATIN (3)
    {
      nameAr: "صبغة شعر كاملة بتركيبات إيطالية خالية من الأمونيا",
      nameEn: "Ammonia-Free Italian Full Hair Color",
      category: "COLOR_KERATIN",
      price: 650,
      durationMinutes: 90,
      description: "تغطية مثالية للشيب أو تغيير كامل للون مع حمام كريم مرمم لحماية اللمعان.",
      image: "/services/hakim/ladies-hair-color.jpg",
      sortOrder: 4,
    },
    {
      nameAr: "هايلايت وأومبري وبالياج عصري للشعر",
      nameEn: "Balayage, Ombre & Highlights",
      category: "COLOR_KERATIN",
      price: 950,
      durationMinutes: 120,
      description: "تفتيح وتدريج ألوان طبيعي ناعم بدون إجهاد للأطراف مع ماسك ترميم.",
      image: "/services/hakim/ladies-hair-color.jpg",
      sortOrder: 5,
    },
    {
      nameAr: "جلسة البروتين والفيلر البرازيلي العلاجي للشعر",
      nameEn: "Brazilian Protein & Hair Filler Smoothing",
      category: "COLOR_KERATIN",
      price: 1500,
      durationMinutes: 150,
      description: "فرد وتغذية آمنة خالية من الفورمالين تمنح الشعر نعومة ولمعاناً صحياً لأشهر.",
      image: "/services/hakim/ladies-hair-styling.jpg",
      sortOrder: 6,
    },

    // SKIN_CARE (3)
    {
      nameAr: "جلسة هيدرافيشال حكيم العميقة للبشرة (9 مراحل)",
      nameEn: "Hakim Royal HydraFacial Cleanse",
      category: "SKIN_CARE",
      price: 480,
      durationMinutes: 50,
      description: "تنظيف عميق للمسام، تقشير لطيف، وسيروم فيتامين سي وهيالورونيك لإشراقة فورية.",
      image: "/services/hakim/ladies-facial-gold.jpg",
      sortOrder: 7,
    },
    {
      nameAr: "جلسة النضارة وماسك الذهب عيار 24 للوجه",
      nameEn: "24K Gold Radiance Facial Therapy",
      category: "SKIN_CARE",
      price: 380,
      durationMinutes: 40,
      description: "شد وتفتيح البشرة وتقليل علامات الإجهاد بقناع الذهب والهيالورونيك.",
      image: "/services/hakim/ladies-facial-gold.jpg",
      sortOrder: 8,
    },
    {
      nameAr: "تنظيف البشرة الكلاسيكي بالبخار والماسكات الطبيعية",
      nameEn: "Classic Steam & Botanical Facial",
      category: "SKIN_CARE",
      price: 250,
      durationMinutes: 35,
      description: "تنظيف مسام بالبخار وإزالة الرؤوس السوداء مع ماسك مرطب مهدئ.",
      image: "/services/hakim/ladies-bridal-spa.jpg",
      sortOrder: 9,
    },

    // BODY_CARE / NAILS (3)
    {
      nameAr: "باديكير سبا بالبارافين والملح البحري للقدمين",
      nameEn: "Paraffin Spa Pedicure",
      category: "BODY_CARE",
      price: 300,
      durationMinutes: 45,
      description: "نقع عطري وتقشير خلايا ميتة مع شمع البارافين الدافئ لنعومة فائقة.",
      image: "/services/hakim/ladies-pedicure.jpg",
      sortOrder: 10,
    },
    {
      nameAr: "مناكير أوروبي وطلاء جِل بوليش لامع (Gel Polish)",
      nameEn: "European Manicure & Gel Polish",
      category: "BODY_CARE",
      price: 240,
      durationMinutes: 40,
      description: "تهذيب الأظافر والجلد الميت مع طلاء جل ثابت بأحدث الألوان العصرية.",
      image: "/services/hakim/ladies-pedicure.jpg",
      sortOrder: 11,
    },
    {
      nameAr: "تركيب وتشكيل أظافر أكريليك أو هارد جل مع الرسم",
      nameEn: "Acrylic & Hard Gel Nail Extensions",
      category: "BODY_CARE",
      price: 490,
      durationMinutes: 75,
      description: "إطالة وتصميم الأظافر بدقة فنية عالية مع فرينش أو نيل آرت راقٍ.",
      image: "/services/hakim/ladies-pedicure.jpg",
      sortOrder: 12,
    },

    // WAXING / SWEET (2)
    {
      nameAr: "جلسة السويت الناعم الكامل للجسم بالعسل والزيوت",
      nameEn: "Full Body Honey & Rose Sweet",
      category: "WAXING",
      price: 350,
      durationMinutes: 60,
      description: "إزالة شعر ناعمة بمكونات طبيعية مع لوشن مهدئ ومرطب بعد الجلسة.",
      image: "/services/hakim/ladies-sweet.jpg",
      sortOrder: 13,
    },
    {
      nameAr: "واكس الوجه والحواجب بالشمع الوردي الطبي",
      nameEn: "Sensitive Facial Rose Wax",
      category: "WAXING",
      price: 110,
      durationMinutes: 20,
      description: "شمع مخصص للبشرة الحساسة يترك البشرة ناعمة وخالية من الاحمرار.",
      image: "/services/hakim/ladies-sweet.jpg",
      sortOrder: 14,
    },

    // MAKEUP (2)
    {
      nameAr: "ميكاب سواريه وسهرات بأرقى البراندات العالمية",
      nameEn: "Soiree Glam Makeup",
      category: "MAKEUP",
      price: 850,
      durationMinutes: 75,
      description: "مكياج متكامل ثابت 24 ساعة يناسب ملامحك وإضاءة التصوير مع رموش كاملة.",
      image: "/services/hakim/ladies-facial-gold.jpg",
      sortOrder: 15,
    },
    {
      nameAr: "تنظيف ورسم الحواجب واللامينيشن (Brow Lamination)",
      nameEn: "Brow Sculpt & Lamination",
      category: "MAKEUP",
      price: 260,
      durationMinutes: 35,
      description: "ترتيب وتكثيف الحواجب بشكل طبيعي جذاب يدوم لأسابيع.",
      image: "/services/hakim/ladies-hair-styling.jpg",
      sortOrder: 16,
    },

    // VIP_PACKAGES / SPA (3)
    {
      nameAr: "الحمام المغربي الملكي بالصابون البلدي والأعشاب",
      nameEn: "Royal Moroccan Hammam Ritual",
      category: "VIP_PACKAGES",
      price: 680,
      durationMinutes: 75,
      description: "جلسة بخار وتقشير بالليفة المغربية والطمي البركاني وماء الورد لنعومة الحرير.",
      image: "/services/hakim/ladies-hammam-marble.jpg",
      sortOrder: 17,
    },
    {
      nameAr: "جلسة الساونا والجاكوزي الدافئ والورود الطبيعية",
      nameEn: "Sauna & Rose Petal Jacuzzi Suite",
      category: "VIP_PACKAGES",
      price: 550,
      durationMinutes: 60,
      description: "استجمام خاص في جناح الساونا والجاكوزي بالزيوت العطرية وأملاح الاسترخاء.",
      image: "/services/hakim/ladies-jacuzzi-suite.jpg",
      sortOrder: 18,
    },
    {
      nameAr: "مساج الاسترخاء الكامل للجسم بالزيوت الدافئة",
      nameEn: "Full Body Relaxing Aromatherapy Massage",
      category: "VIP_PACKAGES",
      price: 490,
      durationMinutes: 60,
      description: "تدليك لطيف ومريح لتجديد النشاط وفك التوتر باستخدام زيوت اللافندر والياسمين.",
      image: "/services/hakim/ladies-massage.jpg",
      sortOrder: 19,
    },

    // BRIDAL (1)
    {
      nameAr: "باقة تجهيز العروسة الملكية الشاملة (Hakim Bridal VIP)",
      nameEn: "Complete Hakim Bridal VIP Experience",
      category: "BRIDAL",
      price: 2900,
      durationMinutes: 240,
      description: "برنامج العروسة الكامل: حمام مغربي ملكي + هيدرافيشال ذهب + باديكير ومنكير + سويت + سيشوار وميكاب عروسة VIP.",
      image: "/services/hakim/ladies-bridal-spa.jpg",
      sortOrder: 20,
    },
  ];

  for (const s of services) {
    await prisma.service.create({ data: s });
  }
  console.log("✅ 20 Original Hakim Ladies Services seeded cleanly!");

  // 7. 4 Curated Hakim Beauty Offers (Clean ladies images)
  const offers = [
    {
      titleAr: "باكدج التألق اليومي (قص + سيشوار + مناكير وباديكير)",
      badge: "الأكثر طلباً 🌸",
      price: 499,
      oldPrice: 760,
      discountPercent: 34,
      image: "/offers/hakim-hair-package.jpg",
      description:
        "دلّلي نفسك بجلسة تجديد كاملة: قص وتصفيف وسيشوار احترافي + باديكير ومنكير أوروبي وترطيب لليدين والقدمين.",
      features: JSON.stringify([
        "قص أطراف أو تدريج احترافي مع سيشوار ثابت",
        "باديكير ومنكير كامل بأدوات معقمة",
        "حمام كريم مغذي ولمسة سيروم لامع",
      ]),
      branchId: hakimBranch.id,
      sortOrder: 1,
    },
    {
      titleAr: "باقة نضارة البشرة والذهب (هيدرافيشال + ماسك ذهب + واكس وجه)",
      badge: "نضارة فورية ✨",
      price: 649,
      oldPrice: 970,
      discountPercent: 33,
      image: "/offers/hakim-skin-gold.jpg",
      description:
        "تنظيف عميق للبشرة بجهاز الهيدرافيشال + ماسك الذهب عيار 24 لتفتيح وإشراقة فورية + واكس وجه لطيف.",
      features: JSON.stringify([
        "جلسة هيدرافيشال 9 مراحل لتنظيف المسام",
        "ماسك الذهب والهيالورونيك للنضارة",
        "واكس وجه وحواجب بالشمع الطبي المهدئ",
      ]),
      branchId: hakimBranch.id,
      sortOrder: 2,
    },
    {
      titleAr: "يوم السبا والاستجمام الحريمي (حمام مغربي + سويت + مساج + جاكوزي)",
      badge: "سبا ملكي 🧖‍♀️",
      price: 1299,
      oldPrice: 1950,
      discountPercent: 33,
      image: "/offers/hakim-spa-package.jpg",
      description:
        "يوم كامل من الهدوء والرفاهية: حمام مغربي ملكي بالصابون البلدي + سويت ناعم + مساج استرخائي باللافندر + جلسة جاكوزي.",
      features: JSON.stringify([
        "الحمام المغربي الملكي بالأعشاب والليفة",
        "سويت ناعم كامل للجسم بالعسل",
        "مساج استرخائي وجاكوزي الورود",
      ]),
      branchId: hakimBranch.id,
      sortOrder: 3,
    },
    {
      titleAr: "باقة عروسة حكيم الملكية الشاملة (تجهيز ليلة العمر VIP)",
      badge: "عرض العروسة 👰",
      price: 2650,
      oldPrice: 3800,
      discountPercent: 30,
      image: "/offers/hakim-bridal-vip.jpg",
      description:
        "التجهيز المثالي لكل عروسة في حدائق القبة: حمام مغربي ملكي + سويت كامل + هيدرافيشال ذهب + باديكير وأظافر + ميكاب وتصفيف ليلة العمر.",
      features: JSON.stringify([
        "حمام مغربي ملكي + جاكوزي + سويت كامل",
        "جلسة هيدرافيشال وماسك الذهب للبشرة",
        "أظافر أكريليك أو جِل + باديكير سبا بالبارافين",
        "بروفة وميكاب وتسريحة العروسة VIP",
      ]),
      branchId: hakimBranch.id,
      sortOrder: 4,
    },
  ];

  for (const o of offers) {
    await prisma.offer.create({ data: o });
  }
  console.log("✅ 4 Original Hakim Beauty Offers seeded!");

  // 8. Ladies Retail Beauty Products & Salon Consumables
  const products = [
    {
      nameAr: "سيروم الأرجان والكافيار لحماية ولمعان الشعر (Hakim Silk Serum)",
      category: "STYLING",
      price: 280,
      costPrice: 140,
      stockQty: 35,
      centralStockQty: 60,
      minStockAlert: 10,
      barcode: "HKM-100101",
      usageType: "RETAIL",
      unit: "BOTTLE",
      branchId: hakimBranch.id,
      image: "/services/hakim/ladies-hair-styling.jpg",
    },
    {
      nameAr: "كريم الكولاجين وفيتامين سي لتفتيح وترطيب البشرة",
      category: "SKIN_CARE",
      price: 320,
      costPrice: 160,
      stockQty: 30,
      centralStockQty: 50,
      minStockAlert: 8,
      barcode: "HKM-100102",
      usageType: "RETAIL",
      unit: "PIECE",
      branchId: hakimBranch.id,
      image: "/services/hakim/ladies-facial-gold.jpg",
    },
    {
      nameAr: "معطر جسم فاخر بالمسك والزهور البيضاء (Hakim Body Mist)",
      category: "PERFUMES",
      price: 390,
      costPrice: 190,
      stockQty: 25,
      centralStockQty: 40,
      minStockAlert: 6,
      barcode: "HKM-100103",
      usageType: "RETAIL",
      unit: "BOTTLE",
      branchId: hakimBranch.id,
      image: "/hakim-logo.jpg",
    },
    {
      nameAr: "طقم فوط وأغطية سبا وبشرة معقم للاستخدام الواحد",
      category: "CONSUMABLES",
      price: 15,
      costPrice: 5,
      stockQty: 400,
      centralStockQty: 2000,
      minStockAlert: 30,
      barcode: "HKM-KIT-01",
      usageType: "CONSUMABLE",
      unit: "PIECE",
      estimatedUsesPerUnit: 1,
      branchId: hakimBranch.id,
      image: "/services/hakim/ladies-moroccan-bath.jpg",
    },
    {
      nameAr: "مبرد وقصافة أظافر معقمة للاستخدام الفردي (Single-Use Nail Kit)",
      category: "CONSUMABLES",
      price: 20,
      costPrice: 8,
      stockQty: 250,
      centralStockQty: 600,
      minStockAlert: 25,
      barcode: "HKM-NAIL-01",
      usageType: "CONSUMABLE",
      unit: "PIECE",
      estimatedUsesPerUnit: 1,
      branchId: hakimBranch.id,
      image: "/services/hakim/ladies-pedicure.jpg",
    },
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }
  console.log("✅ 5 Ladies Beauty Products & Consumables seeded!");

  console.log("🎉 BEAUTY SALON HAKIM (Hadayek El Kobba) DATABASE SEEDING COMPLETED!");
}

seed()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
