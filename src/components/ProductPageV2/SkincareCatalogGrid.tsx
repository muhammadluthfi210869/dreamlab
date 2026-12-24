"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductCategoryV2, ProductVariantV2 } from "@/types/product-v2";
import { productImageAlt, productImageTitle } from "@/lib/image-utils";
import { getCardImagePath } from "@/data/product-card-images";

interface SkincareCatalogGridProps {
  data: ProductCategoryV2;
}

interface SkincareCatalogItem {
  product: ProductVariantV2;
  subCategoryName: string;
  href: string;
  concerns: string[];
}

const SKINCARE_FILTERS = [
  "Semua",
  "Face Brightening",
  "Face Acne",
  "Moisturizer",
  "Sunscreen",
  "Cleansing",
] as const;

const SUBCATEGORY_CARD_IMAGES: Record<string, string> = {
  "face-cream": "/new asset/skincare&facecare/moizturizing-cream.webp",
  "face-mask": "/new asset/skincare&facecare/brightening-mask.webp",
  sunscreen: "/new asset/skincare&facecare/physical-sunscreen.webp",
  cleansing: "/new asset/skincare&facecare/milk-cleanser.webp",
  "facial-wash": "/new asset/skincare&facecare/facial-wash.webp",
  "facial-toner": "/new asset/skincare&facecare/mois-facial-toner.webp",
  "facial-serum": "/new asset/skincare&facecare/serum-gel.webp",
};

const CONCERN_BY_SLUG: Record<string, string[]> = {
  "acne-cream": ["Face Acne"],
  "day-night-cream": ["Moisturizer"],
  "moisturizing-cream": ["Moisturizer"],
  "brightening-cream": ["Face Brightening"],
  "eye-cream": ["Moisturizer"],
  "peel-off-mask": ["Face Acne"],
  "brightening-mask": ["Face Brightening"],
  "wash-off-mask": ["Face Acne"],
  "sleeping-mask": ["Moisturizer"],
  "physical-sunscreen": ["Sunscreen"],
  "hybrid-sunscreen": ["Sunscreen"],
  "chemical-sunscreen": ["Sunscreen"],
  "tone-up-sunscreen": ["Sunscreen", "Face Brightening"],
  "sunscreen-gel": ["Sunscreen"],
  "micellar-cleansing-gel": ["Cleansing"],
  "face-cleansing-oil": ["Cleansing"],
  "milk-cleanser": ["Cleansing"],
  "cleansing-balm": ["Cleansing"],
  "cleansing-oil": ["Cleansing"],
  "brightening-facial-wash": ["Face Brightening"],
  "acne-facial-wash": ["Face Acne"],
  "moisturizing-facial-wash": ["Moisturizer"],
  "acne-facial-toner": ["Face Acne"],
  "moisturizing-facial-toner": ["Moisturizer"],
  "brightening-facial-toner": ["Face Brightening"],
  "serum-gel": ["Moisturizer"],
  "radiant-advance-serum": ["Face Brightening"],
  "acne-serum": ["Face Acne"],
  "peeling-serum": ["Face Acne"],
};

function getCardImage(
  slug: string,
  categorySlug: string,
  fallbackImage: string
): string {
  return getCardImagePath(slug, categorySlug) || fallbackImage;
}

