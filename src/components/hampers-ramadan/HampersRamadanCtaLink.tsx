'use client';

import Link from 'next/link';
import type { MouseEvent, ReactNode } from 'react';
import { buildThankyouUrl } from '@/lib/lead-routing';
import { getLeadSource } from '@/lib/lead-source';
import { trackHampersEvent } from './analytics';

interface HampersRamadanCtaLinkProps {
  href?: string;
  eventName: 'hampers_cta_click' | 'hampers_calculator_open' | 'hampers_calculator_cta_click';
  ctaId: string;
  message?: string;
  className: string;
  children: ReactNode;
  mode?: 'whatsapp' | 'anchor';
}

/**
 * CTA native Next.js yang merutekan ke endpoint konsultasi/WhatsApp terverifikasi Dreamlab
 * (/thankyou/google/ via buildThankyouUrl) beserta penerusan atribusi & event analytics.
 */
export default function HampersRamadanCtaLink({
  href = '/thankyou/google/',
  eventName,
  ctaId,
  message = 'Saya tertarik konsultasi Jasa Maklon Hampers Ramadan 2027 custom brand bersama Dreamlab.',
  className,
  children,
  mode = 'whatsapp',
}: HampersRamadanCtaLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    trackHampersEvent(eventName, {
      cta_id: ctaId,
      cta_label: typeof children === 'string' ? children : ctaId,
    });

    if (mode === 'anchor') {
      return;
    }

    e.preventDefault();
    const pathname = typeof window !== 'undefined' ? window.location.pathname : '/jasa-maklon-hampers-ramadan/';
    const source = getLeadSource(pathname);
    const targetUrl = buildThankyouUrl({
      source,
      ctx: 'jasa maklon hampers Ramadan 2027',
      msg: message,
      from: pathname.slice(0, 500),
      cta: ctaId,
    });
    window.location.assign(targetUrl);
  };

  return (
    <Link
      href={href}
      rel={mode === 'whatsapp' ? 'nofollow' : undefined}
      onClick={handleClick}
      data-event={eventName}
      className={className}
    >
      {children}
    </Link>
  );
}
