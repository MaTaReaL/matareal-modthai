import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_CONFIG } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { AdminBar } from "@/components/AdminBar";
import { SiteThemeProvider } from "@/components/ThemeProvider";
import { FestiveSnowfall } from "@/components/FestiveSnowfall";
import { FloatingMusicPlayer } from "@/components/FloatingMusicPlayer";
import { DeveloperChatDrawer } from "@/components/DeveloperChatDrawer";
import { Dock } from "@/components/reactbits/Dock";
import ClickSpark from "@/components/reactbits/ClickSpark";
import { SiteAnalyticsTracker } from "@/components/SiteAnalyticsTracker";
import { SoundLabProvider } from "@/components/SoundLabProvider";
import { UserAuthProvider } from "@/components/UserAuthProvider";
import { getMusicPlaylistSettings, getSiteThemeSettings } from "@/lib/store";
import { resolveThemeState } from "@/lib/theme";
import { isGoogleAuthConfigured } from "@/lib/userAuth";
import "./globals.css";

const ibmThai = localFont({
  src: [
    { path: "./fonts/IBMPlexSansThai-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IBMPlexSansThai-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/IBMPlexSansThai-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/IBMPlexSansThai-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-ibm-thai",
  display: "swap",
});

const anuphan = localFont({
  src: [
    { path: "./fonts/Anuphan-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Anuphan-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Anuphan-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-anuphan",
  display: "swap",
});

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-Latin.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#05060b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.nameTh} (${SITE_CONFIG.nameEn}) — ศูนย์รวมม็อดแปลภาษาไทยคุณภาพสูง`,
    template: `%s | ${SITE_CONFIG.nameTh}`,
  },
  description: SITE_CONFIG.descriptionTh,
  keywords: [
    "MaTaReaL ม็อดไทย",
    "MaTaReaL ModThai",
    "ม็อดภาษาไทย",
    "ม็อดแปลไทย Steam",
    "ม็อดภาษาไทย Xbox Game Pass",
    "Hela: of Mice & Magic ม็อดไทย",
    "Hela ม็อดภาษาไทย",
    "ดาวน์โหลดม็อดแปลภาษาไทย",
  ],
  authors: [{ name: SITE_CONFIG.authorName, url: SITE_CONFIG.nexusProfileUrl }],
  creator: SITE_CONFIG.authorName,
  publisher: SITE_CONFIG.nameTh,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/brand/favicon-48.png?v=2", sizes: "48x48", type: "image/png" },
      { url: "/brand/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { url: "/brand/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
    ],
    apple: "/brand/icon-192.png?v=2",
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: SITE_CONFIG.siteUrl,
    siteName: `${SITE_CONFIG.nameTh} (${SITE_CONFIG.nameEn})`,
    title: `${SITE_CONFIG.nameTh} — คลังม็อดภาษาไทย แจกฟรี 100%`,
    description: SITE_CONFIG.descriptionTh,
    images: [
      {
        url: "/brand/og-site.jpg?v=3",
        width: 1200,
        height: 630,
        alt: "MaTaReaL ม็อดไทย — คลังม็อดภาษาไทย แจกฟรี 100%",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.nameTh} (${SITE_CONFIG.nameEn})`,
    description: SITE_CONFIG.descriptionTh,
    images: ["/brand/og-site.jpg?v=3"],
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [themeSettings, musicSettings] = await Promise.all([
    getSiteThemeSettings(),
    getMusicPlaylistSettings(),
  ]);
  const initialTheme = resolveThemeState(themeSettings);

  return (
    <html
      lang="th"
      data-theme={initialTheme.activeTheme}
      className={`${ibmThai.variable} ${anuphan.variable} ${jakarta.variable} dark`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen flex flex-col text-[#F5F5F7] selection:bg-[#0070D1]/40 selection:text-white antialiased"
        suppressHydrationWarning
      >
        <SiteThemeProvider initialResolved={initialTheme}>
          <UserAuthProvider configured={isGoogleAuthConfigured()}>
            <ClickSpark
              sparkColor={["#69beff", "#a78bfa", "#ffffff"]}
              sparkSize={10}
              sparkRadius={22}
              sparkCount={8}
              duration={420}
              ring
              glow={0.8}
              className="min-h-screen flex flex-col w-full"
            >
              <AmbientBackdrop />
              <FestiveSnowfall />
              <SoundLabProvider />
              <SiteAnalyticsTracker />
              <AdminBar />
              <Navbar />
              <main className="flex-1 relative z-10">{children}</main>
              <Footer />
              <Dock />
              <DeveloperChatDrawer />
              <FloatingMusicPlayer initialSettings={musicSettings} headless />
            </ClickSpark>
          </UserAuthProvider>
        </SiteThemeProvider>
      </body>
    </html>
  );
}
