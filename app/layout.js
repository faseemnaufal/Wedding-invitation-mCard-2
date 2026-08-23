import { Cormorant_Garamond, Great_Vibes, Inter } from "next/font/google";
import "./globals.css";
import { weddingData } from "@/data/wedding";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-script",
  weight: ["400"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: `${weddingData.bride.name} & ${weddingData.groom.name} | Wedding Invitation`,
  description: `Join us in celebrating the wedding of ${weddingData.bride.name} and ${weddingData.groom.name} on ${weddingData.wedding.date}.`,
  openGraph: {
    title: `${weddingData.bride.name} & ${weddingData.groom.name} | Wedding Invitation`,
    description: `Join us in celebrating the wedding of ${weddingData.bride.name} and ${weddingData.groom.name}.`,
    images: [weddingData.media.mainPhoto],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${greatVibes.variable} ${inter.variable} antialiased`}
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {children}
      </body>
    </html>
  );
}
