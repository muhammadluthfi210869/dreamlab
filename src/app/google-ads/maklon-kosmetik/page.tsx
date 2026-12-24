"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import { getProductDataV2 } from "@/data/products-v2";
import SubCategoryGrid from "@/components/ProductPageV2/SubCategoryGrid";
import { homepageData } from "@/data/homepage";
import { aboutData } from "@/data/about-us";
import { TrendingUp, PackageCheck, ArrowRight } from "lucide-react";
import { AdsCredibilitySection } from "@/components/landing-pages/AdsCredibilitySection";
import { LeadQualificationModal } from "@/components/LeadQualificationModal";
import { trackLeadEvent } from "@/lib/lead-analytics";

// Dynamically import homepage blocks
const LogoScroll = dynamic(() => import("@/components/LogoScroll"), { 
  ssr: true,
  loading: () => <div className="py-20 bg-[#FAF9F6]" />
});

const premiumEase = [0.16, 1, 0.3, 1] as any;

const skincareBg = "#EADBC8";
const skincareVivid = "#CFB185";

export default function MaklonSkincareAdsLP() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [extraWaText, setExtraWaText] = useState<string | undefined>(undefined);
  const skincareData = getProductDataV2("skincare");

  const openQualification = (location: string, note?: string) => {
    trackLeadEvent("consultation_cta_clicked", {
      source: "google-kosmetik",
      channel: "google-ads",
      category: "Skincare",
      location,
    });
    setExtraWaText(note);
    setIsModalOpen(true);
  };

  return (
    <div className="landing-page-ads min-h-screen bg-[#FAF9F6] text-brand-black font-sans selection:bg-brand-orange selection:text-white">

      {/* 1. HERO SECTION (Homepage Layout Style) */}
      <section className="relative w-full min-h-screen overflow-hidden flex items-center pt-24 lg:pt-0 bg-[#FAF9F6]">
        {/* Background Visual Image (Full Screen) */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <Image
            src="/new asset/landing page/skincare.webp"
            alt="Dreamlab Indonesia Premium Skincare Hero Visual"
            fill
            priority
            fetchPriority="high"
            decoding="sync"
            className="object-cover object-[82%_center] md:object-center"
            sizes="100vw"
          />
          {/* Gradient overlay to blend background image and keep text readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/95 via-[#FAF9F6]/80 to-[#FAF9F6]/15 md:from-[#FAF9F6]/92 md:via-[#FAF9F6]/65 md:to-transparent" />
        </div>

        <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-brand-orange/[0.02] blur-[120px] rounded-full pointer-events-none z-10" />

        <div className="container-custom relative z-20 w-full py-16 md:py-24 lg:py-32 flex items-center">
          <div className="max-w-xl md:max-w-2xl lg:max-w-3xl text-left space-y-6 md:space-y-8">

            <div className="hero-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-brand-orange/5 border border-brand-orange/15 rounded-full backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                <span className="text-[10px] md:text-xs font-bold tracking-widest text-brand-orange uppercase font-onest">
                  Dreamlab #JUARAFORMULA
                </span>
              </div>
            </div>

            <h1 className="hero-fade-in space-y-1.5 md:space-y-2 lg:space-y-3" style={{ animationDelay: "0.35s" }}>
              <span className="block text-brand-orange text-[36px] sm:text-[48px] md:text-[62px] lg:text-[72px] xl:text-[80px] font-black leading-[1.05] tracking-tight max-w-[740px] uppercase font-display md:whitespace-nowrap">
                Maklon Kosmetik
              </span>
              <span className="block text-brand-black text-[36px] sm:text-[48px] md:text-[62px] lg:text-[72px] xl:text-[80px] font-black leading-[1.05] tracking-tight max-w-[740px] uppercase font-display md:whitespace-nowrap">
                <span className="text-brand-orange italic">Custom</span> Formula
              </span>
            </h1>

            <div className="hero-fade-in" style={{ animationDelay: "0.5s" }}>
              <p className="text-neutral-500 text-sm md:text-base leading-relaxed max-w-xl font-bold font-sans uppercase tracking-wider">
                Juaranya formula, untuk brand yang berkelas.
              </p>
            </div>

            <div className="hero-fade-in" style={{ animationDelay: "0.65s" }}>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openQualification("hero")}
                  className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-brand-orange hover:bg-brand-black text-white font-extrabold py-4 px-8 rounded-full transition-all duration-300 shadow-[0_15px_30px_rgba(243,146,0,0.2)] hover:-translate-y-1 text-xs md:text-sm cursor-pointer"
                >
                  {/* WhatsApp SVG Icon */}
                  <svg className="w-5.5 h-5.5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.019-5.117-2.875-6.976C16.592 1.899 14.116.88 11.986.88 6.548.88 2.122 5.3 2.119 10.74c-.002 1.706.452 3.37 1.312 4.848l-.994 3.629 3.73-.973zm11.366-6.726c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                  </svg>
                  <span>KONSULTASI FORMULA GRATIS</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        <style>{`
          .hero-fade-in {
            opacity: 0;
            animation: heroFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          @keyframes heroFadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>

      {/* 2. SECTION 2: PRODUCT CATALOG / PRODUCT GRID */}
      {skincareData && skincareData.subCategories && (
        <SubCategoryGrid 
          subCategories={skincareData.subCategories} 
          categorySlug={skincareData.slug} 
          categoryName={skincareData.name}
          onSubCategoryClick={(sub) =>
            openQualification(`catalog-${sub.slug}`, `Kategori Diminati: ${sub.name}`)
          }
        />
      )}

      {/* 2.5. SECTION 2.5: R&D DETAILS & MOQ SECTION (Visual DNA Aligned) */}
      <section className="py-12 md:py-16 bg-[#FAF9F6] relative z-10">
        <div className="container-custom space-y-8 md:space-y-12">
          
          {/* Card 1: 1 KLIEN 1 FORMULA (Premium brand blue card) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: premiumEase }}
            className="bg-[#112b3e] border border-white/5 rounded-[32px] p-6 sm:p-8 lg:p-12 text-white shadow-xl relative overflow-hidden bg-gradient-to-br from-[#112b3e] via-[#112b3e] to-[#163a54] hover:border-brand-orange/20 transition-all duration-500"
          >
            {/* Glowing background shapes for premium look */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#0F67FF]/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
              
              {/* Left Column: Image with rounded corners */}
              <div className="lg:col-span-5 relative aspect-square w-full rounded-[24px] overflow-hidden shadow-2xl border border-white/5 group">
                <Image
                  src="/new asset/landing page/maklon_kosmetik.webp"
                  alt="Dreamlab Skincare Lab R&D Setup"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
              </div>

              {/* Right Column: Copywriting & description */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-4">
                  <h2 className="text-3xl sm:text-[38px] lg:text-[44px] font-black uppercase leading-[1.08] tracking-tight font-display text-brand-orange">
                    1 KLIEN<br />
                    1 FORMULA
                  </h2>
                  
                  {/* Clean Visual Anchor Line */}
                  <div className="w-20 h-1 bg-brand-orange rounded-full my-5" />

                  <p className="text-neutral-200 text-sm md:text-base lg:text-lg font-medium font-sans leading-relaxed tracking-wide">
                    Bukan formula pasaran. Setiap brand mendapatkan formula yang dikembangkan khusus sesuai target market dan positioning bisnisnya.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: 3 Bulan & MOQ Fleksibel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: premiumEase }}
            className="bg-white rounded-[32px] p-6 sm:p-8 lg:p-12 border border-neutral-100 shadow-md w-full"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
              
              {/* Left Column: Dari 0 Sampai Siap Jual */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row items-center gap-6 pb-8 lg:pb-0 lg:pr-12">
                {/* Custom Circular Stopwatch Graphic */}
                <div className="relative w-36 h-36 flex-shrink-0 flex items-center justify-center">
                  <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="44" stroke="#FAF9F6" strokeWidth="8" fill="none" />
                    <circle cx="50" cy="50" r="44" stroke="#f39200" strokeWidth="8" fill="none" strokeDasharray="276" strokeDashoffset="90" strokeLinecap="round" />
                  </svg>
                  <div className="absolute top-1 w-1.5 h-3.5 bg-[#11253c] rounded-full" />
                  <div className="absolute right-1 w-3.5 h-1.5 bg-[#11253c] rounded-full" />
                  <div className="absolute left-1 w-3.5 h-1.5 bg-[#11253c] rounded-full" />
                  <div className="absolute bottom-1 w-1.5 h-3.5 bg-[#11253c] rounded-full" />
                  <span className="text-6xl font-black text-brand-orange font-display select-none">3</span>
                </div>

                <div className="space-y-3 text-center sm:text-left">
                  <h3 className="text-xl md:text-2xl font-black text-brand-black uppercase leading-tight font-display">
                    DARI 0<br />
                    SAMPAI SIAP<br />
                    JUAL
                  </h3>
                  <p className="text-brand-orange font-bold font-sans text-sm md:text-base">
                    Hanya 3 Bulan!
                  </p>
                  
                  {/* Cosmetic Jar Badge */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand-orange/10 rounded-full">
                    <svg className="w-4 h-4 text-brand-orange" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 9h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Z" />
                      <path d="M2 5h20v4H2z" />
                    </svg>
                    <span className="text-[10px] font-extrabold tracking-wider text-brand-orange font-onest">
                      KOSMETIK
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: MOQ Fleksibel */}
              <div className="lg:col-span-7 flex flex-col sm:flex-row items-center gap-6 pt-8 lg:pt-0 lg:pl-12 border-t lg:border-t-0 lg:border-l border-neutral-100 w-full">
                <div className="flex-1 space-y-4 text-center sm:text-left">
                  <div className="flex items-center gap-4 justify-center sm:justify-start">
                    <div className="w-12 h-12 rounded-full bg-[#11253c] text-white flex items-center justify-center">
                      <PackageCheck className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-black text-[#11253c] uppercase leading-none font-display">
                        MOQ
                      </h3>
                      <h3 className="text-lg font-black text-brand-orange uppercase leading-none font-display mt-0.5">
                        FLEKSIBEL
                      </h3>
                    </div>
                  </div>

                  <p className="text-neutral-500 text-sm md:text-base font-semibold leading-relaxed max-w-sm">
                    Mulai brand kosmetik-mu tanpa ribet stok besar.
                  </p>

                  <div className="pt-2 flex flex-col items-center sm:items-start gap-2">
                    <button
                      type="button"
                      onClick={() => openQualification("moq")}
                      className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-brand-orange hover:bg-brand-black text-white font-extrabold py-3.5 px-8 rounded-full transition-all duration-300 shadow-[0_12px_24px_rgba(243,146,0,0.15)] hover:-translate-y-0.5 text-xs uppercase cursor-pointer"
                    >
                      {/* WhatsApp Icon */}
                      <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      <span>KONSULTASI GRATIS</span>
                    </button>
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mt-1.5">
                      Wujudkan Kosmetik Signature Brand Anda Sekarang!
                    </span>
                  </div>
                </div>

                {/* AI Generated Mockup Image in MOQ section */}
                <div className="relative w-40 h-40 rounded-2xl overflow-hidden shrink-0 hidden sm:block shadow-md border border-neutral-100">
                  <Image
                    src="/new asset/landing page/skincare_moq_mockup.webp"
                    alt="YOUR BRAND cosmetics mockup"
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. 5 LANGKAH MUDAH */}
      <section className="bg-white py-16 md:py-24 border-t border-neutral-100">
        <div className="container-custom px-4">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[10px] md:text-[11px] font-black tracking-[0.25em] text-[#FF8A00] uppercase font-onest mb-3 block">
              ALUR PENGEMBANGAN
            </span>
            <h2 className="text-3xl md:text-[40px] font-black text-brand-black tracking-tight leading-[1.1] uppercase font-display mb-4">
              5 LANGKAH MUDAH<br />
              <span className="text-[#2F6BFF]">WUJUDKAN BRAND KOSMETIK ANDA</span>
            </h2>
            <p className="text-sm md:text-base text-neutral-500 max-w-2xl mx-auto">
              Dari ide hingga siap masuk market, setiap tahap didampingi bersama Dreamlab.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-100 shadow-[0_12px_28px_rgba(0,0,0,0.12)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.22)] border border-neutral-200/80 transition-all duration-400 hover:-translate-y-1">
              <Image src="/assets/maklon-parfum/consultation.webp" alt="Konsultasi" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/95 via-[#0F1E36]/60 via-45% to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-6 text-white drop-shadow-md">
                <span className="text-xs font-black tracking-widest text-[#FF8A00] mb-2 block font-onest drop-shadow">STEP 01</span>
                <h3 className="text-lg font-black uppercase tracking-wide mb-2 leading-tight font-display text-white !text-white drop-shadow" style={{ color: "#ffffff", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>KONSULTASI BRAND & TARGET MARKET</h3>
                <p className="text-[13px] text-white/95 leading-relaxed font-medium drop-shadow-sm" style={{ color: "rgba(255,255,255,0.95)" }}>Diskusikan konsep produk, target market, positioning, dan kebutuhan brand Anda.</p>
              </div>
            </div>
            
            <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-100 shadow-[0_12px_28px_rgba(0,0,0,0.12)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.22)] border border-neutral-200/80 transition-all duration-400 hover:-translate-y-1">
              <Image src="/assets/maklon-parfum/sample.webp" alt="Formula & Sample" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/95 via-[#0F1E36]/60 via-45% to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-6 text-white drop-shadow-md">
                <span className="text-xs font-black tracking-widest text-[#FF8A00] mb-2 block font-onest drop-shadow">STEP 02</span>
                <h3 className="text-lg font-black uppercase tracking-wide mb-2 leading-tight font-display text-white !text-white drop-shadow" style={{ color: "#ffffff", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>CUSTOM FORMULA & SAMPLE</h3>
                <p className="text-[13px] text-white/95 leading-relaxed font-medium drop-shadow-sm" style={{ color: "rgba(255,255,255,0.95)" }}>Tim R&D mengembangkan formula dan sample sesuai brief serta karakter produk yang ingin dibangun.</p>
              </div>
            </div>

            <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-100 shadow-[0_12px_28px_rgba(0,0,0,0.12)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.22)] border border-neutral-200/80 transition-all duration-400 hover:-translate-y-1">
              <Image src="/assets/maklon-parfum/legal-design.webp" alt="Legalitas & Desain" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/95 via-[#0F1E36]/60 via-45% to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-6 text-white drop-shadow-md">
                <span className="text-xs font-black tracking-widest text-[#FF8A00] mb-2 block font-onest drop-shadow">STEP 03</span>
                <h3 className="text-lg font-black uppercase tracking-wide mb-2 leading-tight font-display text-white !text-white drop-shadow" style={{ color: "#ffffff", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>LEGALITAS & DESAIN</h3>
                <p className="text-[13px] text-white/95 leading-relaxed font-medium drop-shadow-sm" style={{ color: "rgba(255,255,255,0.95)" }}>Setelah formula disetujui, proses dilanjutkan ke legalitas dan pengembangan desain kemasan.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:px-24 md:px-12">
            <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[16/9] bg-neutral-100 shadow-[0_12px_28px_rgba(0,0,0,0.12)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.22)] border border-neutral-200/80 transition-all duration-400 hover:-translate-y-1">
              <Image src="/assets/maklon-parfum/production.webp" alt="Produksi" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/95 via-[#0F1E36]/60 via-45% to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-6 text-white drop-shadow-md">
                <span className="text-xs font-black tracking-widest text-[#FF8A00] mb-2 block font-onest drop-shadow">STEP 04</span>
                <h3 className="text-lg font-black uppercase tracking-wide mb-2 leading-tight font-display text-white !text-white drop-shadow" style={{ color: "#ffffff", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>PRODUKSI & QUALITY CONTROL</h3>
                <p className="text-[13px] text-white/95 leading-relaxed font-medium drop-shadow-sm" style={{ color: "rgba(255,255,255,0.95)" }}>Produk masuk tahap produksi dan melewati proses quality control sesuai standar fasilitas Dreamlab.</p>
              </div>
            </div>

            <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[16/9] bg-neutral-100 shadow-[0_12px_28px_rgba(0,0,0,0.12)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.22)] border border-neutral-200/80 transition-all duration-400 hover:-translate-y-1">
              <Image src="/assets/maklon-parfum/delivery.webp" alt="Launching" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/95 via-[#0F1E36]/60 via-45% to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-6 text-white drop-shadow-md">
                <span className="text-xs font-black tracking-widest text-[#FF8A00] mb-2 block font-onest drop-shadow">STEP 05</span>
                <h3 className="text-lg font-black uppercase tracking-wide mb-2 leading-tight font-display text-white !text-white drop-shadow" style={{ color: "#ffffff", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>SIAP LAUNCHING</h3>
                <p className="text-[13px] text-white/95 leading-relaxed font-medium drop-shadow-sm" style={{ color: "rgba(255,255,255,0.95)" }}>Produk yang selesai diproduksi dipersiapkan untuk pengiriman dan siap masuk ke tahap pemasaran.</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12 md:mt-16">
            <button type="button" onClick={() => openQualification("process")} className="inline-flex items-center gap-2 px-10 py-5 bg-[#FF8A00] text-white rounded-full font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-[#D97700] hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-[#FF8A00]/25 cursor-pointer">
              KONSULTASI BRAND ANDA <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. BEAUTY ACADEMY */}
      <section className="bg-[#EEF4FF] py-16 md:py-24 border-t border-blue-100">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left: Copy & Benefits */}
            <div className="lg:col-span-7">
              <span className="text-[10px] md:text-[11px] font-black tracking-[0.25em] text-[#FF8A00] uppercase font-onest mb-3 block">
                BEAUTY ACADEMY
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-[36px] font-black text-brand-black tracking-tight leading-[1.15] uppercase font-display mb-4">
                HANYA DI DREAMLAB, BRAND ANDA BUKAN SEKADAR DIPRODUKSI, TETAPI JUGA <span className="text-[#2F6BFF]">DIBIMBING UNTUK BERTUMBUH</span>
              </h2>
              <p className="text-sm md:text-base text-neutral-600 leading-relaxed mb-8">
                Dapatkan pendampingan untuk membantu brand lebih siap berkembang setelah produk diproduksi.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-white border border-blue-100/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-xs font-black text-[#2F6BFF] tracking-wider block font-onest mb-1.5">01</span>
                  <h3 className="text-sm font-black uppercase text-brand-black mb-1 font-display">PRODUCT & BRAND DEVELOPMENT</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">Membantu mempertajam konsep produk dan arah pengembangan brand.</p>
                </div>

                <div className="bg-white border border-blue-100/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-xs font-black text-[#2F6BFF] tracking-wider block font-onest mb-1.5">02</span>
                  <h3 className="text-sm font-black uppercase text-brand-black mb-1 font-display">BRANDING</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">Membangun identitas brand agar lebih konsisten dan mudah dikenali.</p>
                </div>

                <div className="bg-white border border-blue-100/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-xs font-black text-[#2F6BFF] tracking-wider block font-onest mb-1.5">03</span>
                  <h3 className="text-sm font-black uppercase text-brand-black mb-1 font-display">DIGITAL MARKETING</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">Membantu memahami strategi pemasaran digital untuk menjangkau target market.</p>
                </div>

                <div className="bg-white border border-blue-100/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-xs font-black text-[#2F6BFF] tracking-wider block font-onest mb-1.5">04</span>
                  <h3 className="text-sm font-black uppercase text-brand-black mb-1 font-display">BEAUTYPRENEUR COMMUNITY</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">Terhubung dengan ekosistem dan komunitas beauty entrepreneur Dreamlab.</p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => openQualification("academy")}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#FF8A00] text-white rounded-full font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-[#D97700] hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-[#FF8A00]/20 cursor-pointer"
                >
                  KONSULTASI BRAND ANDA <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Real Collage Images */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="col-span-2 relative rounded-2xl overflow-hidden aspect-[16/10] shadow-[0_10px_25px_rgba(0,0,0,0.08)] border border-neutral-200/80 group">
                <Image
                  src="/assets/maklon-parfum/academy-community.webp"
                  alt="Komunitas beautypreneur Dreamlab"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-[0_8px_20px_rgba(0,0,0,0.06)] border border-neutral-200/80 group">
                <Image
                  src="/assets/maklon-parfum/academy-digital-marketing.webp"
                  alt="Mentoring digital marketing"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-[0_8px_20px_rgba(0,0,0,0.06)] border border-neutral-200/80 group">
                <Image
                  src="/assets/maklon-parfum/academy-branding.webp"
                  alt="Sesi branding Dreamlab Academy"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CREDIBILITY / CERTIFICATIONS BANNER (Directly below Beautypreneur section) */}
      <AdsCredibilitySection channel="google-ads" />

      {/* 5. OUR CLIENT - LOGO SCROLL */}
      <LogoScroll 
        logos={aboutData.partnerLogos} 
        headline={homepageData.trustedBrands.title}
        subHeadline={homepageData.trustedBrands.subtitle}
      />



      {/* 4. CLOSING CTA — Homepage style background visual */}
      <section className="relative w-full overflow-hidden bg-white min-h-[420px] sm:min-h-[480px] md:min-h-[500px] lg:min-h-[580px] flex items-center border-t border-b border-neutral-100">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0 }}
          className="absolute inset-0 z-0 select-none pointer-events-none bg-white"
        >
          <Image
            src="/new asset/new-icon-packing-design/sampul-web-2.webp"
            alt="Dreamlab Cosmetics Showcase"
            fill
            unoptimized={true}
            priority={true}
            className="object-cover object-[78%_center] sm:object-[82%_center] md:object-[86%_center] lg:object-[88%_center] xl:object-[92%_center]"
          />
          <div className="absolute inset-y-0 left-0 w-[50%] bg-gradient-to-r from-white via-white/60 to-transparent z-10 hidden md:block" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/45 to-transparent md:hidden z-10" />
        </motion.div>

        <div className="container-custom relative z-20 w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center w-full py-16 md:py-24">

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="col-span-12 md:col-span-6 lg:col-span-6 text-left z-20 flex flex-col justify-center"
            >
              <h2 className="text-brand-black text-[28px] sm:text-[36px] md:text-[38px] lg:text-[46px] xl:text-[52px] font-display font-extrabold leading-[1.12] tracking-tight uppercase mb-4 font-display">
                WUJUDKAN BRAND<br />
                KOSMETIK IMPIAN ANDA<br />
                <span className="text-brand-orange">BERSAMA DREAMLAB</span>
              </h2>

              <p className="text-sm md:text-base text-neutral-500 font-medium font-sans mb-4">
                Konsultasi gratis bersama tim ahli kami sekarang.
              </p>

              <div className="rounded-2xl w-fit mt-2 flex flex-col items-start gap-3">
                <button
                  type="button"
                  onClick={() => openQualification("closing")}
                  className="inline-flex items-center justify-center bg-brand-orange hover:bg-[#D98200] hover:scale-[1.03] text-white px-8 py-4 rounded-2xl font-extrabold text-xs md:text-sm uppercase tracking-wider transition-all duration-300 shadow-xl shadow-brand-orange/15 w-fit cursor-pointer"
                >
                  <span>KONSULTASI FORMULA GRATIS</span>
                </button>

                {/* Polished Points Row with check circle icons */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-xs font-bold text-neutral-500">
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-brand-orange shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span>Gratis Konsultasi</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-brand-orange shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span>Tanpa Komitmen</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-brand-orange shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span>100% Confidential</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="hidden md:block md:col-span-6 lg:col-span-6 h-full" />

          </div>
        </div>
      </section>

      {/* FLOATING WA BUTTON */}
      <button
        type="button"
        onClick={() => openQualification("floating-whatsapp")}
        className="fixed bottom-6 right-6 z-50 bg-[#25d366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group cursor-pointer"
        aria-label="Contact via WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
        <span className="absolute right-full mr-4 bg-white text-gray-800 px-3 py-1 rounded-lg text-sm font-bold shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">Chat with us!</span>
      </button>

      <LeadQualificationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultCategory="Skincare"
        extraWaText={extraWaText}
        source="google-kosmetik"
        channel="google-ads"
        landingPage="/google-ads/maklon-kosmetik/"
      />

    </div>
  );
}
