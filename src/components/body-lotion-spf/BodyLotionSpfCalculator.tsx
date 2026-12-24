'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { buildThankyouUrl } from '@/lib/lead-routing';
import { getLeadSource } from '@/lib/lead-source';
import styles from './BodyLotionSpfCalculator.module.css';

interface CalcState {
  formula: string;
  packaging: string;
  testing: string;
  development: string;
  quantity: string;
  sellingPrice: string;
  marketing: string;
  fee: string;
  operations: string;
}

const DEFAULTS: CalcState = {
  formula: '25000',
  packaging: '5000',
  testing: '',
  development: '',
  quantity: '1000',
  sellingPrice: '99000',
  marketing: '25',
  fee: '10',
  operations: '10',
};

const PAGE_PATH = '/maklon-body-lotion-spf/';

type AnalyticsWindow = Window & {
  dataLayer?: Array<Record<string, unknown>>;
  gtag?: (command: string, action: string, params?: Record<string, unknown>) => void;
};

function trackSpfEvent(eventName: string, extra: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const win = window as AnalyticsWindow;
  try {
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({ event: eventName, page_path: PAGE_PATH, ...extra });
  } catch {
    // Abaikan error storage agar UI tetap responsif.
  }
  try {
    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, {
        event_category: 'maklon_body_lotion_spf',
        page_path: PAGE_PATH,
        ...extra,
      });
    }
  } catch {
    // Abaikan error gtag.
  }
}

function parseNonNegNumber(raw: string): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(1e12, Math.floor(n));
}

function parsePositiveInt(raw: string): number {
  const n = Math.floor(Number(raw));
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.min(1e9, n);
}

function parsePct(raw: string): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(100, n);
}

function formatIdr(n: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);
}

