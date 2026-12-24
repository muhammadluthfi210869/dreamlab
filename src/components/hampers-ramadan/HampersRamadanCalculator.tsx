'use client';

import { useMemo, useRef, useState } from 'react';
import HampersRamadanCtaLink from './HampersRamadanCtaLink';
import { trackHampersEvent } from './analytics';
import styles from './HampersRamadan.module.css';

const DEFAULTS = {
  a: 20000,
  b: 25000,
  c: 15000,
  pack: 12000,
  qty: 500,
  price: 149000,
};

function sanitizeInt(raw: string): number {
  const n = Math.floor(Number(raw) || 0);
  return Math.max(0, Math.min(1e12, n));
}

function formatIdr(n: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);
}

export default function HampersRamadanCalculator() {
  const [values, setValues] = useState(DEFAULTS);
  const usedRef = useRef(false);

  const metrics = useMemo(() => {
    const cost = values.a + values.b + values.c + values.pack;
    const capital = cost * values.qty;
    const revenue = values.price * values.qty;
    const profit = (values.price - cost) * values.qty;
    const marginText = values.price
      ? `${(((values.price - cost) / values.price) * 100).toLocaleString('id-ID', {
          maximumFractionDigits: 1,
        })}%`
      : '—';
    const costWidth = values.price ? Math.min(100, (cost / values.price) * 100) : 0;
    const barLabel =
      values.price === 0
        ? 'Masukkan harga jual untuk menghitung margin.'
        : values.price < cost
          ? 'Harga jual di bawah HPP.'
          : 'Biru: HPP · Orange: laba kotor';
    const profitColor = values.price < cost ? '#b42318' : '#172b45';

    return {
      cost,
      capital,
      revenue,
      profit,
      marginText,
      costWidth,
      barLabel,
      profitColor,
    };
  }, [values]);

  const handleInput = (field: keyof typeof DEFAULTS, raw: string) => {
    setValues((prev) => ({
      ...prev,
      [field]: sanitizeInt(raw),
    }));
    if (!usedRef.current) {
      usedRef.current = true;
      trackHampersEvent('hampers_calculator_used', { field });
    }
  };

  const handleReset = () => {
    setValues(DEFAULTS);
  };

  const dynamicMessage = `Saya ingin konsultasi estimasi harga produksi hampers Ramadan 2027 untuk ${values.qty} set (simulasi HPP per set ${formatIdr(metrics.cost)}, estimasi modal ${formatIdr(metrics.capital)}).`;

  return (
    <section className={styles.calculator} id="kalkulator" aria-labelledby="calc-title">
      <span className={styles.eyebrow}>PRODUCTION PLANNER</span>
      <h3 id="calc-title">Kalkulator Modal Hampers Ramadan</h3>
      <p>Ubah asumsi biaya untuk merencanakan anggaran. Bukan quotation resmi Dreamlab.</p>

      <div className={styles.fields}>
        <label htmlFor="hr-a">
          HPP produk 1 (Rp)
          <input
            id="hr-a"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            value={values.a}
            onChange={(e) => handleInput('a', e.target.value)}
          />
        </label>
        <label htmlFor="hr-b">
          HPP produk 2 (Rp)
          <input
            id="hr-b"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            value={values.b}
            onChange={(e) => handleInput('b', e.target.value)}
          />
        </label>
        <label htmlFor="hr-c">
          HPP produk 3 (Rp)
          <input
            id="hr-c"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            value={values.c}
            onChange={(e) => handleInput('c', e.target.value)}
          />
        </label>
        <label htmlFor="hr-pack">
          Gift box &amp; kemasan (Rp)
          <input
            id="hr-pack"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            value={values.pack}
            onChange={(e) => handleInput('pack', e.target.value)}
          />
        </label>
        <label htmlFor="hr-qty">
          Jumlah hampers (set)
          <input
            id="hr-qty"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            value={values.qty}
            onChange={(e) => handleInput('qty', e.target.value)}
          />
        </label>
        <label htmlFor="hr-price">
          Harga jual per set (Rp)
          <input
            id="hr-price"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            value={values.price}
            onChange={(e) => handleInput('price', e.target.value)}
          />
        </label>
      </div>

      <div className={styles.results} aria-live="polite">
        <div className={styles.primaryResult}>
          <small>Estimasi modal produksi</small>
          <strong>{formatIdr(metrics.capital)}</strong>
        </div>
        <div>
          <small>HPP per set</small>
          <strong>{formatIdr(metrics.cost)}</strong>
        </div>
        <div>
          <small>Potensi omzet</small>
          <strong>{formatIdr(metrics.revenue)}</strong>
        </div>
        <div>
          <small>Potensi laba kotor</small>
          <strong style={{ color: metrics.profitColor }}>{formatIdr(metrics.profit)}</strong>
        </div>
        <div>
          <small>Gross margin</small>
          <strong>{metrics.marginText}</strong>
        </div>
      </div>

      <div className={styles.bar} aria-hidden="true">
        <span style={{ width: `${metrics.costWidth}%` }} />
      </div>
      <p className={styles.note}>{metrics.barLabel}</p>
      <p className={styles.note}>
        Belum termasuk biaya pemasaran, admin marketplace, pajak, logistik dan biaya tambahan.
        Gross margin bukan laba bersih.
      </p>

      <div className={styles.calcActions}>
        <HampersRamadanCtaLink
          href="/thankyou/google/"
          eventName="hampers_calculator_cta_click"
          ctaId="hampers_calculator_cta"
          message={dynamicMessage}
          className={styles.btn}
        >
          Konsultasi Harga Produksi
        </HampersRamadanCtaLink>
        <button className={styles.reset} type="button" onClick={handleReset}>
          Reset simulasi
        </button>
      </div>
    </section>
  );
}
