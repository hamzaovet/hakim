import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    let settings = await prisma.systemSettings.findFirst();
    if (!settings) {
      settings = await prisma.systemSettings.create({
        data: {
          id: "default-settings",
          salonNameAr: "بيوتي صالون حكيم للسيدات VIP - حدائق القبة",
          salonNameEn: "BEAUTY SALON HAKIM",
          logoUrl: "/hakim-logo.jpg",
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
    }
    return NextResponse.json({ success: true, settings });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const settings = await prisma.systemSettings.upsert({
      where: { id: "default-settings" },
      update: {
        ...(body.salonNameAr && { salonNameAr: body.salonNameAr }),
        ...(body.salonNameEn && { salonNameEn: body.salonNameEn }),
        ...(body.logoUrl && { logoUrl: body.logoUrl }),
        ...(body.systemLocked !== undefined && { systemLocked: Boolean(body.systemLocked) }),
        ...(body.lockMessage !== undefined && { lockMessage: body.lockMessage }),
        ...(body.hadayekPhone && { hadayekPhone: body.hadayekPhone }),
        ...(body.nasrCityPhone && { nasrCityPhone: body.nasrCityPhone }),
        ...(body.hotline && { hotline: body.hotline }),
        ...(body.whatsappNumber && { whatsappNumber: body.whatsappNumber }),
        ...(body.facebookUrl !== undefined && { facebookUrl: body.facebookUrl }),
        ...(body.instagramUrl !== undefined && { instagramUrl: body.instagramUrl }),
        ...(body.defaultOpenHour && { defaultOpenHour: body.defaultOpenHour }),
        ...(body.defaultCloseHour && { defaultCloseHour: body.defaultCloseHour }),
        ...(body.weeklyDayOff && { weeklyDayOff: body.weeklyDayOff }),
        ...(body.isDayOffEnabled !== undefined && { isDayOffEnabled: Boolean(body.isDayOffEnabled) }),
        ...(body.dayOffMessage && { dayOffMessage: body.dayOffMessage }),
        ...(body.bookingSlotInterval && { bookingSlotInterval: Number(body.bookingSlotInterval) }),
        ...(body.reminderMinutesBefore && { reminderMinutesBefore: Number(body.reminderMinutesBefore) }),
        ...(body.receiptFooterNotes && { receiptFooterNotes: body.receiptFooterNotes }),
      },
      create: {
        id: "default-settings",
        salonNameAr: body.salonNameAr || "بيوتي صالون حكيم للسيدات VIP - حدائق القبة",
        salonNameEn: body.salonNameEn || "BEAUTY SALON HAKIM",
        logoUrl: body.logoUrl || "/hakim-logo.jpg",
        systemLocked: Boolean(body.systemLocked),
        lockMessage: body.lockMessage || "النظام مغلق مؤقتاً لأعمال الصيانة والتطوير الدوري.",
        weeklyDayOff: body.weeklyDayOff || "NONE",
        isDayOffEnabled: body.isDayOffEnabled !== undefined ? Boolean(body.isDayOffEnabled) : false,
        dayOffMessage:
          body.dayOffMessage ||
          "عفواً، بيوتي صالون حكيم في عطلة أسبوعية اليوم — نتشرف بحجز موعدك في الأيام الأخرى 🌸",
        hotline: body.hotline || "01145899775",
        hadayekPhone: body.hadayekPhone || "01145899775",
        nasrCityPhone: body.nasrCityPhone || "01145899775",
        whatsappNumber: body.whatsappNumber || "01145899775",
        facebookUrl: body.facebookUrl || "https://www.facebook.com/p/Beauty-salon-Hakim-100047319985859/",
        instagramUrl: body.instagramUrl || "https://share.google/TjgjC0Uu23ByZY5Hz",
        defaultOpenHour: body.defaultOpenHour || "11:00 AM",
        defaultCloseHour: body.defaultCloseHour || "10:00 PM",
      },
    });

    return NextResponse.json({ success: true, settings });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
