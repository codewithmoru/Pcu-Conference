import { useEffect, useRef, useState } from 'react';

interface QrCodeFrameProps {
  /** 'dark' for crimson/dark backgrounds (transparent padded frame with thin white border),
   *  'light' for white/light backgrounds (compact brand backing so the thin white border stays crisp). */
  variant?: 'dark' | 'light';
  /** Width utility classes controlling the outer QR frame size. */
  className?: string;
}

export default function QrCodeFrame({
  variant = 'dark',
  className = '',
}: QrCodeFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [hasScanned, setHasScanned] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasScanned(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const innerFrame = (
    <div
      ref={frameRef}
      className={`qr-payment-frame ${hasScanned ? 'qr-scan-once' : ''} ${
        variant === 'light' ? 'qr-payment-frame--on-backing' : ''
      } ${variant === 'dark' ? className : 'w-full'}`}
    >
      <div className="qr-payment-inner">
        <img
          src="/qr-code.webp"
          alt="QR code for IEEE IM3-2027 paper submission link"
          className="qr-payment-img"
        />
        <span className="qr-scan-line" aria-hidden="true" />
      </div>
    </div>
  );

  if (variant === 'light') {
    return (
      <div className={`qr-payment-backing ${className}`}>{innerFrame}</div>
    );
  }

  return innerFrame;
}
