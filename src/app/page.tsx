import Image from 'next/image';
import Link from 'next/link';
import LoadingScreen from '@/components/LoadingScreen';
import { client } from '@/sanity/lib/client';
import { ARTWORK_PROJECTION, type Artwork } from '@/lib/artwork';
import BioReveal from './BioReveal';
import SelectedWork from './SelectedWork';
import styles from './page.module.css';

export const revalidate = 0; // Always fetch fresh data

const HOME_SELECTED_LIMIT = 6;

const HOME_QUERY = `*[_id == "siteSettings"][0]{
  commissionsOpen,
  "selected": selectedWork[]->${ARTWORK_PROJECTION}
}`;

interface HomeData {
  commissionsOpen: boolean | null;
  selected: (Artwork | null)[] | null;
}

async function getHomeData() {
  try {
    const data = await client.fetch<HomeData | null>(HOME_QUERY);
    return {
      commissionsOpen: data?.commissionsOpen ?? true,
      // Dangling references (a deleted artwork) come back as null.
      selected: (data?.selected ?? [])
        .filter((artwork): artwork is Artwork => artwork !== null)
        .slice(0, HOME_SELECTED_LIMIT),
    };
  } catch (error) {
    console.error('Failed to load home page data', error);
    return { commissionsOpen: true, selected: [] as Artwork[] };
  }
}

export default async function Home() {
  const { commissionsOpen, selected } = await getHomeData();

  return (
    <main>
      <LoadingScreen />
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBgContainer}>
          <Image
            src="/hero-bg.jpg"
            alt="Hero Background"
            fill
            priority
            sizes="100vw"
            className={styles.heroBgImage}
          />
          <div className={styles.heroOverlay} />
        </div>
        
        <div className={styles.heroContent}>
          <div className={`${styles.pfpWrapper} ${styles.animate}`} style={{ animationDelay: '0.2s' }}>
            <Image
              src="/hero-pfp.jpg"
              alt="chilovesyuu"
              fill
              className={styles.pfpImage}
              priority
              sizes="(max-width: 768px) 120px, (max-width: 1200px) 25vw, 160px"
            />
          </div>
          
          <h1 className={`${styles.heroTitle} ${styles.animate}`} style={{ animationDelay: '0.4s' }}>
            chilovesyuu
          </h1>
          <p className={`${styles.heroSubtitle} ${styles.animate}`} style={{ animationDelay: '0.6s' }}>
            ILLUSTRATOR & ANIMATOR
          </p>
          
          <div className={`${styles.heroLinks} ${styles.animate}`} style={{ animationDelay: '0.8s' }}>
            <Link href="/gallery" className={styles.heroLink}>
              View Gallery <span className={styles.linkArrow}>→</span>
            </Link>
            {commissionsOpen && (
              <Link href="/commission" className={styles.heroLink}>
                Commission Me <span className={styles.linkArrow}>→</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {selected.length > 0 && <SelectedWork artworks={selected} />}

      {/* Bio Section */}
      <BioReveal className={styles.bioSection} visibleClassName={styles.bioVisible}>
        <div className={styles.artistProfileHeader}>
          <div className={styles.artistAvatarPlaceholder}>
            <div className={styles.avatarCircle} title="Profile Picture Placeholder">
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                className={styles.avatarIcon}
                aria-label="Picture placeholder"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          </div>
          <h2 className={styles.artistName}>Jillianne Sibal</h2>
          <p className={styles.artistLocation}>📍 Philippines, NCR</p>
        </div>

        <h3 className={styles.bioTitle}>About the Artist</h3>
        <div className={styles.bioText}>
          <p>
            Ever since I was a child, I’ve always enjoyed exploring and learning new things. I like continuously expanding my skills especially when it comes to drawing and other forms of art, which is why I became really interested in multimedia arts. Right now, I’ve been working on improving my tattooing skills while continuing to create digital artwork.
          </p>
          <p>
            I’ve been drawing for as long as I can remember. I took Visual and Graphic Design in high school and pursued Multimedia Arts and Animation in college, where I developed my skills in 2D and 3D animation, character and prop design, storyboarding, and visual storytelling.
          </p>
          <p>
            I mainly use Krita as my drawing software but lately, I’ve been exploring Adobe Photoshop and Clip Studio Paint as alternatives. For 3D modeling, I’m more proficient in Maya while I use Blender primarily for sculpting. For rigging and other animation-related tasks, I’m still learning Toon Boom Harmony and currently exploring other software and alternatives to expand my skills.
          </p>
          <p>
            I work very efficiently while maintaining quality in my work. I always make sure to meet deadlines and submit on time. Besides that I&apos;m really friendly and easy to work with!
          </p>
        </div>

        <div className={styles.softwareGrid}>
          <div className={styles.softwareLogoWrapper} title="Krita">
            <Image 
              src="https://upload.wikimedia.org/wikipedia/commons/7/73/Calligrakrita-base.svg" 
              alt="Krita" 
              width={50} 
              height={50} 
              className={styles.softwareLogo} 
            />
          </div>
          <div className={styles.softwareLogoWrapper} title="Photoshop">
            <Image 
              src="https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg" 
              alt="Photoshop" 
              width={50} 
              height={50} 
              className={styles.softwareLogo} 
            />
          </div>
          <div className={styles.softwareLogoWrapper} title="Clip Studio Paint">
            <Image 
              src="https://upload.wikimedia.org/wikipedia/commons/5/50/2026_csp_logo_RGB_1200.png" 
              alt="Clip Studio Paint" 
              width={50} 
              height={50} 
              className={styles.softwareLogo} 
            />
          </div>
          <div className={styles.softwareLogoWrapper} title="Autodesk Maya">
            <Image 
              src="https://upload.wikimedia.org/wikipedia/commons/0/0f/Autodesk_Maya_version_2023_icon.jpg" 
              alt="Autodesk Maya" 
              width={50} 
              height={50} 
              className={styles.softwareLogo} 
            />
          </div>
          <div className={styles.softwareLogoWrapper} title="Blender">
            <Image 
              src="https://upload.wikimedia.org/wikipedia/commons/0/0c/Blender_logo_no_text.svg" 
              alt="Blender" 
              width={50} 
              height={50} 
              className={styles.softwareLogo} 
            />
          </div>
          <div className={styles.softwareLogoWrapper} title="Toon Boom Harmony">
            <Image 
              src="https://upload.wikimedia.org/wikipedia/commons/7/75/Toon_Boom_2022_logo.svg" 
              alt="Toon Boom Harmony" 
              width={50} 
              height={50} 
              className={styles.softwareLogo} 
            />
          </div>
          <div className={styles.softwareLogoWrapper} title="DaVinci Resolve">
            <Image 
              src="https://upload.wikimedia.org/wikipedia/commons/4/4d/DaVinci_Resolve_Studio.png" 
              alt="DaVinci Resolve" 
              width={50} 
              height={50} 
              className={styles.softwareLogo} 
            />
          </div>
          <div className={styles.softwareLogoWrapper} title="After Effects">
            <Image 
              src="https://upload.wikimedia.org/wikipedia/commons/c/cb/Adobe_After_Effects_CC_icon.svg" 
              alt="After Effects" 
              width={50} 
              height={50} 
              className={styles.softwareLogo} 
            />
          </div>
        </div>
      </BioReveal>
    </main>
  );
}