export default function SkincareCatalogGrid({ data }: SkincareCatalogGridProps) {
  const [activeFilter, setActiveFilter] = useState<string>("Semua");
  const [columns, setColumns] = useState<number>(4);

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

  const subCategories = data.subCategories || [];

  const catalogItems = useMemo<SkincareCatalogItem[]>(() => {
    const items: SkincareCatalogItem[] = [];
    const seenSlugs = new Set<string>();

    const standaloneAcne = (data.products || []).find(
      (p) => p.slug === "acne-cream"
    );
    if (standaloneAcne) {
      seenSlugs.add(standaloneAcne.slug);
      items.push({
        product: standaloneAcne,
        subCategoryName: "Face Cream",
        href: `/produk/${data.slug}/${standaloneAcne.slug}/`,
        concerns: CONCERN_BY_SLUG[standaloneAcne.slug] || ["Face Acne"],
      });
    }

    for (const sub of data.subCategories || []) {
      for (const prod of sub.products) {
        if (seenSlugs.has(prod.slug)) continue;
        seenSlugs.add(prod.slug);
        items.push({
          product: prod,
          subCategoryName: sub.name,
          href: `/produk/${data.slug}/${sub.slug}/${prod.slug}/`,
          concerns: CONCERN_BY_SLUG[prod.slug] || [],
        });
      }
    }

    return items;
  }, [data]);

  const filterCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const f of SKINCARE_FILTERS) {
      map[f] =
        f === "Semua"
          ? subCategories.length
          : catalogItems.filter((item) => item.concerns.includes(f)).length;
    }
    return map;
  }, [subCategories.length, catalogItems]);

  const isAllTab = activeFilter === "Semua";
  const visibleCount = filterCounts[activeFilter] ?? subCategories.length;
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
        .sk-filter-row {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .sk-filter-row::-webkit-scrollbar {
          display: none;
        }
        .sk-card {
          box-shadow: 0 1px 2px rgba(60, 35, 10, 0.04), 0 8px 24px -6px rgba(60, 35, 10, 0.1), 0 24px 48px -12px rgba(60, 35, 10, 0.14);
          transition: transform 450ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 450ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: hover) {
          .sk-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 2px 4px rgba(60, 35, 10, 0.05), 0 16px 40px -8px rgba(60, 35, 10, 0.18), 0 36px 70px -16px rgba(60, 35, 10, 0.22);
          }
        }
        .sk-card:focus-within {
          transform: translateY(-6px);
          box-shadow: 0 2px 4px rgba(60, 35, 10, 0.05), 0 16px 40px -8px rgba(60, 35, 10, 0.18), 0 36px 70px -16px rgba(60, 35, 10, 0.22);
        }
        .sk-card a:focus-visible,
        .sk-cta-btn:focus-visible,
        .sk-filter-btn:focus-visible {
          outline: 2px solid #F39200;
          outline-offset: 4px;
        }
        .sk-card-img {
          transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: hover) {
          .sk-card:hover .sk-card-img {
            transform: scale(1.05);
          }
        }
        .sk-card:focus-within .sk-card-img {
          transform: scale(1.05);
        }
        .sk-card-expand {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          margin-top: 0;
          transition: grid-template-rows 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 450ms cubic-bezier(0.22, 1, 0.36, 1), margin-top 450ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: hover) {
          .sk-card:hover .sk-card-expand {
            grid-template-rows: 1fr;
            opacity: 1;
            margin-top: 8px;
          }
        }
        .sk-card:focus-within .sk-card-expand {
          grid-template-rows: 1fr;
          opacity: 1;
          margin-top: 8px;
        }
        .sk-card-arrow {
          transition: background-color 450ms cubic-bezier(0.22, 1, 0.36, 1), transform 450ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: hover) {
          .sk-card:hover .sk-card-arrow {
            background-color: #F39200;
            transform: rotate(-45deg);
          }
        }
        .sk-card:focus-within .sk-card-arrow {
          background-color: #F39200;
          transform: rotate(-45deg);
        }
        .sk-last-cta {
          background-color: #EFE7DE;
          background-image: url('/new%20asset/background-visual-hero-section/skincare.webp');
          background-size: cover;
          background-position: 72% center;
          box-shadow: 0 1px 2px rgba(60, 35, 10, 0.04), 0 8px 24px -6px rgba(60, 35, 10, 0.1), 0 24px 48px -12px rgba(60, 35, 10, 0.14);
        }
        .sk-last-cta::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(250, 246, 241, 0.96) 0%, rgba(250, 246, 241, 0.85) 55%, rgba(250, 246, 241, 0.3) 100%);
          z-index: 0;
        }
        @media (min-width: 641px) {
          .sk-last-cta {
            background-position: right center;
          }
          .sk-last-cta::before {
            background: linear-gradient(90deg, rgba(250, 246, 241, 0.97) 0%, rgba(250, 246, 241, 0.9) 38%, rgba(250, 246, 241, 0.35) 62%, transparent 80%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .sk-card,
          .sk-card-img,
          .sk-card-expand,
          .sk-card-arrow,
          .sk-cta-btn {
            transition: none !important;
          }
          .sk-card:hover,
          .sk-card:focus-within {
            transform: none !important;
          }
          .sk-card:hover .sk-card-img,
          .sk-card:focus-within .sk-card-img {
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1240px] px-[16px] lg:px-[40px]">
        {/* Header */}
        <div className="text-center max-w-[760px] mx-auto mb-10 lg:mb-12">
          <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C86400] mb-3">
            {subCategories.length} KATEGORI SKINCARE SIAP PRODUKSI
          </span>
          <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-normal text-[#212120] leading-[1.15] mb-4">
            Katalog <span className="text-[#F39200]">Maklon Skincare</span>:
            Serum, Sunscreen &amp; Face Cream
          </h2>
          <p className="text-[16px] text-[#6B6762] leading-relaxed">
            Pilih kategori atau fokus perawatan kulit yang sesuai dengan konsep
            brand Anda, mulai dari Face Brightening, Face Acne, Moisturizer,
            Sunscreen, hingga Cleansing.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          aria-label="Filter kategori skincare"
          className="sk-filter-row flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-2 mb-8 lg:mb-10"
        >
          {SKINCARE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            const count = filterCounts[filter] ?? 0;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`sk-filter-btn shrink-0 rounded-full px-[18px] py-[10px] text-[14px] font-medium border transition-colors cursor-pointer ${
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

        {/* Category / Product Grid + Last-Row CTA Card */}
        <div className="grid grid-cols-2 min-[641px]:grid-cols-3 min-[1025px]:grid-cols-4 gap-[12px] sm:gap-[22px]">
          {/* 7 Category Cards shown on "Semua" */}
          {subCategories.map((sub) => {
            const subImage = SUBCATEGORY_CARD_IMAGES[sub.slug] || sub.heroImage;
            const subHref = `/produk/${data.slug}/${sub.slug}/`;
            const productNames = sub.products.map((p) => p.name);

            return (
              <article
                key={`cat-${sub.slug}`}
                className={`sk-card group relative aspect-[4/5] rounded-[16px] sm:rounded-[22px] overflow-hidden bg-[#F2EEE9] ${
                  isAllTab ? "block" : "hidden"
                }`}
              >
                <Image
                  src={subImage}
                  alt={productImageAlt(sub.slug, data.slug, sub.name)}
                  title={productImageTitle(sub.slug, data.slug, sub.name)}
                  fill
                  loading="lazy"
                  sizes="(max-width:640px) 46vw, (max-width:1024px) 30vw, 280px"
                  className="sk-card-img object-cover object-center"
                />

                <Link
                  href={subHref}
                  aria-label={`${sub.name} — Lihat Produk`}
                  className="absolute inset-0 z-10 rounded-[16px] sm:rounded-[20px]"
                />

                {/* Top-left Pill */}
                <div className="absolute top-[10px] left-[10px] sm:top-[14px] sm:left-[14px] z-10 pointer-events-none flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[rgba(255,255,255,0.9)] supports-[backdrop-filter]:bg-[rgba(255,255,255,0.82)] backdrop-blur-[8px] px-2.5 py-1 text-[9px] sm:text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#212120]">
                    {sub.products.length} Produk
                  </span>
                </div>

                {/* Bottom Floating Panel */}
                <div className="absolute inset-x-[8px] bottom-[8px] sm:inset-x-[12px] sm:bottom-[12px] z-20 pointer-events-none rounded-[12px] sm:rounded-[14px] bg-[rgba(255,255,255,0.96)] supports-[backdrop-filter]:bg-[rgba(255,255,255,0.90)] backdrop-blur-[14px] [-webkit-backdrop-filter:blur(14px)] p-[12px] sm:pt-[16px] sm:pr-[16px] sm:pb-[16px] sm:pl-[18px] shadow-[0_8px_24px_-10px_rgba(60,35,10,0.25)]">
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[15px] sm:text-[19px] font-normal text-[#212120] leading-snug">
                        {sub.name}
                      </h3>
                      <p className="hidden sm:block text-[12.5px] text-[#6B6762] mt-1 line-clamp-1 group-hover:line-clamp-3 group-focus-within:line-clamp-3">
                        {sub.description}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="sk-card-arrow hidden sm:flex w-[34px] h-[34px] rounded-full bg-[#FFF3E2] text-[#C86400] items-center justify-center shrink-0"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Desktop Hover / Focus Expandable Sub-products & Link */}
                  <div className="hidden sm:block">
                    <div className="sk-card-expand">
                      <div className="overflow-hidden border-t border-[rgba(33,33,32,0.10)] pt-2">
                        {productNames.length > 0 && (
                          <p className="text-[12px] font-medium text-[#C86400] leading-snug">
                            {productNames.join(" · ")}
                          </p>
                        )}
                        <span className="inline-flex items-center gap-1 mt-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#212120]">
                          <span>LIHAT PRODUK</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Product Cards shown when a specific concern tab is active */}
          {catalogItems.map(({ product, subCategoryName, href, concerns }) => {
            const matches = !isAllTab && concerns.includes(activeFilter);
            const isPopular = Boolean(
              product.tags && product.tags.includes("Best Seller")
            );
            const keyActives =
              product.ingredients && product.ingredients.length > 0
                ? product.ingredients.map((ing) => ing.name)
                : product.tags || [];
            const consultHref = `/thankyou/google/?source=skincare-catalog&product=${encodeURIComponent(product.slug)}`;

            return (
              <article
                key={`prod-${subCategoryName}-${product.slug}`}
                className={`sk-card group relative aspect-[4/5] rounded-[16px] sm:rounded-[22px] overflow-hidden bg-[#F2EEE9] ${
                  matches ? "block" : "hidden"
                }`}
              >
                <Image
                  src={getCardImage(product.slug, data.slug, product.heroImage)}
                  alt={productImageAlt(product.slug, data.slug, product.name)}
                  title={productImageTitle(
                    product.slug,
                    data.slug,
                    product.name
                  )}
                  fill
                  loading="lazy"
                  sizes="(max-width:640px) 46vw, (max-width:1024px) 30vw, 280px"
                  className="sk-card-img object-cover object-center"
                />

                <Link
                  href={href}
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
                    {subCategoryName}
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
                      className="sk-card-arrow hidden sm:flex w-[34px] h-[34px] rounded-full bg-[#FFF3E2] text-[#C86400] items-center justify-center shrink-0"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Desktop Hover / Focus Expandable Actives & Consult Link */}
                  <div className="hidden sm:block">
                    <div className="sk-card-expand">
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
            className="sk-last-cta relative min-h-[300px] sm:min-h-[340px] rounded-[20px] overflow-hidden flex items-center"
          >
            <div className="relative z-10 p-[26px] sm:p-[36px] max-w-[460px]">
              <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C86400] mb-2">
                FORMULA CUSTOM
              </span>
              <h3 className="font-display text-[22px] sm:text-[26px] font-normal text-[#212120] leading-[1.2] mb-2.5">
                Belum menemukan produk yang pas untuk brand-mu?
              </h3>
              <p className="text-[14px] text-[#6B6762] leading-relaxed mb-5">
                Tim R&amp;D kami bisa kembangkan formula skincare baru sesuai
                konsep dan target pasar Anda.
              </p>
              <Link
                href="/thankyou/google/?source=skincare-custom-cta"
                rel="nofollow"
                className="sk-cta-btn inline-flex items-center gap-2 rounded-full bg-[#F39200] hover:bg-[#C86400] text-[#212120] hover:text-white font-semibold text-[14px] px-[22px] py-[13px] transition-all duration-300 hover:-translate-y-0.5"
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
