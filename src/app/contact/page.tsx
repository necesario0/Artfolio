import Link from 'next/link';
import type { ReactNode } from 'react';
import { getCommissionData } from '@/lib/siteSettings';
import { optionalText, resolveContactContent } from '@/lib/siteContent';
import DiscordCard from './DiscordCard';
import RequestMessage from './RequestMessage';
import {
  ArtStationIcon,
  DocumentIcon,
  ExternalIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  XIcon,
} from './icons';
import styles from './page.module.css';

function LinkCard({
  href,
  icon,
  platform,
  handle,
  external = true,
  download,
}: {
  href: string;
  icon: ReactNode;
  platform: string;
  handle: string;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      className={styles.card}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: '' } : {})}
    >
      <span className={styles.iconWrapper}>{icon}</span>
      <span className={styles.cardContent}>
        <span className={styles.platform}>{platform}</span>
        <span className={styles.handle}>{handle}</span>
      </span>
      {external && (
        <span className={styles.cardAction}>
          <ExternalIcon />
          <span className="visually-hidden">(opens in a new tab)</span>
        </span>
      )}
    </a>
  );
}

function requestMessageFor(tier?: string): string {
  return tier
    ? `Hi! I'd like to request a ${tier} commission.\nCharacter references: \nDetails (pose, expression, anything else): `
    : `Hi! I'd like to request a commission.\nTier: \nCharacter references: \nDetails (pose, expression, anything else): `;
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const [{ settings, commissionsOpen, tiers }, params] = await Promise.all([getCommissionData(), searchParams]);
  const contact = resolveContactContent(settings);

  // Only accept a tier that exists in Sanity, using its canonical name.
  const tierParam = typeof params.tier === 'string' ? params.tier.trim().toLowerCase() : '';
  const tier = tierParam ? tiers.find((t) => t.name.trim().toLowerCase() === tierParam)?.name : undefined;

  const reopeningNote = optionalText(settings?.reopeningNote);
  const email = optionalText(settings?.email);
  const cvUrl = optionalText(settings?.cvUrl);
  const artstationUrl = optionalText(settings?.artstationUrl);
  const linkedinUrl = optionalText(settings?.linkedinUrl);
  const hasWorkLinks = Boolean(email || cvUrl || artstationUrl || linkedinUrl);

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Get in Touch</h1>
        <p className={styles.message}>{contact.contactIntro}</p>
      </header>

      <div className={styles.doors}>
        <section id="commissions" className={styles.door} aria-labelledby="commissions-heading">
          <h2 id="commissions-heading" className={styles.doorTitle}>
            Commissions
          </h2>
          <p className={styles.status}>
            <span className={commissionsOpen ? styles.statusOpen : styles.statusClosed}>
              {commissionsOpen ? 'Open' : 'Closed'}
            </span>
            <span>
              {commissionsOpen ? (
                <>
                  I am taking new requests.{' '}
                  <Link href="/commission" className={styles.inlineLink}>
                    See tiers, prices and terms
                  </Link>
                </>
              ) : (
                'I am not taking new requests right now.'
              )}
            </span>
          </p>
          {!commissionsOpen && reopeningNote && <p className={styles.reopeningNote}>{reopeningNote}</p>}

          {commissionsOpen ? (
            <>
              <h3 className={styles.subTitle}>What to send</h3>
              <ul className={styles.checklist}>
                {contact.requestChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3 className={styles.subTitle}>
                {tier ? `Your request for ${tier}, ready to paste` : "A request, ready to paste"}
              </h3>
              <RequestMessage message={requestMessageFor(tier)} />
              <p className={styles.sendHint}>Send it to me on Discord or X:</p>
            </>
          ) : (
            <p className={styles.sendHint}>Follow me on X to hear when they reopen, or say hello on Discord.</p>
          )}

          <div className={styles.cardStack}>
            <DiscordCard username={contact.discordUsername} />
            <LinkCard
              href={`https://x.com/${contact.xHandle}`}
              icon={<XIcon />}
              platform="X / Twitter"
              handle={`@${contact.xHandle}`}
            />
          </div>
        </section>

        <section id="work" className={styles.door} aria-labelledby="work-heading">
          <h2 id="work-heading" className={styles.doorTitle}>
            Work inquiries
          </h2>
          <p className={styles.doorIntro}>{contact.workIntro}</p>
          {hasWorkLinks ? (
            <div className={styles.cardStack}>
              {email && (
                <LinkCard href={`mailto:${email}`} icon={<MailIcon />} platform="Email" handle={email} external={false} />
              )}
              {cvUrl && <LinkCard href={cvUrl} icon={<DocumentIcon />} platform="CV" handle="Download PDF" />}
              {artstationUrl && (
                <LinkCard href={artstationUrl} icon={<ArtStationIcon />} platform="ArtStation" handle="View portfolio" />
              )}
              {linkedinUrl && (
                <LinkCard href={linkedinUrl} icon={<LinkedInIcon />} platform="LinkedIn" handle="View profile" />
              )}
            </div>
          ) : (
            <p className={styles.doorIntro}>Message me on Discord or X and I will get back to you.</p>
          )}
        </section>
      </div>

      <footer className={styles.signoff}>
        <p className={styles.signature}>chilovesyuu</p>
        <div className={styles.credit}>
          <p className={styles.creditText}>
            Special thanks to my husband for developing this site. You can reach him on Instagram.
          </p>
          <a
            href="https://instagram.com/necesario_0"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.creditCard}
          >
            <span className={styles.creditIcon}>
              <InstagramIcon size={18} />
            </span>
            <span className={styles.creditLabel}>
              <span className={styles.creditPlatform}>Instagram</span>
              <span className={styles.creditHandle}>@necesario_0</span>
            </span>
            <ExternalIcon size={16} />
            <span className="visually-hidden">(opens in a new tab)</span>
          </a>
        </div>
      </footer>
    </main>
  );
}
