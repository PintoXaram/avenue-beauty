import type { Metadata } from "next";
import { Cormorant_Garamond, Libre_Franklin, Italiana } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const libreFranklin = Libre_Franklin({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const italiana = Italiana({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Avenue Beauty Studio | Люксовая красота в Воронеже",
  description:
    "Премиальные уходы за лицом, наращивание ресниц, маникюр, макияж и брови в Воронеже. Испытайте роскошную красоту в архитектурной студии, созданной для вашего преображения.",
  keywords: [
    "студия красоты воронеж",
    "люксовый салон красоты",
    "уход за лицом воронеж",
    "ресницы воронеж",
    "маникюр воронеж",
    "визажист воронеж",
    "брови воронеж",
    "загар воронеж",
  ],
  openGraph: {
    title: "Avenue Beauty Studio | Люксовая красота в Воронеже",
    description:
      "Где красота встречает природу. Премиальные процедуры в атмосфере, созданной для преображения.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${libreFranklin.variable} ${italiana.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
