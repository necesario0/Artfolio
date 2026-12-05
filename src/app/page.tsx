import Image from 'next/image';
import Link from 'next/link';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';
import { ARTWORK_PROJECTION, type Artwork } from '@/lib/artwork';
import { optionalText, resolveAboutContent, resolveContactContent } from '@/lib/siteContent';
import { getSiteSettings, isCommissionsOpen, type SiteSettings } from '@/lib/siteSettings';
import ToolBadge from '@/components/ToolBadge';
import SelectedWork from './SelectedWork';
import styles from './page.module.css';

export const revalidate = 0; // Always fetch fresh data

const HOME_SELECTED_LIMIT = 6;

const SELECTED_QUERY = `*[_id == "siteSettings"][0].selectedWork[]->${ARTWORK_PROJECTION}`;

async function getHomeData(): Promise<{ settings: SiteSettings | null; selected: Artwork[] }> {
  try {
    const [settings, selected] = await Promise.all([
      getSiteSettings(),
      client.fetch<(Artwork | null)[] | null>(SELECTED_QUERY),
    ]);
    return {
      settings,
      // Dangling references (a deleted artwork) come back as null.
      selected: (selected ?? [])
        .filter((artwork): artwork is Artwork => artwork !== null)
        .slice(0, HOME_SELECTED_LIMIT),
    };
  } catch (error) {
    // The home page still renders from its built-in text; commissions read as closed.
    console.error('Failed to load home page data', error);
    return { settings: null, selected: [] };
  }
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.arrow}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.pin}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.25" />
    </svg>
  );
}

export default async function Home() {
  const { settings, selected } = await getHomeData();
  const commissionsOpen = isCommissionsOpen(settings);
  const about = resolveAboutContent(settings);
  const contact = resolveContactContent(settings);
  const heroCaption = optionalText(settings?.heroCaption);
  // Her name line shows only when she has typed one in the Studio.
  const heroName = optionalText(settings?.artistName);
  const portrait = settings?.portrait?.asset ? settings.portrait : null;

  const email = optionalText(settings?.email);
  const cvUrl = optionalText(settings?.cvUrl);
  const artstationUrl = optionalText(settings?.artstationUrl);
  const linkedinUrl = optionalText(settings?.linkedinUrl);

  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroBgContainer}>
          {/* Her painting is the backdrop; the caption below credits it when she adds one. */}
          <Image src="/hero-bg.jpg" alt="" fill preload sizes="100vw" className={styles.heroBgImage} />
          <div className={styles.heroOverlay} />
        </div>

        <div className={styles.heroContent}>
          <div className={`${styles.pfpWrapper} ${styles.animate}`} style={{ animationDelay: '0.1s' }}>
            <Image
              src="/hero-pfp.jpg"
              alt="chilovesyuu profile picture"
              fill
              className={styles.pfpImage}
              loading="eager"
              sizes="160px"
            />
          </div>

          <h1 className={`${styles.heroTitle} ${styles.animate}`} style={{ animationDelay: '0.25s' }}>
            chilovesyuu
          </h1>
          <p className={`${styles.heroSubtitle} ${styles.animate}`} style={{ animationDelay: '0.4s' }}>
            {heroName && <span className={styles.heroName}>{heroName}</span>}
            <span className={styles.heroRole}>Illustrator &amp; Animator</span>
            {about.location && (
              <span className={styles.heroLocation}>
                <span className="visually-hidden">Based in </span>
                <PinIcon />
                {about.location}
              </span>
            )}
          </p>

          <div className={`${styles.heroLinks} ${styles.animate}`} style={{ animationDelay: '0.55s' }}>
            <Link href="/gallery" className={`${styles.heroLink} ${styles.heroLinkPrimary}`}>
              View Gallery
              <Arrow />
            </Link>
            <Link href="/commission" className={styles.heroLink}>
              Commission Me
              {!commissionsOpen && (
                <>
                  {/* The space keeps the accessible name "Commission Me Closed", as in the navbar. */}{' '}
                  <span className={styles.closedNote}>Closed</span>
                </>
              )}
              <Arrow />
            </Link>
          </div>
        </div>

        {heroCaption && <p className={styles.heroCaption}>{heroCaption}</p>}
      </section>

      {selected.length > 0 && <SelectedWork artworks={selected} />}

      <section className={styles.bioSection} aria-labelledby="about-title">
        {portrait && (
          <div className={styles.portrait}>
            <Image
              src={urlFor(portrait).width(480).height(480).fit('crop').auto('format').url()}
              alt={portrait.alt || `Portrait of ${about.name}`}
              width={240}
              height={240}
              sizes="(max-width: 600px) 140px, 180px"
              placeholder={portrait.lqip ? 'blur' : 'empty'}
              blurDataURL={portrait.lqip}
              className={styles.portraitImage}
            />
          </div>
        )}

        <h2 id="about-title" className={styles.bioTitle}>
          About the Artist
        </h2>

        <div className={styles.bioText}>
          {about.bio.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <dl className={styles.facts}>
          <div className={`${styles.fact} ${styles.factWide}`}>
            <dt>Studied</dt>
            <dd>
              <ul className={styles.factList}>
                {about.training.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div className={`${styles.fact} ${styles.factWide}`}>
            <dt>Tools</dt>
            <dd>
              <ul className={styles.toolGroups}>
                {about.toolGroups.map((group) => (
                  <li key={group.label || group.tools.join()} className={styles.toolGroup}>
                    {group.label && <span className={styles.toolGroupLabel}>{group.label}</span>}
                    <ul className={styles.tools}>
                      {group.tools.map((tool) => (
                        <li key={tool}>
                          <ToolBadge name={tool} />
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <h2 id="closing-title" className={styles.closingTitle}>
          Get in Touch
        </h2>
        <div className={styles.doors}>
          <div className={styles.door}>
            <h3 className={styles.doorTitle}>
              Commissions
              <span className={commissionsOpen ? styles.statusOpen : styles.statusClosed}>
                {commissionsOpen ? 'Open' : 'Closed'}
              </span>
            </h3>
            <p className={styles.doorText}>
              {commissionsOpen ? 'I am taking new requests.' : 'I am not taking new requests right now.'}
            </p>
            {commissionsOpen && (
              <Link href="/commission" className={styles.doorLink}>
                See tiers, prices and terms
                <Arrow />
              </Link>
            )}
          </div>

          <div className={styles.door}>
            <h3 className={styles.doorTitle}>Work inquiries</h3>
            <p className={styles.doorText}>{contact.workIntro}</p>
            <ul className={styles.doorLinks}>
              {email && (
                <li>
                  <a href={`mailto:${email}`} className={styles.doorLink}>
                    {email}
                  </a>
                </li>
              )}
              {cvUrl && (
                <li>
                  <a href={cvUrl} className={styles.doorLink} target="_blank" rel="noopener noreferrer">
                    Download CV (PDF)
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              )}
              {artstationUrl && (
                <li>
                  <a href={artstationUrl} className={styles.doorLink} target="_blank" rel="noopener noreferrer">
                    ArtStation
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              )}
              {linkedinUrl && (
                <li>
                  <a href={linkedinUrl} className={styles.doorLink} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              )}
              <li>
                <Link href="/contact#work" className={styles.doorLink}>
                  Contact me
                  <Arrow />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
