import type { Metadata } from "next";
import { Noto_Sans_Thai, Noto_Serif_Thai } from "next/font/google";
import "./globals.css";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import SocialContactBubbles from "./_components/SocialContactBubbles";
import { contactMethods } from "./site-data";

const notoSerifThai = Noto_Serif_Thai({
  subsets: ["latin", "thai"],
  display: "swap",
  variable: "--font-root",
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["latin", "thai"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "โชควาสนา | หินธรรมชาติคัดสรร",
  description: "หินประดับ หินจัดสวน และหินปูพื้นที่คัดสรรให้เหมาะกับพื้นที่ของคุณ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const lineUrl = contactMethods.find(({ id }) => id === "line")?.href;
  const facebookUrl = contactMethods.find(({ id }) => id === "facebook")?.href;

  return (
    <html
      lang="th"
      className={`${notoSerifThai.variable} ${notoSansThai.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <body>
        <main className="min-h-screen bg-canvas text-ink">
          <div className="sticky top-0 z-[60] border-b border-line bg-canvas/95 backdrop-blur-md">
            <Header />
          </div>
          {children}
          <Footer />
          <SocialContactBubbles lineUrl={lineUrl} facebookUrl={facebookUrl} />
        </main>
      </body>
    </html>
  );
}
