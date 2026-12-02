import type { Metadata, Viewport } from "next";
import "./globals.css";
import MobilePwaPrompt from "@/components/MobilePwaPrompt";

export const metadata: Metadata = {
  title: "بيوتي صالون حكيم للسيدات VIP | Beauty Salon Hakim - حدائق القبة",
  description:
    "بيوتي صالون حكيم للسيدات — قص وتصفيف الشعر، الصبغات والبروتين، العناية بالبشرة والأظافر والميكاب والحمام المغربي • 37 شارع الجراج، حدائق القبة، القاهرة",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "حكيم بيوتي",
  },
  icons: {
    icon: "/icon-192.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;800;900;1000&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#fffcfd] text-slate-900 antialiased selection:bg-rose-500 selection:text-white font-sans">
        {children}
        <MobilePwaPrompt />
      </body>
    </html>
  );
}
