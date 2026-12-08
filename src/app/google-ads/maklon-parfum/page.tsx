import { Metadata } from "next";
import ParfumGoogleAdsClient from "./ParfumGoogleAdsClient";

export const metadata: Metadata = {
  title: "Maklon Parfum Custom Formula & Signature Scent | Dreamlab",
  description: "Wujudkan brand parfum dengan custom formula dan signature scent bersama Dreamlab. Didampingi dari formulasi, legalitas, produksi hingga pemasaran.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Maklon Parfum Custom Formula & Signature Scent | Dreamlab",
    description: "Wujudkan brand parfum dengan custom formula dan signature scent bersama Dreamlab. Didampingi dari formulasi, legalitas, produksi hingga pemasaran.",
    images: [{ url: "https://dreamlab.id/new%20asset/background-visual-hero-section/parfum.webp" }],
    type: "website",
    locale: "id_ID",
    siteName: "Dreamlab",
  },
  alternates: {
    canonical: "https://dreamlab.id/google-ads/maklon-parfum/",
  },
};

export default function GoogleAdsMaklonParfum() {
  return <ParfumGoogleAdsClient />;
}
