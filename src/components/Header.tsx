"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Search } from "lucide-react";
import { getImageTitle } from "@/lib/image-utils";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { isEnPath, localizeHref } from "@/lib/seo-lang";

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (
    pathname?.startsWith("/lead-monitor") ||
    pathname?.includes("thankyou") || 
    pathname === "/ads/maklon-parfum/" || 
    pathname === "/ads/maklon-parfum" ||
    pathname === "/google-ads/maklon-parfum/" ||
    pathname === "/google-ads/maklon-parfum" ||
    pathname === "/google-ads/maklon-body-care/" ||
    pathname === "/google-ads/maklon-body-care" ||
    pathname?.startsWith("/metaads/ramadan")
  ) return null;

  // Helper untuk menormalisasi trailing slash dari URL (Next.js trailingSlash: true)
  const normalizePath = (p: string) => {
    if (!p) return "";
    return p === "/" ? "/" : p.replace(/\/$/, "");
  };

  const cleanPathname = normalizePath(pathname || "");
  const isProdukIndex = cleanPathname === "/produk";

  // Deteksi bahasa: halaman /en/... → nav menunjuk ke versi English
  const isEn = isEnPath(cleanPathname);
  const localHref = (p: string) => localizeHref(p, isEn);

  // Fungsi komprehensif untuk mendeteksi rute aktif
  const checkIsActive = (path: string, dropdown?: Array<{ path: string }>) => {
    const cleanItemPath = normalizePath(localizeHref(path, isEn));

    if (cleanItemPath === "#") {
      if (dropdown) {
        return dropdown.some(subItem => {
          const cleanSubItemPath = normalizePath(localizeHref(subItem.path, isEn));
          return cleanPathname === cleanSubItemPath || cleanPathname.startsWith(cleanSubItemPath + "/");
        });
      }
      return false;
    }

    if (cleanItemPath === "/") {
      return cleanPathname === "/";
    }

    return cleanPathname === cleanItemPath || cleanPathname.startsWith(cleanItemPath + "/");
  };

  const menuItems = [
    { name: "Home", path: "/" },
    { 
      name: "About Us", 
      path: "#",
      dropdown: [
        { name: "About Company", path: "/about-us" },
        { name: "Career", path: "/career" },
      ]
    },
    {
      name: "Services",
      path: "#",
      dropdown: [
        { name: "All Services", path: "/services" },
        { name: isEn ? "Guide" : "Panduan", path: "/panduan" },
      ]
    },
    {
      name: "Product",
      path: "#",
      dropdown: [
        { name: isEn ? "Skincare Manufacturing" : "Maklon Skincare", path: "/produk/skincare" },
        { name: isEn ? "Body Care Manufacturing" : "Maklon Body Care", path: "/produk/bodycare" },
        { name: isEn ? "Baby Care Manufacturing" : "Maklon Baby Care", path: "/produk/babycare" },
        { name: isEn ? "Hair Care Manufacturing" : "Maklon Hair Care", path: "/produk/haircare" },
        { name: isEn ? "Color Cosmetics Manufacturing" : "Maklon Decorative", path: "/produk/decorative" },
        { name: isEn ? "Fragrance Manufacturing" : "Maklon Parfum", path: "/produk/parfum/" },
        { name: isEn ? "Foot Care Manufacturing" : "Maklon Foot Care", path: "/produk/footcare" },
      ]
    },
    { name: "News & Blog", path: "/news-blog" },
    { name: "Our Client", path: "/our-client" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  const renderNavItem = (item: (typeof menuItems)[0]) => {
    const isActive = checkIsActive(item.path, item.dropdown);

    return (
      <div
        key={item.name}
        className="relative group h-full flex items-center"
      >
        <Link
          href={localHref(item.path)}
          className={`flex items-center gap-1 text-[13px] font-bold tracking-[0.1em] font-onest uppercase transition-all duration-200 border-b-2 pb-1 outline-none focus-visible:outline-none
            ${isActive
              ? "text-brand-orange border-brand-orange"
              : "text-brand-black/80 hover:text-brand-orange border-transparent"}`}
        >
          {item.name}
          {item.dropdown && (
            <ChevronDown className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" />
          )}
        </Link>

        {/* CSS-only dropdown via group-hover */}
        {item.dropdown && (
          <div className="absolute top-full left-0 pt-2 w-max min-w-[240px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
            <div className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] rounded-b-xl border-t-2 border-brand-orange overflow-hidden">
              <ul className="py-2">
                {item.dropdown.map((subItem) => {
                  const isSubActive =
                    cleanPathname === normalizePath(localHref(subItem.path)) ||
                    cleanPathname.startsWith(normalizePath(localHref(subItem.path)) + "/");
                  return (
                    <li key={subItem.name}>
                      <Link
                        href={localHref(subItem.path)}
                        className={`block px-8 py-3.5 text-[11px] font-bold hover:bg-gray-50 transition-all uppercase tracking-[0.15em] font-onest border-b border-gray-50 last:border-none cursor-pointer
                          ${isSubActive ? "text-brand-orange" : "text-brand-black/70 hover:text-brand-orange"}`}
                      >
                        {subItem.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </div>
    );
  };

  if (isProdukIndex) {
    const produkNav = [
      { name: "About Us", path: "/about-us" },
      { name: "Services", path: "/services" },
      { name: "Product", path: "/produk", active: true },
      { name: "Blog", path: "/news-blog" },
      { name: "Contact", path: "/contact-us" },
    ];

    return (
      <header className="sticky top-0 z-50 w-full border-b border-[rgba(33,33,32,0.10)] bg-[rgba(255,255,255,0.96)] supports-[backdrop-filter]:bg-[rgba(255,255,255,0.92)] backdrop-blur-[12px]">
        <div className="max-w-[1240px] mx-auto px-[16px] sm:px-[40px] flex items-center justify-between h-[60px] lg:h-[72px] gap-6">
          <Link href={localHref("/")} className="flex items-center shrink-0">
            <Image
              src="/assets/images/cropped-Logo-Dreamlab-Maklon-Kosmetik-.webp"
              alt="Dreamlab Logo"
              title={getImageTitle("/assets/images/cropped-Logo-Dreamlab-Maklon-Kosmetik-.webp")}
              width={140}
              height={46}
              className="h-[28px] lg:h-[34px] w-auto object-contain"
              priority
              fetchPriority="high"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-[28px] text-[13px]" aria-label="Navigasi utama">
            {produkNav.map((item) => (
              <Link
                key={item.name}
                href={localHref(item.path)}
                className={`transition-colors focus-visible:outline-2 focus-visible:outline-[#F39200] focus-visible:outline-offset-4 rounded-[6px] ${
                  item.active
                    ? "text-[#212120] font-medium"
                    : "text-[#6B6762] hover:text-[#212120]"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/thankyou/google/?source=produk-header"
              rel="nofollow"
              className="text-[12.5px] sm:text-[13px] font-semibold bg-[#F39200] text-[#212120] px-[14px] sm:px-[18px] py-[8px] sm:py-[10px] rounded-full hover:bg-[#e08600] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F39200] focus-visible:outline-offset-4"
            >
              Konsultasi Gratis
            </Link>
            <button
              type="button"
              aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={isMenuOpen}
              className="lg:hidden p-2 text-brand-black"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay (existing mobile menu) */}
        {isMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-[60px] bg-brand-white z-40 overflow-y-auto px-8 py-10 space-y-10 animate-in slide-in-from-right duration-500">
            {menuItems.map((item) => {
              const isActive = checkIsActive(item.path, item.dropdown);

              return (
                <div key={item.name} className="border-b border-gray-50 pb-6 last:border-none">
                  {item.dropdown ? (
                    <div className="space-y-6">
                      <div className={`text-[12px] font-black uppercase tracking-[0.3em] font-onest ${isActive ? 'text-brand-orange' : 'text-brand-black/70'}`}>
                        {item.name}
                      </div>
                      <div className="pl-4 space-y-5 border-l-2 border-brand-orange/10">
                        {item.dropdown.map((subItem) => {
                          const isSubActive = cleanPathname === normalizePath(localHref(subItem.path)) || cleanPathname.startsWith(normalizePath(localHref(subItem.path)) + "/");
                          return (
                            <Link
                              key={subItem.name}
                              href={localHref(subItem.path)}
                              className={`block text-[14px] font-bold uppercase tracking-[0.15em] transition-colors
                                ${isSubActive ? 'text-brand-orange' : 'text-brand-black/80 hover:text-brand-orange'}`}
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {subItem.name}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={localHref(item.path)}
                      className={`block text-[16px] font-black uppercase tracking-[0.2em] font-onest transition-colors
                        ${isActive ? 'text-brand-orange' : 'text-brand-black hover:text-brand-orange'}`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              );
            })}

            <div className="pt-6">
              <Link
                href={localHref("/contact-us")}
                className="btn-dreamlab w-full text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Consult Now
              </Link>
            </div>

            <div className="pt-4 flex justify-center">
              <LanguageSwitcher />
            </div>
          </div>
        )}
      </header>
    );
  }

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent transition-all duration-300">
      <div className="max-w-[1240px] mx-auto 2xl:ml-28 2xl:mr-0 px-6 lg:px-8 flex items-center justify-between h-22 md:h-28">
        <Link href={localHref("/")} className="flex items-center shrink-0 group transition-transform duration-300">
          <Image
            src="/assets/images/cropped-Logo-Dreamlab-Maklon-Kosmetik-.webp"
            alt="Dreamlab Logo"
            title={isEn ? "Dreamlab - Cosmetic Manufacturing" : getImageTitle("/assets/images/cropped-Logo-Dreamlab-Maklon-Kosmetik-.webp")}
            width={240}
            height={78}
            className="h-16 md:h-20 xl:h-24 w-auto object-contain"
            priority
            fetchPriority="high"
          />
        </Link>
        <nav className="hidden lg:flex items-center gap-2 lg:gap-3 xl:gap-6 2xl:gap-8 whitespace-nowrap lg:ml-0.5 xl:ml-1">
          {menuItems.map(renderNavItem)}
        </nav>
        <div className="flex items-center gap-3 shrink-0">
          <LanguageSwitcher />
          <button className="hidden lg:flex w-12 h-12 rounded-full bg-brand-orange items-center justify-center text-white shadow-lg transition-all hover:bg-black hover:scale-110 active:scale-90">
            <Search className="w-5 h-5 stroke-[3]" />
          </button>
          <button
            className="lg:hidden p-2 text-brand-black"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-24 bg-brand-white z-40 overflow-y-auto px-8 py-10 space-y-10 animate-in slide-in-from-right duration-500">
          {menuItems.map((item) => {
            const isActive = checkIsActive(item.path, item.dropdown);

            return (
              <div key={item.name} className="border-b border-gray-50 pb-6 last:border-none">
                {item.dropdown ? (
                  <div className="space-y-6">
                    <div className={`text-[12px] font-black uppercase tracking-[0.3em] font-onest ${isActive ? 'text-brand-orange' : 'text-brand-black/70'}`}>
                      {item.name}
                    </div>
                    <div className="pl-4 space-y-5 border-l-2 border-brand-orange/10">
                      {item.dropdown.map((subItem) => {
                        const isSubActive = cleanPathname === normalizePath(localHref(subItem.path)) || cleanPathname.startsWith(normalizePath(localHref(subItem.path)) + "/");
                        return (
                          <Link
                            key={subItem.name}
                            href={localHref(subItem.path)}
                            className={`block text-[14px] font-bold uppercase tracking-[0.15em] transition-colors
                              ${isSubActive ? 'text-brand-orange' : 'text-brand-black/80 hover:text-brand-orange'}`}
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={localHref(item.path)}
                    className={`block text-[16px] font-black uppercase tracking-[0.2em] font-onest transition-colors
                      ${isActive ? 'text-brand-orange' : 'text-brand-black hover:text-brand-orange'}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            );
          })}

          <div className="pt-6">
            <Link
              href={localHref("/contact-us")}
              className="btn-dreamlab w-full text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Consult Now
            </Link>
          </div>

          <div className="pt-4 flex justify-center">
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}
