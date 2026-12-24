"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductVariantV2 } from "@/types/product-v2";
import { productImageAlt, productImageTitle } from "@/lib/image-utils";
import { getCardImagePath } from "@/data/product-card-images";

interface BodycareCatalogGridProps {
  products: ProductVariantV2[];
  categorySlug: string;
}

const BODY_CONCERN_FILTERS = [
  "Semua",
  "Brightening & Serum",
  "Hidrasi & Nutrisi",
  "Bath & Cleansing",
  "Spa & Eksfoliasi",
  "Deodorant",
] as const;

const CONCERN_BY_SLUG: Record<string, string[]> = {
  "body-lotion": ["Hidrasi & Nutrisi", "Brightening & Serum"],
  "body-wash": ["Bath & Cleansing"],
  "body-butter": ["Hidrasi & Nutrisi"],
  "body-scrub": ["Spa & Eksfoliasi"],
  "massage-oil": ["Spa & Eksfoliasi"],
  "body-oil": ["Hidrasi & Nutrisi"],
  "anti-bacterial-soap": ["Bath & Cleansing"],
  "shower-gel": ["Bath & Cleansing"],
  "bath-salt": ["Spa & Eksfoliasi"],
  "organic-soap": ["Bath & Cleansing"],
  "body-serum": ["Brightening & Serum", "Hidrasi & Nutrisi"],
  "transparent-soap": ["Bath & Cleansing"],
  "underarm-cream": ["Deodorant", "Brightening & Serum"],
  deodorant: ["Deodorant"],
  "whitening-soap": ["Brightening & Serum"],
  "bar-soap": ["Bath & Cleansing"],
  "massage-cream": ["Spa & Eksfoliasi"],
  "soothing-gel": ["Hidrasi & Nutrisi"],
  "neck-cream": ["Brightening & Serum", "Hidrasi & Nutrisi"],
};

function getCardImage(
  slug: string,
  categorySlug: string,
  fallbackImage: string
): string {
  return getCardImagePath(slug, categorySlug) || fallbackImage;
}

function getConcerns(product: ProductVariantV2): string[] {
  return CONCERN_BY_SLUG[product.slug] || ["Hidrasi & Nutrisi"];
}

