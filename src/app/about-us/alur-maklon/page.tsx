import { Metadata } from "next";
import { alurMaklonData } from "@/data/alur-maklon";
import AlurHero from "@/components/AlurHero";
import OneStopSection from "@/components/OneStopSection";
import CenteredTitle from "@/components/CenteredTitle";
import AlurInfographic from "@/components/AlurInfographic";
import AlurFAQ from "@/components/AlurFAQ";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Alur Maklon Kosmetik & Skincare BPOM | Dreamlab Indonesia",
  description: "Pelajari 6 tahapan alur maklon kosmetik, skincare, dan parfum di Dreamlab Indonesia: konsultasi, sampel custom formula, legalitas BPOM & Halal, hingga produksi CPKB Grade A.",
  alternates: {
    canonical: "https://dreamlab.id/about-us/alur-maklon/",
  },
  openGraph: {
    title: "Alur Maklon Kosmetik & Skincare BPOM | Dreamlab Indonesia",
    description: "Panduan lengkap alur maklon one-stop di Dreamlab Indonesia dari konsep, sampel custom, BPOM & Halal, hingga siap jual dalam 3 bulan.",
    url: "https://dreamlab.id/about-us/alur-maklon/",
    siteName: "Dreamlab",
    locale: "id_ID",
    type: "website",
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

export default function AlurMaklonPage() {
  const { hero, wujudkan, oneStop, infographic, faqs } = alurMaklonData;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Alur Maklon Kosmetik & Skincare di Dreamlab Indonesia",
    description: "Proses one-stop maklon kosmetik dari ide hingga produk siap jual dalam waktu sekitar 3 bulan.",
    totalTime: "P3M",
    step: [
      { "@type": "HowToStep", position: 1, name: "Konsultasi Konsep & Ide Produk", text: "Diskusi gratis konsep brand, target market, dan estimasi HPP bersama tim Dreamlab." },
      { "@type": "HowToStep", position: 2, name: "Pembuatan Sampel Formula", text: "Pengembangan R&D eksklusif (1 Client = 1 Custom Formula) dengan waktu 7-14 hari kerja." },
      { "@type": "HowToStep", position: 3, name: "Desain Logo, Kemasan & Marketing Kit", text: "Gratis desain logo dan kemasan serta dukungan marketing kit brand." },
      { "@type": "HowToStep", position: 4, name: "Pendaftaran Legalitas", text: "Pengurusan HKI merek, Notifikasi BPOM, Sertifikasi Halal, dan uji laboratorium tambahan bila diperlukan." },
      { "@type": "HowToStep", position: 5, name: "Produksi Massal & Quality Control", text: "Produksi di fasilitas pabrik bersertifikat CPKB Grade A dengan QC ketat." },
      { "@type": "HowToStep", position: 6, name: "Pengiriman Produk Jadi", text: "Pengiriman aman produk kosmetik siap edar ke seluruh Indonesia." },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={faqSchema} />
      <JsonLd data={howToSchema} />
      {/* 1. HERO SECTION */}
      <AlurHero 
        title={hero.title}
        description={hero.description}
        image={hero.image}
        marquee={hero.marquee}
      />

      {/* 2. SECTION TITLE (WUJUDKAN BRAND...) */}
      <CenteredTitle 
        title={wujudkan.title}
        subtitle={wujudkan.subtitle}
        className="py-24 md:py-36"
      />

      {/* 3. ONE STOP SECTION */}
      <OneStopSection 
        title={oneStop.title}
        subtitle={oneStop.subtitle}
        description={oneStop.description}
        image={oneStop.image}
        cta={oneStop.cta}
        ctaLink={oneStop.ctaLink}
      />

      {/* 4. SECTION TITLE (PROSES MAKLON) */}
      <CenteredTitle 
        title="PROSES MAKLON"
        subtitle="Tahapan praktis dan mudah untuk brand kosmetik anda"
        className="pt-0 pb-12"
        light={false}
      />

      {/* 5. INFOGRAPHIC SECTION */}
      <AlurInfographic 
        image={infographic.image}
        alt={infographic.alt || "Alur Praktis Maklon"}
      />

      {/* 6. FAQ SECTION */}
      <AlurFAQ 
        title={faqs.title}
        items={faqs.items}
      />
    </div>
  );
}
