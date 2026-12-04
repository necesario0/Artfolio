'use client';

import { useMemo, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/sanity/lib/image';
import type { CommissionTier } from '@/lib/siteSettings';
import type { OrderStep } from '@/lib/siteContent';
import Lightbox from '@/components/artwork/Lightbox';
import type { Artwork } from '@/lib/artwork';
import styles from './page.module.css';

interface CommissionClientProps {
  tiers: CommissionTier[];
  commissionsOpen: boolean;
  orderSteps: OrderStep[];
  paypalHandle: string;
  paymentAccountName?: string;
  currency?: string;
  turnaround?: string;
  xHandle: string;
  terms: ReactNode;
}

const FALLBACK_SIZE = { width: 600, height: 900 };

function sizeOf(tier: CommissionTier) {
  return tier.dimensions?.width && tier.dimensions?.height ? tier.dimensions : FALLBACK_SIZE;
}

/** A tier as a piece the shared lightbox can show: its example image, or its example animation. */
function tierAsArtwork(tier: CommissionTier): Artwork | null {
  if (!tier.image) return null;
  const size = sizeOf(tier);
  return {
    _id: tier._id,
    title: tier.name,
    type: tier.videoUrl ? 'video' : 'image',
    image: { ...tier.image, alt: tier.image.alt ?? `${tier.name} commission example` },
    width: size.width,
    height: size.height,
    videoUrl: tier.videoUrl,
    videoType: tier.videoType,
    medium: 'Commission example',
    tags: [],
  };
}

function TierImage({ tier, width, className, sizes, priority }: {
  tier: CommissionTier;
  width: number;
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  if (!tier.image) return <span className={styles.imagePlaceholder} aria-hidden="true" />;
  const size = sizeOf(tier);
  return (
    <Image
      src={urlFor(tier.image).width(width).fit('max').url()}
      alt=""
      width={size.width}
      height={size.height}
      className={className}
      sizes={sizes}
      preload={priority}
    />
  );
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}

export default function CommissionClient({
  tiers,
  commissionsOpen,
  orderSteps,
  paypalHandle,
  paymentAccountName,
  currency,
  turnaround,
  xHandle,
  terms,
}: CommissionClientProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  // Only tiers with an example can open full size; the lightbox steps through those.
  const examples = useMemo(
    () => tiers.flatMap((tier, index) => {
      const artwork = tierAsArtwork(tier);
      return artwork ? [{ artwork, tierIndex: index }] : [];
    }),
    [tiers],
  );
  const exampleIndex = examples.findIndex((example) => example.tierIndex === activeIndex);
  const touchStartX = useRef<number | null>(null);
  // The carousel remounts per tier, so focus returns to whichever center frame is current.
  const centerFrameRef = useRef<HTMLButtonElement>(null);

  const count = tiers.length;
  const current = tiers[activeIndex];
  const showSides = count >= 3;
  const leftTier = tiers[(activeIndex - 1 + count) % count];
  const rightTier = tiers[(activeIndex + 1) % count];

  const go = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + count) % count);
  };

  const requestHref = `/contact?tier=${encodeURIComponent(current.name)}#commissions`;
  // The request button sits under the second step and payment details under the last,
  // so clients only see where to pay after the request step.
  const requestStepIndex = Math.min(1, orderSteps.length - 1);
  const paymentStepIndex = orderSteps.length - 1;

  return (
    <>
      <div className={styles.leftSide}>
        <section
          className={styles.carouselRegion}
          aria-roledescription="carousel"
          aria-label="Commission examples"
          onKeyDown={(event) => {
            if (count < 2) return;
            if (event.key === 'ArrowLeft') {
              event.preventDefault();
              go(-1);
            } else if (event.key === 'ArrowRight') {
              event.preventDefault();
              go(1);
            }
          }}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const start = touchStartX.current;
            touchStartX.current = null;
            const end = event.changedTouches[0]?.clientX;
            if (start == null || end == null || count < 2) return;
            if (Math.abs(end - start) > 40) go(end < start ? 1 : -1);
          }}
        >
          <div className={styles.carousel} key={current._id}>
            {showSides && (
              <button
                type="button"
                className={`${styles.frame} ${styles.sideFrame} ${styles.sideLeft}`}
                onClick={() => go(-1)}
                aria-label={`Previous: ${leftTier.name}`}
                tabIndex={-1}
              >
                <TierImage tier={leftTier} width={300} className={styles.frameImage} sizes="100px" />
              </button>
            )}

            <button
              type="button"
              ref={centerFrameRef}
              className={`${styles.frame} ${styles.centerFrame}`}
              onClick={() => setLightboxOpen(true)}
              aria-label={`View the ${current.name} example full size`}
            >
              <TierImage
                tier={current}
                width={700}
                className={styles.frameImage}
                sizes="(max-width: 600px) 60vw, 320px"
                priority
              />
            </button>

            {showSides && (
              <button
                type="button"
                className={`${styles.frame} ${styles.sideFrame} ${styles.sideRight}`}
                onClick={() => go(1)}
                aria-label={`Next: ${rightTier.name}`}
                tabIndex={-1}
              >
                <TierImage tier={rightTier} width={300} className={styles.frameImage} sizes="100px" />
              </button>
            )}
          </div>

          <div className={styles.carouselNav}>
            {count > 1 && (
              <button type="button" className={styles.navButton} onClick={() => go(-1)} aria-label="Previous tier">
                <Chevron direction="left" />
              </button>
            )}
            <p className={styles.tierCaption} aria-live="polite">
              <span className={styles.typeLabel}>{current.name}</span>
              {count > 1 && (
                <span className={styles.tierPosition}>
                  <span className="visually-hidden">Tier </span>
                  {activeIndex + 1} / {count}
                </span>
              )}
            </p>
            {count > 1 && (
              <button type="button" className={styles.navButton} onClick={() => go(1)} aria-label="Next tier">
                <Chevron direction="right" />
              </button>
            )}
          </div>
          {current.image && <p className={styles.enlargeHint}>Select the image to see it full size</p>}
        </section>

        <section className={styles.priceSheet} aria-labelledby="price-sheet-heading">
          <h2 id="price-sheet-heading" className={styles.sectionTitle}>
            Price sheet
          </h2>
          <ul className={styles.priceRows}>
            {tiers.map((tier, index) => (
              <li key={tier._id}>
                <button
                  type="button"
                  className={styles.priceRow}
                  aria-pressed={index === activeIndex}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className={styles.priceTier}>{tier.name}</span>
                  <span className={styles.priceValues}>
                    {tier.prices.map((price, priceIndex) => (
                      <span key={priceIndex} className={styles.priceItem}>
                        {price.label && <span className={styles.priceLabel}>{price.label}</span>}
                        <span className={styles.priceValue}>{price.value}</span>
                      </span>
                    ))}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {(currency || turnaround) && (
            <dl className={styles.priceMeta}>
              {currency && (
                <div>
                  <dt>Prices in</dt>
                  <dd>{currency}</dd>
                </div>
              )}
              {turnaround && (
                <div>
                  <dt>Typical turnaround</dt>
                  <dd>{turnaround}</dd>
                </div>
              )}
            </dl>
          )}
        </section>
      </div>

      <div className={styles.rightSide}>
        <section aria-labelledby="how-to-heading">
          <h2 id="how-to-heading" className={styles.sectionTitle}>
            How to order
          </h2>
          <ol className={styles.steps}>
            {orderSteps.map((step, index) => (
              <li key={index} className={styles.step}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                {step.body && <p className={styles.stepBody}>{step.body}</p>}

                {index === requestStepIndex &&
                  (commissionsOpen ? (
                    <Link href={requestHref} className={styles.requestButton}>
                      Request {current.name}
                    </Link>
                  ) : (
                    <p className={styles.closedNotice}>
                      Requests are closed for now.{' '}
                      <a href={`https://x.com/${xHandle}`} target="_blank" rel="noopener noreferrer">
                        Follow @{xHandle} on X<span className="visually-hidden"> (opens in a new tab)</span>
                      </a>{' '}
                      to hear when they reopen, or browse the <Link href="/gallery">gallery</Link>.
                    </p>
                  ))}

                {index === paymentStepIndex && (
                  <div className={styles.paymentInfo}>
                    <Image src="/paypal-logo.png" alt="PayPal" width={24} height={24} className={styles.paymentLogo} />
                    <span className={styles.paymentHandle}>{paypalHandle}</span>
                    {paymentAccountName && (
                      <span className={styles.paymentName}>Payments go to {paymentAccountName}</span>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ol>
          <p className={styles.termsLink}>
            <a href="#terms">Read the full terms</a>
          </p>
        </section>

        {terms}
      </div>

      <Lightbox
        items={examples.map((example) => example.artwork)}
        index={lightboxOpen && exampleIndex >= 0 ? exampleIndex : null}
        onIndexChange={(index) => setActiveIndex(examples[index].tierIndex)}
        onClose={() => {
          setLightboxOpen(false);
          requestAnimationFrame(() => centerFrameRef.current?.focus({ preventScroll: true }));
        }}
        label="Commission example"
      />
    </>
  );
}