export default function BodycareCatalogGrid({
  products,
  categorySlug,
}: BodycareCatalogGridProps) {
  const [activeFilter, setActiveFilter] = useState<string>("Semua");
  const [columns, setColumns] = useState<number>(4);

  const visibleProducts = useMemo(
    () => products.filter((p) => !p.slug.startsWith("deodorant-")),
    [products]
  );

  useEffect(() => {
    const updateCols = () => {
      const w = window.innerWidth;
      if (w <= 640) setColumns(2);
      else if (w <= 1024) setColumns(3);
      else setColumns(4);
    };
    updateCols();
    window.addEventListener("resize", updateCols, { passive: true });
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  const filterCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const f of BODY_CONCERN_FILTERS) {
      map[f] =
        f === "Semua"
          ? visibleProducts.length
          : visibleProducts.filter((p) => getConcerns(p).includes(f)).length;
    }
    return map;
  }, [visibleProducts]);

  const visibleCount = filterCounts[activeFilter] ?? visibleProducts.length;
  const remainder = visibleCount % columns;
  const ctaColSpan =
    columns === 2
      ? 2
      : remainder === 0 || columns - remainder === 1
        ? columns
        : columns - remainder;

  return (
    <section
      id="katalog-produk"
      className="relative z-10 bg-[#FAF8F5] py-[72px] lg:py-[104px] overflow-x-clip"
    >
      <style>{`
        .bc-filter-row {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .bc-filter-row::-webkit-scrollbar {
          display: none;
        }
        .bc-card {
          box-shadow: 0 1px 2px rgba(60, 35, 10, 0.04), 0 8px 24px -6px rgba(60, 35, 10, 0.1), 0 24px 48px -12px rgba(60, 35, 10, 0.14);
          transition: transform 450ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 450ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: hover) {
          .bc-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 2px 4px rgba(60, 35, 10, 0.05), 0 16px 40px -8px rgba(60, 35, 10, 0.18), 0 36px 70px -16px rgba(60, 35, 10, 0.22);
          }
        }
        .bc-card:focus-within {
          transform: translateY(-6px);
          box-shadow: 0 2px 4px rgba(60, 35, 10, 0.05), 0 16px 40px -8px rgba(60, 35, 10, 0.18), 0 36px 70px -16px rgba(60, 35, 10, 0.22);
        }
        .bc-card a:focus-visible,
        .bc-cta-btn:focus-visible,
        .bc-filter-btn:focus-visible {
          outline: 2px solid #F39200;
          outline-offset: 4px;
        }
        .bc-card-img {
          transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: hover) {
          .bc-card:hover .bc-card-img {
            transform: scale(1.05);
          }
        }
        .bc-card:focus-within .bc-card-img {
          transform: scale(1.05);
        }
        .bc-card-expand {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          margin-top: 0;
          transition: grid-template-rows 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 450ms cubic-bezier(0.22, 1, 0.36, 1), margin-top 450ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: hover) {
          .bc-card:hover .bc-card-expand {
            grid-template-rows: 1fr;
            opacity: 1;
            margin-top: 8px;
          }
        }
        .bc-card:focus-within .bc-card-expand {
          grid-template-rows: 1fr;
          opacity: 1;
          margin-top: 8px;
        }
        .bc-card-arrow {
          transition: background-color 450ms cubic-bezier(0.22, 1, 0.36, 1), transform 450ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: hover) {
          .bc-card:hover .bc-card-arrow {
            background-color: #F39200;
            transform: rotate(-45deg);
          }
        }
        .bc-card:focus-within .bc-card-arrow {
          background-color: #F39200;
          transform: rotate(-45deg);
        }
        .bc-last-cta {
          background-color: #EFE7DE;
          background-image: url('/new%20asset/background-visual-hero-section/bodycare.webp');
          background-size: cover;
          background-position: 72% center;
          box-shadow: 0 1px 2px rgba(60, 35, 10, 0.04), 0 8px 24px -6px rgba(60, 35, 10, 0.1), 0 24px 48px -12px rgba(60, 35, 10, 0.14);
        }
        .bc-last-cta::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(250, 246, 241, 0.96) 0%, rgba(250, 246, 241, 0.85) 55%, rgba(250, 246, 241, 0.3) 100%);
          z-index: 0;
        }
        @media (min-width: 641px) {
          .bc-last-cta {
            background-position: right center;
          }
          .bc-last-cta::before {
            background: linear-gradient(90deg, rgba(250, 246, 241, 0.97) 0%, rgba(250, 246, 241, 0.9) 38%, rgba(250, 246, 241, 0.35) 62%, transparent 80%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .bc-card,
          .bc-card-img,
          .bc-card-expand,
          .bc-card-arrow,
          .bc-cta-btn {
            transition: none !important;
          }
          .bc-card:hover,
          .bc-card:focus-within {
            transform: none !important;
          }
          .bc-card:hover .bc-card-img,
          .bc-card:focus-within .bc-card-img {
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1240px] px-[16px] lg:px-[40px]">
        {/* Header */}
        <div className="text-center max-w-[760px] mx-auto mb-10 lg:mb-12">
          <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C86400] mb-3">
            {visibleProducts.length} FORMULA SIAP PRODUKSI
          </span>
          <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-normal text-[#212120] leading-[1.15] mb-4">
            Katalog <span className="text-[#F39200]">Maklon Body Care</span>:
            Body Lotion, Serum &amp; Scrub
          </h2>
          <p className="text-[16px] text-[#6B6762] leading-relaxed">
            Pilih formula dasar maklon body care, mulai dari body lotion, body
            wash, body scrub, body serum, hingga deodorant, yang siap kami
            sesuaikan bahan aktif, aroma, dan kemasannya untuk brand Anda.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          aria-label="Filter kategori perawatan tubuh"
          className="bc-filter-row flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-2 mb-8 lg:mb-10"
        >
          {BODY_CONCERN_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            const count = filterCounts[filter] ?? 0;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`bc-filter-btn shrink-0 rounded-full px-[18px] py-[10px] text-[14px] font-medium border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#F39200] text-[#212120] border-[#F39200] shadow-[0_6px_18px_-10px_rgba(243,146,0,0.6)]"
                    : "bg-white text-[#212120] border-[rgba(33,33,32,0.10)] shadow-[0_6px_18px_-10px_rgba(60,35,10,0.18)] hover:border-[#212120]"
                }`}
              >
                <span>{filter}</span>
                <sup
                  className={`ml-1 text-[10px] font-semibold ${
                    isActive ? "text-[#212120]/75" : "text-[#9A958F]"
                  }`}
                >
                  {count}
                </sup>
              </button>
            );
          })}
        </div>

        {/* Product Grid + Last-Row CTA Card */}
        <div className="grid grid-cols-2 min-[641px]:grid-cols-3 min-[1025px]:grid-cols-4 gap-[12px] sm:gap-[22px]">
          {visibleProducts.map((product) => {
            const concerns = getConcerns(product);
            const matches =
              activeFilter === "Semua" || concerns.includes(activeFilter);
            const isPopular = Boolean(
              product.tags && product.tags.includes("Best Seller")
            );
            const keyActives =
              product.ingredients && product.ingredients.length > 0
                ? product.ingredients.map((ing) => ing.name)
                : product.tags || [];
            const detailHref = `/produk/${categorySlug}/${product.slug}/`;
            const consultHref = `/thankyou/google/?source=bodycare-catalog&product=${encodeURIComponent(product.slug)}`;

            return (
              <article
                key={product.id}
                className={`bc-card group relative aspect-[4/5] rounded-[16px] sm:rounded-[22px] overflow-hidden bg-[#F2EEE9] ${
                  matches ? "block" : "hidden"
                }`}
              >
                <Image
                  src={getCardImage(
                    product.slug,
                    categorySlug,
                    product.heroImage
                  )}
                  alt={productImageAlt(
                    product.slug,
                    categorySlug,
                    product.name
                  )}
                  title={productImageTitle(
                    product.slug,
                    categorySlug,
                    product.name
                  )}
                  fill
                  loading="lazy"
                  sizes="(max-width:640px) 46vw, (max-width:1024px) 30vw, 280px"
                  className="bc-card-img object-cover object-center"
                />

                {/* Stretched detail link */}
                <Link
                  href={detailHref}
                  aria-label={`Lihat detail ${product.name}`}
                  className="absolute inset-0 z-10 rounded-[16px] sm:rounded-[20px]"
                />

                {/* Top-left Pills */}
                <div className="absolute top-[10px] left-[10px] sm:top-[14px] sm:left-[14px] z-10 pointer-events-none flex flex-wrap items-center gap-1.5">
                  {isPopular && (
                    <span className="rounded-full bg-[#F39200] px-2.5 py-1 text-[9px] sm:text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white">
                      POPULER
                    </span>
                  )}
                  <span className="rounded-full bg-[rgba(255,255,255,0.9)] supports-[backdrop-filter]:bg-[rgba(255,255,255,0.82)] backdrop-blur-[8px] px-2.5 py-1 text-[9px] sm:text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#212120]">
                    {concerns[0]}
                  </span>
                </div>

                {/* Bottom Floating Panel */}
                <div className="absolute inset-x-[8px] bottom-[8px] sm:inset-x-[12px] sm:bottom-[12px] z-20 pointer-events-none rounded-[12px] sm:rounded-[14px] bg-[rgba(255,255,255,0.96)] supports-[backdrop-filter]:bg-[rgba(255,255,255,0.90)] backdrop-blur-[14px] [-webkit-backdrop-filter:blur(14px)] p-[12px] sm:pt-[16px] sm:pr-[16px] sm:pb-[16px] sm:pl-[18px] shadow-[0_8px_24px_-10px_rgba(60,35,10,0.25)]">
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[15px] sm:text-[19px] font-normal text-[#212120] leading-snug">
                        {product.name}
                      </h3>
                      <p className="hidden sm:block text-[12.5px] text-[#6B6762] mt-1 line-clamp-1 group-hover:line-clamp-3 group-focus-within:line-clamp-3">
                        {product.shortDescription}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="bc-card-arrow hidden sm:flex w-[34px] h-[34px] rounded-full bg-[#FFF3E2] text-[#C86400] items-center justify-center shrink-0"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Desktop Hover / Focus Expandable Actives & Consult Link */}
                  <div className="hidden sm:block">
                    <div className="bc-card-expand">
                      <div className="overflow-hidden border-t border-[rgba(33,33,32,0.10)] pt-2">
                        {keyActives.length > 0 && (
                          <p className="text-[12px] font-medium text-[#C86400] leading-snug">
                            {keyActives.join(" · ")}
                          </p>
                        )}
                        <Link
                          href={consultHref}
                          rel="nofollow"
                          className="pointer-events-auto relative z-30 inline-block mt-1.5 text-[12px] font-semibold text-[#212120] underline underline-offset-2 hover:text-[#C86400]"
                        >
                          Konsultasi produk ini
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Last-Row Photo-Background CTA Card */}
          <div
            style={{ gridColumn: `span ${ctaColSpan} / span ${ctaColSpan}` }}
            className="bc-last-cta relative min-h-[300px] sm:min-h-[340px] rounded-[20px] overflow-hidden flex items-center"
          >
            <div className="relative z-10 p-[26px] sm:p-[36px] max-w-[460px]">
              <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C86400] mb-2">
                FORMULA CUSTOM
              </span>
              <h3 className="font-display text-[22px] sm:text-[26px] font-normal text-[#212120] leading-[1.2] mb-2.5">
                Belum menemukan produk yang pas untuk brand-mu?
              </h3>
              <p className="text-[14px] text-[#6B6762] leading-relaxed mb-5">
                Tim R&amp;D kami bisa kembangkan formula body care baru sesuai
                konsep dan target pasar Anda.
              </p>
              <Link
                href="/thankyou/google/?source=bodycare-custom-cta"
                rel="nofollow"
                className="bc-cta-btn inline-flex items-center gap-2 rounded-full bg-[#F39200] hover:bg-[#C86400] text-[#212120] hover:text-white font-semibold text-[14px] px-[22px] py-[13px] transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Konsultasi Formula Gratis →</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
