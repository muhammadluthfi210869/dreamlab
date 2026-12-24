"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { fireConversion } from "@/lib/tracking";
import {
  assignLeadViaClient,
  type LeadAssignmentResponse,
} from "@/lib/lead-assignment-client";
import { normalizeLeadSource } from "@/lib/lead-source";
import { getActiveBusdev } from "@/lib/busdev";

type ThankYouRoundRobinProps = {
  defaultSource: string;
  title: string;
  description: string;
  message?: string;
  messageMap?: Record<string, string>;
  channelLabel?: string;
  ctaLabel?: string;
};

const GOOGLE_ADS_ID = "AW-10940853039";
const GOOGLE_ADS_CONVERSION_SEND_TO = "AW-10940853039/hTv7CJOs-OwaEK_WgOEo";
const REDIRECT_DELAY_MS = 1800;

export function ThankYouRoundRobin({
  defaultSource,
  title,
  description,
  message,
  messageMap,
  ctaLabel = "KONSULTASI BRAND ANDA SEKARANG",
}: ThankYouRoundRobinProps) {

  const [assignment, setAssignment] = useState<LeadAssignmentResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [navigated, setNavigated] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Conversion tracking awal (Google Ads & Meta Pixel)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const resolvedSource = params.get("source") || defaultSource;
    const inquiry = params.get("inquiry")?.trim() || undefined;
    const eventId = params.get("event_id")?.trim() || inquiry;

    fireConversion(resolvedSource, inquiry);

    if (normalizeLeadSource(resolvedSource) === "google-ads") {
      const win = window as unknown as {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
      };
      win.dataLayer = win.dataLayer || [];
      if (typeof win.gtag !== "function") {
        win.gtag = function () {
          // eslint-disable-next-line prefer-rest-params
          win.dataLayer?.push(arguments);
        };
      }
      if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]') && !document.getElementById("gads-aw-script")) {
        const s = document.createElement("script");
        s.id = "gads-aw-script";
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`;
        document.head.appendChild(s);
        win.gtag("js", new Date());
      }
      win.gtag("config", GOOGLE_ADS_ID, {
        linker: { domains: ["dreamlab.id"] },
      });

      const dedupeKey = `dl_gads_conv_${eventId || "session"}`;
      let alreadySent = false;
      try {
        alreadySent = typeof sessionStorage !== "undefined" && sessionStorage.getItem(dedupeKey) === "1";
        if (!alreadySent && typeof sessionStorage !== "undefined") {
          sessionStorage.setItem(dedupeKey, "1");
        }
      } catch {
        /* ignore storage errors */
      }

      if (!alreadySent) {
        win.gtag("event", "conversion", {
          send_to: GOOGLE_ADS_CONVERSION_SEND_TO,
          value: 1.0,
          currency: "IDR",
          ...(eventId ? { transaction_id: eventId } : {}),
        });
        win.gtag("event", "generate_lead", {
          event_category: "lead",
          event_label: resolvedSource,
          ...(eventId ? { event_id: eventId } : {}),
          value: 1,
        });
      }
    }
  }, [defaultSource]);

  // Assignment via POST /api/leads/assign (Backend terpusat, tanpa localStorage)
  useEffect(() => {
    let cancelled = false;

    const params = new URLSearchParams(window.location.search);
    const resolvedSource = params.get("source") || defaultSource;
    const intentSource = params.get("source") || "";
    const fromParam = params.get("from") || undefined;
    const eventIdParam = params.get("event_id") || undefined;

    // Tentukan messageKey jika cocok dengan map
    let messageKey: string | undefined = undefined;
    if (intentSource && messageMap && messageMap[intentSource]) {
      messageKey = intentSource;
    }

    // Check if coming from Smart Qualification Form (avoids duplicate lead assignment)
    const qualifiedWaUrl =
      params.get("wa_url") ||
      (typeof sessionStorage !== "undefined"
        ? sessionStorage.getItem("dl_qualified_wa_url")
        : null);

    if (qualifiedWaUrl) {
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.removeItem("dl_qualified_wa_url");
      }
      const activeList = getActiveBusdev();
      const isUrlActive = activeList.some((b) => qualifiedWaUrl.includes(b.phone));
      const safeWaUrl = isUrlActive
        ? qualifiedWaUrl
        : qualifiedWaUrl.replace(/wa\.me\/[0-9]+/, `wa.me/${activeList[0].phone}`);
      const rawSalesName = params.get("sales_name") || "Business Consultant Dreamlab";
      const safeSalesName = /irma/i.test(rawSalesName) ? activeList[0].name : rawSalesName;
      setAssignment({
        success: true,
        assignmentId: params.get("inquiry") || "QUALIFIED",
        source: resolvedSource,
        sales: {
          id: "0",
          name: safeSalesName,
          phone: isUrlActive ? params.get("sales_phone") || undefined : activeList[0].phone,
        },
        whatsappUrl: safeWaUrl,
      });
      setLoading(false);
      return;
    }

    setError(null);
    setLoading(true);

    const sessionLanding = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("pilot_landing_page") : null;
    const sessionReferrer = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("pilot_referrer") : null;

    assignLeadViaClient({
      eventId: eventIdParam,
      source: resolvedSource,
      landingPage: fromParam || sessionLanding || window.location.pathname,
      referrer: document.referrer || sessionReferrer || undefined,
      utmSource: params.get("utm_source") || (typeof sessionStorage !== "undefined" ? sessionStorage.getItem("utm_source") : null) || undefined,
      utmMedium: params.get("utm_medium") || (typeof sessionStorage !== "undefined" ? sessionStorage.getItem("utm_medium") : null) || undefined,
      utmCampaign: params.get("utm_campaign") || (typeof sessionStorage !== "undefined" ? sessionStorage.getItem("utm_campaign") : null) || undefined,
      messageKey,
    })
      .then((res) => {
        if (cancelled) return;
        setAssignment(res);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setLoading(false);
        const msg = err instanceof Error ? err.message : "Gagal menghubungkan ke Business Development";
        setError(msg);
      });

    return () => {
      cancelled = true;
    };
  }, [defaultSource, messageMap, retryCount]);

  const redirectToWhatsApp = useCallback(() => {
    if (!assignment || !assignment.whatsappUrl || navigated) return;
    setNavigated(true);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    window.location.href = assignment.whatsappUrl;
  }, [assignment, navigated]);

  // Auto-redirect setelah assignment siap (hanya sekali, beri jeda agar pixel & Google Ads conversion selesai terkirim)
  useEffect(() => {
    if (!assignment || !assignment.whatsappUrl || navigated) return;

    timerRef.current = setTimeout(() => {
      redirectToWhatsApp();
    }, REDIRECT_DELAY_MS);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [assignment, navigated, redirectToWhatsApp]);

  const isReady = Boolean(assignment) && !navigated;

  return (
    <div className="landing-page-ads min-h-screen bg-[#FAF9F6] text-brand-black font-sans selection:bg-brand-orange selection:text-white flex flex-col">
      <header className="w-full bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <Image
              src="/assets/images/cropped-Logo-Dreamlab-Maklon-Kosmetik-.webp"
              alt="Dreamlab Logo"
              width={160}
              height={52}
              className="h-10 sm:h-12 w-auto object-contain"
              priority
            />
          </Link>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-16 md:py-20">
        <div className="max-w-lg w-full mx-auto text-center space-y-6 md:space-y-8">
          <div className="w-20 h-20 rounded-full bg-brand-orange/10 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-brand-orange" />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-brand-black tracking-tight leading-[1.1] uppercase font-display">
              {title}
            </h1>
            <p className="text-sm md:text-base text-neutral-500 leading-relaxed max-w-md mx-auto font-medium">
              {description}
            </p>
          </div>

          <div className="space-y-4 pt-2">
            {!error && (
              <button
                type="button"
                onClick={redirectToWhatsApp}
                disabled={!isReady}
                className="btn-wa inline-flex items-center justify-center gap-3 px-10 py-5 rounded-[50px] font-extrabold text-sm sm:text-base uppercase tracking-wider transition-all duration-300 shadow-lg hover:scale-[1.03] active:scale-95 w-full sm:w-auto min-w-[320px]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>{ctaLabel}</span>
              </button>
            )}

            {loading && (
              <p className="text-xs text-neutral-400 font-medium animate-pulse">
                Menyiapkan tim kami...
              </p>
            )}

            {error && (
              <div className="space-y-4 pt-2">
                <a
                  href={`https://wa.me/${getActiveBusdev()[0].phone}?text=${encodeURIComponent(message || "Halo Dreamlab, saya ingin konsultasi produk")}`}
                  className="btn-wa inline-flex items-center justify-center gap-3 px-10 py-5 rounded-[50px] font-extrabold text-sm sm:text-base uppercase tracking-wider transition-all duration-300 shadow-lg hover:scale-[1.03] active:scale-95 text-white min-w-[320px]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>Hubungi WhatsApp Sekarang</span>
                </a>
                <div className="flex items-center justify-center gap-2 pt-1">
                  <p className="text-xs text-neutral-400 font-medium">
                    Sistem round-robin lambat?
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        try {
                          window.sessionStorage.removeItem("dreamlab_lead_event_id");
                        } catch { }
                      }
                      setRetryCount((c) => c + 1);
                    }}
                    className="text-xs text-brand-orange font-bold hover:underline"
                  >
                    Coba Hubungkan Ulang
                  </button>
                </div>
              </div>
            )}

            {isReady && (
              <div className="flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-xs text-neutral-400 font-medium">
                  Menghubungkan Anda ke tim kami...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="py-8 border-t border-gray-100 bg-white/50">
        <div className="container-custom text-center space-y-3">
          <Image
            src="/assets/images/cropped-Logo-Dreamlab-Maklon-Kosmetik-.webp"
            alt="Dreamlab Logo"
            width={100}
            height={32}
            className="h-7 w-auto mx-auto object-contain"
          />
          <p className="text-[9px] font-medium text-brand-black/30 tracking-wide uppercase">
            © PT Karya Impian Laboratoris. All Rights Reserved.
          </p>
        </div>
      </footer>

      <style>{`
        .btn-wa {
          display: inline-flex;
          padding: 18px 32px;
          background-color: #25d366;
          color: white;
          border-radius: 50px;
          font-weight: 800;
          border: none;
          cursor: pointer;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          text-decoration: none;
          box-shadow: 0 4px 20px rgba(37, 211, 102, 0.35);
        }
        .btn-wa:hover:not(:disabled) {
          background-color: #1da851;
          box-shadow: 0 6px 28px rgba(37, 211, 102, 0.45);
        }
        .btn-wa:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}

