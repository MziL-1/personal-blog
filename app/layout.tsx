import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const baseUrl = "https://your-domain.com"; // 替换为你的域名

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Blog - 技术思考与分享",
    template: "%s | Blog",
  },
  description: "一个极简高级感的个人博客，分享技术见解与项目作品。",
  keywords: ["前端", "React", "Next.js", "TypeScript", "技术博客", "编程"],
  authors: [{ name: "林逸晨", url: baseUrl }],
  creator: "林逸晨",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: baseUrl,
    siteName: "Blog",
    title: "Blog - 技术思考与分享",
    description: "一个极简高级感的个人博客，分享技术见解与项目作品。",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog - 技术思考与分享",
    description: "一个极简高级感的个人博客，分享技术见解与项目作品。",
    creator: "@your_twitter",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
