import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { SplashScreen } from "@/components/splash-screen";

export const metadata: Metadata = {
  title: "GoMoney",
  description: "GoMoney · plataforma privada",
  robots: { index: false, follow: false },
  appleWebApp: { capable: true, title: "GoMoney", statusBarStyle: "black-translucent" },
  icons: { icon: [{ url: "/favicon-48.png?v=crypto", sizes: "48x48", type: "image/png" }, { url: "/icon-192.png?v=crypto", sizes: "192x192", type: "image/png" }], apple: "/apple-touch-icon.png?v=crypto" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#040705",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}
