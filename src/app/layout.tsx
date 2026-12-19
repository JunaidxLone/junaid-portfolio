import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { personalInfo } from "@/data/portfolio";
import "./globals.css";

const geist = localFont({
  src: "./geist-latin.woff2",
  weight: "100 900",
  display: "swap"
});

const title = personalInfo.name + " — " + personalInfo.headline;
const description = "Junaid Lone’s work in financial crime and banking in Manchester, with projects and writing on data quality, Python and archaeogenetics.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.junaidlone.co.uk"),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", locale: "en_GB" }
};

export const viewport: Viewport = { themeColor: "#0e172b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className={geist.className}>
        <a href="#content" className="skip">Skip to experience</a>
        {children}
      </body>
    </html>
  );
}
