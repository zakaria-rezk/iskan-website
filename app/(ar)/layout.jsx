import "../globals.css";
import { fontClass } from "../../components/fonts";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import RevealInit from "../../components/RevealInit";
import { t } from "../../data/site";

export const metadata = {
  title: {
    default: "iSKAN للتطوير العقاري | مشروعات سكنية في الغردقة",
    template: "%s | iSKAN",
  },
  description:
    "iSKAN للتطوير العقاري في الغردقة: مشروع الأحياء ستار، نجمة الأحياء، ومشروع الإنتركونتيننتال. مساحات ومخططات وأسعار وخطة سداد ومواعيد تسليم معلنة.",
  metadataBase: new URL("https://iskan-website.vercel.app"),
  icons: { icon: "/brand/icon.png", apple: "/brand/apple-icon.png" },
  openGraph: {
    title: "iSKAN للتطوير العقاري",
    description: "مشروعات سكنية في الغردقة بأسعار وتسليمات معلنة.",
    images: ["/brand/og.jpg"],
    locale: "ar_EG",
    type: "website",
  },
};

export default function ArLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={fontClass}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){document.documentElement.classList.add('reveal')}}catch(e){}",
          }}
        />
        <Header locale="ar" t={t.ar} base="" />
        <main>{children}</main>
        <Footer t={t.ar} locale="ar" base="" />
        <RevealInit />
      </body>
    </html>
  );
}