export default function BodyLotionSpfCalculator() {
  const [state, setState] = useState<CalcState>(DEFAULTS);
  const usedRef = useRef(false);

  const metrics = useMemo(() => {
    const formula = parseNonNegNumber(state.formula);
    const packaging = parseNonNegNumber(state.packaging);
    const testingEmpty = state.testing.trim() === '';
    const developmentEmpty = state.development.trim() === '';
    const testing = testingEmpty ? 0 : parseNonNegNumber(state.testing);
    const development = developmentEmpty ? 0 : parseNonNegNumber(state.development);
    const quantity = parsePositiveInt(state.quantity);
    const sellingPrice = parseNonNegNumber(state.sellingPrice);
    const marketing = parsePct(state.marketing);
    const fee = parsePct(state.fee);
    const operations = parsePct(state.operations);

    const totalPct = marketing + fee + operations;
    const unitCost = formula + packaging;
    const capital = quantity * unitCost + testing + development;
    const effectiveHPP = quantity > 0 ? capital / quantity : 0;
    const revenue = quantity * sellingPrice;
    const remaining = revenue * (1 - totalPct / 100) - capital;
    const margin = revenue > 0 ? (remaining / revenue) * 100 : 0;

    const warnings: string[] = [];
    if (quantity <= 0) {
      warnings.push('Jumlah produksi harus bilangan bulat lebih dari 0.');
    }
    if (totalPct > 100) {
      warnings.push(
        `Total persentase marketing, marketplace fee, dan logistik (${totalPct.toLocaleString('id-ID', { maximumFractionDigits: 1 })}%) melebihi 100%.`,
      );
    }
    if (sellingPrice === 0) {
      warnings.push('Harga jual bernilai Rp0. Masukkan target harga jual untuk menghitung potensi omzet dan margin.');
    }
    if (testingEmpty || developmentEmpty) {
      warnings.push(
        'Kolom Total pengujian dan/atau Pengembangan & legalitas masih kosong (belum diisi). Angka simulasi bukan biaya nol resmi.',
      );
    }

    const canShowStackedBar =
      quantity > 0 && revenue > 0 && totalPct <= 100 && remaining >= 0 && margin >= 0;

    const capitalPct = revenue > 0 ? Math.min(100, (capital / revenue) * 100) : 0;
    const opsPct = revenue > 0 ? Math.min(100 - capitalPct, totalPct) : 0;
    const marginPct = Math.max(0, 100 - capitalPct - opsPct);

    return {
      quantity,
      unitCost,
      capital,
      effectiveHPP,
      revenue,
      remaining,
      margin,
      totalPct,
      warnings,
      canShowStackedBar,
      capitalPct,
      opsPct,
      marginPct,
      testingEmpty,
      developmentEmpty,
    };
  }, [state]);

  const handleFieldChange = (field: keyof CalcState, raw: string) => {
    setState((prev) => ({ ...prev, [field]: raw }));
    if (!usedRef.current) {
      usedRef.current = true;
      trackSpfEvent('body_lotion_spf_calculator_used', { field });
    }
  };

  const handleReset = () => {
    setState(DEFAULTS);
  };

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackSpfEvent('body_lotion_spf_cta_click', {
      cta_label: 'Konsultasi Formula & Cek Harga Maklon',
    });
    const pathname = typeof window !== 'undefined' ? window.location.pathname : PAGE_PATH;
    const source = getLeadSource(pathname);
    const qtyLabel = metrics.quantity > 0 ? metrics.quantity.toLocaleString('id-ID') : '0';
    const msg = `Saya tertarik konsultasi formula, estimasi biaya uji SPF, dan harga maklon body lotion SPF (${qtyLabel} pcs, simulasi modal sementara ${formatIdr(metrics.capital)}).`;
    const url = buildThankyouUrl({
      source,
      ctx: 'maklon body lotion SPF',
      msg,
      from: pathname.slice(0, 500),
      cta: 'body_lotion_spf_calculator',
    });
    window.location.assign(url);
  };

  return (
    <section
      className={styles.calculator}
      id="kalkulator-spf"
      aria-labelledby="spf-calc-title"
    >
      <span className={styles.eyebrow}>SIMULASI MODAL &amp; HPP</span>
      <h3 id="spf-calc-title">Kalkulator Simulasi Modal Maklon Body Lotion SPF</h3>
      <p className={styles.subtitle}>
        Sesuaikan asumsi biaya produksi, pengujian, dan biaya kanal penjualan. Bukan quotation resmi
        Dreamlab.
      </p>

      <div className={styles.fields}>
        <label htmlFor="spf-formula">
          Formula per pcs (Rp)
          <input
            id="spf-formula"
            type="number"
            min={0}
            step={500}
            inputMode="numeric"
            value={state.formula}
            onChange={(e) => handleFieldChange('formula', e.target.value)}
          />
        </label>
        <label htmlFor="spf-packaging">
          Kemasan per pcs (Rp)
          <input
            id="spf-packaging"
            type="number"
            min={0}
            step={500}
            inputMode="numeric"
            value={state.packaging}
            onChange={(e) => handleFieldChange('packaging', e.target.value)}
          />
        </label>
        <label htmlFor="spf-testing">
          Total pengujian (Rp)
          <input
            id="spf-testing"
            type="number"
            min={0}
            step={50000}
            inputMode="numeric"
            placeholder="Belum diisi"
            value={state.testing}
            onChange={(e) => handleFieldChange('testing', e.target.value)}
          />
        </label>
        <label htmlFor="spf-dev">
          Pengembangan &amp; legalitas (Rp)
          <input
            id="spf-dev"
            type="number"
            min={0}
            step={50000}
            inputMode="numeric"
            placeholder="Belum diisi"
            value={state.development}
            onChange={(e) => handleFieldChange('development', e.target.value)}
          />
        </label>
        <label htmlFor="spf-qty">
          Jumlah produksi (pcs)
          <input
            id="spf-qty"
            type="number"
            min={1}
            step={100}
            inputMode="numeric"
            value={state.quantity}
            onChange={(e) => handleFieldChange('quantity', e.target.value)}
          />
        </label>
        <label htmlFor="spf-price">
          Harga jual per pcs (Rp)
          <input
            id="spf-price"
            type="number"
            min={0}
            step={1000}
            inputMode="numeric"
            value={state.sellingPrice}
            onChange={(e) => handleFieldChange('sellingPrice', e.target.value)}
          />
        </label>
        <label htmlFor="spf-mkt">
          Marketing (%)
          <input
            id="spf-mkt"
            type="number"
            min={0}
            max={100}
            step={1}
            inputMode="decimal"
            value={state.marketing}
            onChange={(e) => handleFieldChange('marketing', e.target.value)}
          />
        </label>
        <label htmlFor="spf-fee">
          Marketplace fee (%)
          <input
            id="spf-fee"
            type="number"
            min={0}
            max={100}
            step={1}
            inputMode="decimal"
            value={state.fee}
            onChange={(e) => handleFieldChange('fee', e.target.value)}
          />
        </label>
        <label htmlFor="spf-ops">
          Logistik &amp; operasional (%)
          <input
            id="spf-ops"
            type="number"
            min={0}
            max={100}
            step={1}
            inputMode="decimal"
            value={state.operations}
            onChange={(e) => handleFieldChange('operations', e.target.value)}
          />
        </label>
      </div>

      {metrics.warnings.length > 0 && (
        <div className={styles.warningBox} role="alert">
          <strong>Catatan input simulasi:</strong>
          <ul>
            {metrics.warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.results} aria-live="polite">
        <div className={styles.primaryResult}>
          <small>
            Modal produksi{' '}
            {metrics.testingEmpty && metrics.developmentEmpty
              ? 'tanpa biaya tetap pengujian & legalitas'
              : 'termasuk biaya tetap yang diisi'}
          </small>
          <strong>{formatIdr(metrics.capital)}</strong>
        </div>
        <div>
          <small>HPP efektif sementara</small>
          <strong>{metrics.quantity > 0 ? `${formatIdr(metrics.effectiveHPP)}/pcs` : '—'}</strong>
        </div>
        <div>
          <small>Potensi omzet</small>
          <strong>{formatIdr(metrics.revenue)}</strong>
        </div>
        <div>
          <small>Sisa setelah biaya teralokasi</small>
          <strong style={{ color: metrics.remaining < 0 ? '#b42318' : '#172b45' }}>
            {formatIdr(metrics.remaining)}
          </strong>
        </div>
        <div>
          <small>Margin sementara</small>
          <strong style={{ color: metrics.margin < 0 ? '#b42318' : '#172b45' }}>
            {metrics.revenue > 0
              ? `${metrics.margin.toLocaleString('id-ID', { maximumFractionDigits: 1 })}%`
              : '—'}
          </strong>
        </div>
      </div>

      {metrics.canShowStackedBar ? (
        <>
          <div className={styles.stackedBar} aria-hidden="true">
            <span className={styles.segCapital} style={{ width: `${metrics.capitalPct}%` }} />
            <span className={styles.segOps} style={{ width: `${metrics.opsPct}%` }} />
            <span className={styles.segMargin} style={{ width: `${metrics.marginPct}%` }} />
          </div>
          <div className={styles.legend}>
            <span className={styles.legendItem}>
              <span className={styles.dot} style={{ background: '#172b45' }} />
              Modal produksi ({metrics.capitalPct.toLocaleString('id-ID', { maximumFractionDigits: 1 })}%)
            </span>
            <span className={styles.legendItem}>
              <span className={styles.dot} style={{ background: '#5b93d6' }} />
              Marketing, fee &amp; ops ({metrics.opsPct.toLocaleString('id-ID', { maximumFractionDigits: 1 })}%)
            </span>
            <span className={styles.legendItem}>
              <span className={styles.dot} style={{ background: '#f29710' }} />
              Sisa margin ({metrics.marginPct.toLocaleString('id-ID', { maximumFractionDigits: 1 })}%)
            </span>
          </div>
        </>
      ) : (
        <div className={styles.deficitBar} role="status">
          {metrics.remaining < 0
            ? `Simulasi defisit ${formatIdr(Math.abs(metrics.remaining))}: total modal produksi dan biaya kanal melebihi potensi omzet.`
            : 'Sesuaikan harga jual dan jumlah produksi di atas nol untuk menampilkan proporsi biaya.'}
        </div>
      )}

      <p className={styles.note}>
        Simulasi mengasumsikan seluruh unit terjual. Biaya pengujian dan pengembangan yang belum
        diisi tidak diperhitungkan sebagai biaya resmi nol; pajak, retur, dan biaya lain belum
        tercakup.
      </p>

      <div className={styles.actions}>
        <Link
          href="/thankyou/google/"
          rel="nofollow"
          onClick={handleCtaClick}
          className={styles.btn}
        >
          Konsultasi Formula &amp; Cek Harga Maklon &rarr;
        </Link>
        <button type="button" onClick={handleReset} className={styles.reset}>
          Reset ke default
        </button>
      </div>
    </section>
  );
}
