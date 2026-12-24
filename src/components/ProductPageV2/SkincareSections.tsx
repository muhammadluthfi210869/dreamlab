"use client";

import {
  HaircareActiveIngredientsSlider,
  HaircareBusinessPackages,
  HaircareClientsSection,
  type BusinessPackageItem,
  type MarqueeIngredientCardItem,
} from "./HaircareSections";

const SKINCARE_ACTIVE_INGREDIENTS: MarqueeIngredientCardItem[] = [
  {
    name: "Niacinamide (Vit. B3)",
    category: "Brightening · Barrier",
    benefit:
      "Membantu mencerahkan kulit kusam, menyamarkan pori, dan mengontrol produksi sebum berlebih.",
    suitableFor: "Facial Serum, Facial Toner, Brightening Cream",
    image: "/assets/images/skincare/ingredients/niacinamide.jpg",
    star: true,
    fullBleed: true,
  },
  {
    name: "Vitamin C (ATIP)",
    category: "Antioksidan · Glow",
    benefit:
      "Derivat Vitamin C stabil untuk meratakan warna kulit kusam dan mendukung sintesis kolagen.",
    suitableFor: "Radiant Advance Serum, Day Cream, Brightening Mask",
    image: "/assets/images/skincare/ingredients/vitamin-c.jpg",
    star: true,
    fullBleed: true,
  },
  {
    name: "Hyaluronic Acid",
    category: "Hidrasi Berlapis",
    benefit:
      "Mengikat kelembapan secara intensif untuk menjaga elastisitas dan kekenyalan kulit sepanjang hari.",
    suitableFor: "Serum Gel, Moisturizing Toner, Sleeping Mask",
    image: "/assets/images/skincare/ingredients/hyaluronic-acid.jpg",
    star: true,
    fullBleed: true,
  },
  {
    name: "Ceramide Complex",
    category: "Skin Barrier Repair",
    benefit:
      "Memperkuat lapisan pelindung alami kulit dan mengunci hidrasi agar kulit tidak mudah iritasi.",
    suitableFor: "Moisturizing Cream, Facial Wash, Sleeping Mask",
    image: "/assets/images/skincare/ingredients/ceramide.jpg",
    star: true,
    fullBleed: true,
  },
  {
    name: "Centella Asiatica",
    category: "Botanical · Soothing",
    benefit:
      "Menenangkan kulit kemerahan, meredakan iritasi, dan membantu pemulihan kulit berjerawat.",
    suitableFor: "Acne Serum, Acne Facial Toner, Sleeping Mask",
    image: "/assets/images/skincare/ingredients/centella.jpg",
    fullBleed: true,
  },
  {
    name: "Salicylic Acid (BHA)",
    category: "Eksfoliasi · Anti-Acne",
    benefit:
      "Larut dalam minyak untuk membersihkan komedo dan sebum hingga ke dalam pori-pori.",
    suitableFor: "Acne Facial Wash, Acne Toner, Peeling Serum",
    image: "/assets/images/skincare/ingredients/salicylic-acid.jpg",
    fullBleed: true,
  },
  {
    name: "Alpha Arbutin",
    category: "Brightening · Anti-Noda",
    benefit:
      "Menghambat pembentukan melanin secara lembut untuk memudarkan flek hitam dan bekas jerawat.",
    suitableFor: "Brightening Cream, Radiant Serum, Brightening Mask",
    image: "/assets/images/skincare/ingredients/alpha-arbutin.jpg",
    fullBleed: true,
  },
  {
    name: "Aloe Vera Extract",
    category: "Menenangkan · Alami",
    benefit:
      "Memberikan efek sejuk instan, menghidrasi, dan menjaga kenyamanan kulit sensitif.",
    suitableFor: "Micellar Cleansing Gel, Sunscreen Gel, Moisturizing Toner",
    image: "/assets/images/haircare/ingredients/aloe-vera.jpg",
  },
];

const SKINCARE_BUSINESS_PACKAGES: BusinessPackageItem[] = [
  {
    name: "Starter Facial Wash",
    quantity: "500 botol × 100 ml",
    hppAmount: "± Rp 24.500",
    hppUnit: "/botol",
    suggestedRetailPrice: "Rp 69.000–79.000",
    bpomCount: "1 SKU",
    featured: false,
  },
  {
    name: "Brightening Facial Serum",
    quantity: "1.000 botol × 20 ml",
    hppAmount: "± Rp 33.000",
    hppUnit: "/botol",
    suggestedRetailPrice: "Rp 99.000–129.000",
    bpomCount: "1 SKU",
    featured: true,
    badge: "PALING DIMINATI",
  },
  {
    name: "Paket Basic 3-in-1 Skincare",
    quantity: "1.000 set (Wash + Toner + Cream)",
    hppAmount: "± Rp 78.000",
    hppUnit: "/set",
    suggestedRetailPrice: "Rp 229.000 per bundling",
    bpomCount: "3 SKU",
    featured: false,
  },
];

export function SkincareActiveIngredientsSlider() {
  return (
    <HaircareActiveIngredientsSlider
      categoryLabel="Skincare"
      customItems={SKINCARE_ACTIVE_INGREDIENTS}
    />
  );
}

export function SkincareBusinessPackages() {
  return (
    <HaircareBusinessPackages
      categoryLabel="Skincare"
      packages={SKINCARE_BUSINESS_PACKAGES}
      sourcePrefix="skincare"
    />
  );
}

export function SkincareClientsSection() {
  return (
    <HaircareClientsSection
      quoteText="Tim R&D Dreamlab sangat membantu kami merumuskan formula Facial Serum Niacinamide dan Sunscreen yang ringan tanpa white cast untuk kulit Indonesia. Pengurusan BPOM dan Halal MUI berjalan rapi hingga produk kami siap rilis tepat waktu."
      quoteAuthor="Founder Brand Skincare Mitra Dreamlab"
      quoteProduct="Produk: Radiant Advance Serum & Hybrid Sunscreen"
    />
  );
}
