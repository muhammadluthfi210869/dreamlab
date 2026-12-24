import { homepageData } from "@/data/homepage";
import { aboutData } from "@/data/about-us";
import { articlesMeta as articles } from "@/data/articles-meta";
import { Metadata } from "next";
import Link from "next/link";
import { getSEOData } from "@/lib/seo-service";
import { getMetaKeywords } from "@/data/keywords";
import { buildAlternates } from "@/lib/seo-lang";
import { resolveArticleImageSrc } from "@/lib/asset-paths";
import PremiumHero from "@/components/PremiumHero";
import LogoScroll from "@/components/LogoScroll";
import ProductTrustBar from "@/components/ProductPageV2/ProductTrustBar";
import AdvantagesGrid from "@/components/AdvantagesGrid";
import OurCertification from "@/components/OurCertification";
import FactoryFacilityMarquee from "@/components/FactoryFacilityMarquee";
import KatalogProduk from "@/components/KatalogProduk";
import BrandShowcaseSection from "@/components/BrandShowcaseSection";
import FaqHome from "@/components/FaqHome";
import CtaSection from "@/components/CtaSection";
import MediaCoverage from "@/components/MediaCoverage";
import BlogSection from "@/components/BlogSection";

export async function generateMetadata(): Promise<Metadata> {
  const seoData = await getSEOData("/");

  return {
    title: seoData?.meta_title
      ? { absolute: seoData.meta_title }
      : { absolute: "Dreamlab | Maklon Kosmetik & Parfum BPOM Terbaik - Wujudkan Brand Impian Anda" },
    description: seoData?.meta_description || "One-Stop Maklon Kosmetik Bersertifikat BPOM, CPKB Grade A & Halal MUI di Surabaya. 1000+ Brand Sudah Mempercayakan Formulasi & Produksinya pada Kami.",
    keywords: getMetaKeywords(''),
    alternates: buildAlternates("/"),
  };
}

export default function Home() {
  const { hero, trustedBrands, advantages, katalog, testimonials, blog } = homepageData;
  // 4 artikel unggulan prioritas untuk homepage (Serum, Termin, Haircare, Parfum)
  const priorityBlogSlugs = [
    "/bongkar-biaya-maklon-skincare-lengkap",
    "/sistem-pembayaran-termin-maklon-kosmetik",
    "/simulasi-biaya-maklon-haircare-pemula",
    "/biaya-maklon-parfum-moq-kecil",
  ];
  const prioritySet = new Set(priorityBlogSlugs);
  const prioritizedArticles = priorityBlogSlugs
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((a): a is (typeof articles)[number] => Boolean(a));

  const fallbackArticles = [...articles]
    .filter((article) => !prioritySet.has(article.slug))
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());

  const spotlightPosts = [...prioritizedArticles, ...fallbackArticles]
    .slice(0, 4)
    .map((article) => ({
      title: article.title,
      date: article.publishDate,
      category: article.categories?.[0] || "Artikel",
      image: article.featuredImage
        ? resolveArticleImageSrc(article.featuredImage)
        : "/assets/images/blog/artikel-cta.png",
      excerpt: article.excerpt,
      link: `${article.slug.replace(/\/?$/, "/")}`,
    }));

  return (
    <div className="min-h-screen bg-brand-white">
      {/* 1. HERO SECTION (Plek Ketiplek Content) */}
      <PremiumHero 
        smallTitle={hero.smallTitle}
        title={hero.title}
        subtitle={hero.subtitle}
        ctaText={hero.ctaText}
        ctaLink={hero.ctaLink}
        backgroundImage={hero.backgroundImage}
      />

      {/* 1.5. TRUST BAR SECTION */}
      <ProductTrustBar />

      {/* 2. KATALOG PRODUK (Moved to Section 2 as requested) */}
      <KatalogProduk 
        title={katalog.title}
        categories={katalog.categories}
      />

      {/* 2.3. BRAND SHOWCASE SECTION (Sunscreen Highlight) */}
      <BrandShowcaseSection />

      {/* 2.5. DI PERCAYA 1000+ BRAND (LOGO SCROLL - BERWARNA) */}
      <LogoScroll 
        logos={aboutData.partnerLogos} 
        headline={trustedBrands.title}
        subHeadline={trustedBrands.subtitle}
      />



      {/* 5. 8 KEUNTUNGAN (Slider Otomatis) */}
      <AdvantagesGrid 
        title={advantages.title}
        items={advantages.items}
      />

      {/* 5.5. SERTIFIKASI RESMI TERPERCAYA (Our Certification Section) */}
      <OurCertification />

      {/* 5.6. FASILITAS PRODUKSI & PABRIK (Panoramic Factory Marquee) */}
      <FactoryFacilityMarquee />

      {/* 6. TESTIMONIALS */}
      {/* TODO: Re-enable testimonials slider when content is ready */}
      {/* <Testimonials
        title={testimonials.title}
        items={testimonials.items}
      /> */}

      {/* 7. CTA SECTION (Siap Wujudkan Brand Impian?) */}
      <CtaSection />

      {/* 7.5. LIPUTAN MEDIA */}
      <MediaCoverage 
        title={homepageData.media.title} 
        logos={homepageData.media.logos} 
      />

      {/* 6.8. GENERAL TRUST FAQ */}
      <FaqHome />

      <section className="bg-[#fff8ef] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-[32px] border border-[#eadfcf] bg-white p-8 text-center shadow-[0_18px_50px_rgba(0,0,0,0.04)] sm:p-10">
          <p className="text-[11px] font-black uppercase tracking-[0.35em] text-[#b06f00]">Panduan Batch 1</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-[#1f1f1d] sm:text-4xl">
            Butuh jalur yang lebih rapi untuk membaca biaya dan MOQ?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base">
            Buka hub panduan Dreamlab untuk membaca 2 artikel pilot dan 2 money page yang disusun khusus untuk intent buyer, estimasi, dan validasi MOQ.
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href="/panduan/"
              className="inline-flex items-center justify-center rounded-full bg-[#D98A00] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#D98A00]/20 transition hover:translate-y-[-1px] hover:bg-[#c97e00]"
            >
              Buka Hub Panduan
            </Link>
          </div>
        </div>
      </section>

      {/* 10. BLOG SECTION */}
      <BlogSection 
        title={blog.title}
        posts={spotlightPosts.length > 0 ? spotlightPosts : blog.posts}
      />
    </div>
  );
}
