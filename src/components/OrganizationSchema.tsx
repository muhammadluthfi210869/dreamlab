import React from 'react';
import JsonLd from './JsonLd';

export default function OrganizationSchema() {
  // Layout harus statik (tanpa headers()) supaya seluruh halaman bisa di-cache
  // di edge. Schema Organization dipakai default Indonesian (halaman /en/*
  // ditangani WebSite schema English di en/layout.tsx).
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://dreamlab.id/#organization",
    "name": "Dreamlab Indonesia",
    "legalName": "PT Karya Impian Laboratoris",
    "url": "https://dreamlab.id/",
    "description":
      "One-Stop Contract Manufacturer (Maklon) Kosmetik, Skincare, Bodycare, Haircare & Parfum Bersertifikat CPKB Grade A, BPOM RI & Halal MUI di Indonesia. Dipercaya 1.000+ brand kerja sama dengan 5.000+ formula produk dikembangkan.",
    "logo": {
      "@type": "ImageObject",
      "url": "https://dreamlab.id/assets/images/cropped-Logo-Dreamlab-Maklon-Kosmetik--192x192.webp",
      "width": 192,
      "height": 192
    },
    "sameAs": [
      "https://www.instagram.com/dreamlab.id",
      "https://www.facebook.com/dreamlab.id",
      "https://www.tiktok.com/@dreamlab.id"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Dukuh Kupang Timur XX No. 77B, Pakis, Kec. Sawahan",
      "addressLocality": "Surabaya",
      "addressRegion": "Jawa Timur",
      "postalCode": "60256",
      "addressCountry": "ID"
    },
    "location": [
      {
        "@type": "Place",
        "name": "Kantor Pemasaran Dreamlab Surabaya",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Dukuh Kupang Timur XX No. 77B, Pakis, Kec. Sawahan",
          "addressLocality": "Surabaya",
          "addressRegion": "Jawa Timur",
          "postalCode": "60256",
          "addressCountry": "ID"
        }
      },
      {
        "@type": "Place",
        "name": "Pabrik Manufaktur Dreamlab Pasuruan",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Gang Mindi, RT.04/RW.03, Kolursari, Sidowayah, Kec. Beji",
          "addressLocality": "Pasuruan",
          "addressRegion": "Jawa Timur",
          "postalCode": "67154",
          "addressCountry": "ID"
        }
      }
    ],
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "CPKB Grade A",
        "name": "Sertifikat Cara Pembuatan Kosmetik yang Baik (CPKB) Golongan A",
        "identifier": "CPKB/2023/18260-A",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Badan Pengawas Obat dan Makanan Republik Indonesia (BPOM RI)"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "Izin Edar Resmi BPOM RI",
        "name": "Registrasi & Notifikasi Kosmetik Resmi BPOM RI",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Badan Pengawas Obat dan Makanan Republik Indonesia (BPOM RI)"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "Sertifikasi Halal",
        "name": "Sertifikat Halal MUI / BPJPH",
        "identifier": "ID00410000219461221",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Majelis Ulama Indonesia (MUI) & BPJPH"
        }
      }
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+62-819-5241-7051",
        "contactType": "sales",
        "name": "Annisa (Sales & Business Development)",
        "areaServed": "ID",
        "availableLanguage": "Indonesian"
      },
      {
        "@type": "ContactPoint",
        "telephone": "+62-877-1223-2389",
        "contactType": "sales",
        "name": "Jessica (Sales & Business Development)",
        "areaServed": "ID",
        "availableLanguage": "Indonesian"
      }
    ]
  };

  return <JsonLd data={organizationData} />;
}
