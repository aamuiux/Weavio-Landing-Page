import { Archivo, Manrope } from "next/font/google";

// v2 sets its own English faces, Archivo for titles and Manrope for body; Bangla (Anek) comes from the root layout.
const title = Archivo({ subsets: ["latin"], variable: "--nf-title", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--nf-body", display: "swap" });

// headings in Bangla mode use only the bold cut, so "ERP" and "Weavio" weigh the same as the Bangla beside them
const titleBold = Archivo({ subsets: ["latin"], weight: "700", variable: "--nf-title-bold", display: "swap" });

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className={`v2 ${title.variable} ${titleBold.variable} ${body.variable}`}>{children}</div>;
}
