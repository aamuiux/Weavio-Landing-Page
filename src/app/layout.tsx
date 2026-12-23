import type { Metadata, Viewport } from "next";
import { Anek_Bangla, Schibsted_Grotesk, Martian_Mono } from "next/font/google";
import "./globals.css";

// one Bangla family for headings and text: Anek Bangla, a modern variable sans
const bangla = Anek_Bangla({ subsets: ["bengali"], variable: "--nf-bangla", display: "swap" });
const latin = Schibsted_Grotesk({ subsets: ["latin"], variable: "--nf-latin", display: "swap" });
const mono = Martian_Mono({ subsets: ["latin"], variable: "--nf-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Weavio | গার্মেন্টস ও টেক্সটাইল শিল্পের জন্য ERP",
  description:
    "বাংলাদেশের গার্মেন্টস ও টেক্সটাইল শিল্পের জন্য তৈরি সহজ ও কাস্টমাইজযোগ্য ERP। মার্চেন্ডাইজিং, প্রোডাকশন, কমার্শিয়াল, HR ও পে-রোল এক জায়গায়। সম্পূর্ণ ERP শুরু ৳১২,০০০ / মাস।",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#051d54" };

// Runs before first paint so an English visitor never sees Bangla flash first.
const langBoot = `try{var l=localStorage.getItem('weavio-lang');if(l==='en'||l==='bn'){document.documentElement.dataset.lang=l;document.documentElement.lang=l;}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="bn"
      data-lang="bn"
      className={`${bangla.variable} ${latin.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBoot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
