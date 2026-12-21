import type { Metadata, Viewport } from "next";
import "@fontsource/cinzel/500.css";
import "@fontsource/cinzel/600.css";
import "@fontsource/cinzel/700.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/great-vibes/400.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#650D16",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://pawit-novi-wedding.vercel.app"
  ),
  title: "Undangan Pernikahan Pawit & Novi — Minggu, 14 Maret 2027",
  description:
    "Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri pernikahan Pawit & Novi pada Minggu, 14 Maret 2027.",
  openGraph: {
    title: "Undangan Pernikahan Pawit & Novi",
    description:
      "Minggu, 14 Maret 2027 — Merupakan suatu kehormatan apabila Anda berkenan hadir memberikan doa restu.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/gallery/galeri-3.jpg",
        width: 935,
        height: 1400,
        alt: "Undangan Pernikahan Pawit & Novi — Adat Palembang Aesan Gede",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Undangan Pernikahan Pawit & Novi",
    description: "Minggu, 14 Maret 2027 — Buka Undangan Digital",
    images: ["/images/gallery/galeri-3.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#43070D] text-[#43070D] antialiased selection:bg-[#D4AF65]/30">
        {children}
      </body>
    </html>
  );
}
