"use client";

import {
  HaircareActiveIngredientsSlider,
  HaircareBusinessPackages,
  HaircareClientsSection,
  type BusinessPackageItem,
  type MarqueeIngredientCardItem,
} from "./HaircareSections";

const BODYCARE_ACTIVE_INGREDIENTS: MarqueeIngredientCardItem[] = [
  {
    name: "Shea Butter & Ceramide",
    category: "Kelembapan Intensif · Barrier",
    benefit:
      "Kaya asam lemak alami yang mengunci kelembapan dan melindungi skin barrier dari kekeringan.",
    suitableFor: "Body Butter, Body Lotion, Deodorant Balm",
    image: "/assets/images/skincare/ingredients/ceramide.jpg",
    star: true,
    fullBleed: true,
  },
  {
    name: "Glutathione",
    category: "Brightening · Antioksidan",
    benefit:
      "Master antioxidant yang membantu mencerahkan dan meratakan warna kulit tubuh secara bertahap.",
    suitableFor: "Whitening Soap, Body Serum, Body Lotion",
    image: "/assets/images/bodycare/ingredients/glutathione.jpg",
    star: true,
    fullBleed: true,
  },
  {
    name: "Niacinamide (Vit. B3)",
    category: "Brightening · Lipatan",
    benefit:
      "Membantu mencerahkan kulit tubuh kusam dan area ketiak sekaligus menjaga kelembapan kulit.",
    suitableFor: "Body Lotion, Body Serum, Underarm Cream",
    image: "/assets/images/skincare/ingredients/niacinamide.jpg",
    star: true,
    fullBleed: true,
  },
  {
    name: "Collagen & Peptide",
    category: "Firming · Elastisitas",
    benefit:
      "Menjaga kekencangan dan elastisitas kulit tubuh serta membantu perawatan area stretch mark.",
    suitableFor: "Body Lotion, Neck Cream, Whitening Soap",
    image: "/assets/images/skincare/ingredients/alpha-arbutin.jpg",
    star: true,
    fullBleed: true,
  },
  {
    name: "Coffee & Sugar Scrub",
    category: "Eksfoliasi Alami",
    benefit:
      "Butiran eksfoliator halus yang mengangkat sel kulit mati dan menghaluskan tekstur kulit tanpa iritasi.",
    suitableFor: "Body Scrub, Bath Salt",
    image: "/assets/images/bodycare/ingredients/coffee-scrub.jpg",
    fullBleed: true,
  },
  {
    name: "Argan & Jojoba Oil",
    category: "Nutrisi & Glow",
    benefit:
      "Minyak nabati ringan yang cepat meresap untuk mengunci hidrasi dan memberi kilau sehat alami.",
    suitableFor: "Body Oil, Massage Oil",
    image: "/assets/images/haircare/ingredients/argan-oil.jpg",
  },
  {
    name: "Centella Asiatica",
    category: "Soothing · Calming",
    benefit:
      "Menenangkan kulit kemerahan, iritasi ringan, dan memberi kenyamanan setelah terpapar matahari.",
    suitableFor: "Soothing Gel, Deodorant Roll On",
    image: "/assets/images/skincare/ingredients/centella.jpg",
    fullBleed: true,
  },
  {
    name: "Aloe Vera Extract",
    category: "Hidrasi · Pendinginan",
    benefit:
      "Memberikan efek sejuk instan sekaligus menjaga kelembapan alami kulit sepanjang hari.",
    suitableFor: "Soothing Gel, Body Lotion, Anti-Bacterial Soap",
    image: "/assets/images/haircare/ingredients/aloe-vera.jpg",
  },
];

const BODYCARE_BUSINESS_PACKAGES: BusinessPackageItem[] = [
  {
    name: "Starter Body Wash / Shower Gel",
    quantity: "500 botol × 250 ml",
    hppAmount: "± Rp 26.500",
    hppUnit: "/botol",
    suggestedRetailPrice: "Rp 75.000–89.000",
    bpomCount: "1 SKU",
    featured: false,
  },
  {
    name: "Brightening Body Lotion / Serum",
    quantity: "1.000 botol × 200 ml",
    hppAmount: "± Rp 29.000",
    hppUnit: "/botol",
    suggestedRetailPrice: "Rp 89.000–119.000",
    bpomCount: "1 SKU",
    featured: true,
    badge: "PALING DIMINATI",
  },
  {
    name: "Paket Body Care Lengkap (3-in-1)",
    quantity: "1.000 set (Wash + Scrub + Lotion)",
    hppAmount: "± Rp 82.000",
    hppUnit: "/set",
    suggestedRetailPrice: "Rp 239.000 per bundling",
    bpomCount: "3 SKU",
    featured: false,
  },
];

export function BodycareActiveIngredientsSlider() {
  return (
    <HaircareActiveIngredientsSlider
      categoryLabel="Body Care"
      customItems={BODYCARE_ACTIVE_INGREDIENTS}
    />
  );
}

export function BodycareBusinessPackages() {
  return (
    <HaircareBusinessPackages
      categoryLabel="Body Care"
      packages={BODYCARE_BUSINESS_PACKAGES}
      sourcePrefix="bodycare"
    />
  );
}

export function BodycareClientsSection() {
  return (
    <HaircareClientsSection
      quoteText="Tim R&D Dreamlab membantu kami merumuskan formula Body Lotion dan Body Butter yang cepat meresap, tidak lengket di iklim tropis, serta aromanya tahan lama. Pengurusan BPOM dan Halal MUI berjalan rapi hingga produk kami siap rilis tepat waktu."
      quoteAuthor="Founder Brand Body Care Mitra Dreamlab"
      quoteProduct="Produk: Brightening Body Lotion & Shea Body Butter"
    />
  );
}
