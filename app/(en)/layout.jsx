import "../globals.css";
import { fontClass } from "../../components/fonts";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import RevealInit from "../../components/RevealInit";
import { t } from "../../data/site";

export const metadata = {
  title: {
    default: "iSKAN Real Estate Development | Residential projects in Hurghada",
    template: "%s | iSKAN",
  },
  description:
    "iSKAN Real Estate Development in Hurghada: Ahya Star, Najmet El Ahya and the InterContinental project. Sizes, plans, prices, payment plans and delivery dates, published.",
  metadataBase: new URL("https://iskan-website.vercel.app"),
  icons: { icon: "/brand/icon.png", apple: "/brand/apple-icon.png" },
  openGraph: {
    title: "iSKAN Real Estate Development",
    description: "Residential projects in Hurghada with published prices and delivery dates.",
    images: ["/brand/og.jpg"],
    locale: "en_US",
    type: "website",
  },
};

export default function EnLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={fontClass}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){document.documentElement.classList.add('reveal')}}catch(e){}",
          }}
        />
        <Header locale="en" t={t.en} base="/en" />
        <main>{children}</main>
        <Footer t={t.en} locale="en" base="/en" />
        <RevealInit />
      </body>
    </html>
  );
}
