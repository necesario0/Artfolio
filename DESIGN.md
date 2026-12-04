---
name: chilovesyuu
description: Illustration and animation portfolio of Jillianne Sibal - a quiet white wall that lets the artwork carry the color.
colors:
  paper-white: "#ffffff"
  ink: "#1a1a1a"
  pure-black: "#000000"
  graphite: "#4a4a4a"
  ash-gray: "#666666"
  mist-gray: "#888888"
  shell-gray: "#f5f5f7"
  hairline: "rgba(0, 0, 0, 0.1)"
  copied-green: "#047857"
typography:
  display:
    fontFamily: "Adlery Swash, cursive"
    fontSize: "clamp(3.5rem, 10vw, 5rem)"
    fontWeight: 400
    lineHeight: 0.8
  headline:
    fontFamily: "The Seasons, serif"
    fontSize: "clamp(2.5rem, 8vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "The Seasons, serif"
    fontSize: "1.2rem"
    fontWeight: 600
    letterSpacing: "0.1em"
  artwork-title:
    fontFamily: "The Seasons, serif"
    fontSize: "clamp(1.1rem, 2.5vw, 1.3rem)"
    fontWeight: 600
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "clamp(1.05rem, 2.5vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 500
    letterSpacing: "0.05em"
rounded:
  sm: "12px"
  md: "16px"
  lg: "20px"
  pill: "50px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2rem"
  xl: "4rem"
  page-top: "8rem"
components:
  nav-pill:
    backgroundColor: "rgba(255, 255, 255, 0.2)"
    textColor: "{colors.graphite}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 3rem"
  filter-chip:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "1rem 2.5rem"
  filter-chip-active:
    backgroundColor: "{colors.pure-black}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.pill}"
  tag-badge:
    backgroundColor: "rgba(0, 0, 0, 0.05)"
    textColor: "{colors.graphite}"
    rounded: "{rounded.md}"
    padding: "0.25rem 0.75rem"
  artwork-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "1.25rem"
  contact-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "1.5rem 2rem"
  icon-well:
    backgroundColor: "{colors.shell-gray}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    size: "60px"
  button-request:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
    typography: "{typography.title}"
    rounded: "0px"
    padding: "1rem 3rem"
  button-request-hover:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
---

# Design System: chilovesyuu

## Overview

**Creative North Star: "The Quiet Gallery Wall"**

The interface is the wall and the frame, never the painting. Every surface is white or near-white, every piece of UI text is black or a shade of gray, and the only color on any page belongs to Jillianne's artwork. Her own painting opens the site: a full-bleed hero of a misty flower-covered street that fades through a white veil into the page below, so the art and the wall become one surface.

Personality comes from three typographic voices rather than from color or ornament: a flowing script signature for the name **chilovesyuu**, an elegant high-contrast serif for headings and titles, and a plain sans (Inter) for everything that needs to be read or tapped. Space is generous and mostly centered. Pieces of UI float softly above the white: a frosted-glass pill navbar, rounded cards with layered feather-light shadows, pill-shaped filter chips. Hover states lift and grow, so the site feels tactile and gently responsive while staying calm at rest.

The system rejects loud colored UI (no brand accent competing with the work) and the generic corporate or template-portfolio look.

**Key Characteristics:**
- Monochrome UI on white; the artwork is the only source of color.
- Three type voices: script signature, serif headings, sans body and labels.
- Soft, rounded, floating surfaces with layered low-opacity shadows.
- Hover lifts and scales; entrances fade up with a long ease-out.
- Centered, airy layouts with an 8rem top clearance for the floating navbar.

## Colors

A strictly achromatic palette: white, near-black, and a ladder of grays, with one functional green for confirmation.

### Primary
- **Ink** (`ink`): the default text color of the whole site, headings, artist name, section titles, and the intended fill of the "Request Commission" button.
- **Pure Black** (`pure-black`): the strongest mark on the page, reserved for emphasis and selection: the hero title and links, the active filter chip, the nav link underline.

### Neutral
- **Paper White** (`paper-white`): page background, cards, filter chips, and the loading-screen overlay. The hero image fades into it.
- **Graphite** (`graphite`): long-form body text (the bio), nav links at rest, secondary detail text.
- **Ash Gray** (`ash-gray`): quiet supporting text such as the artist location and carousel hints.
- **Mist Gray** (`mist-gray`): the quietest decorative text, such as artwork counts. It fails 4.5:1 on white, so anything a visitor must read (credits, hints, captions) uses Ash Gray instead.
- **Shell Gray** (`shell-gray`): the tinted well behind contact-card icons; it inverts to ink on hover.
- **Hairline** (`hairline`): every divider and outline: price rows, section title rules, the commission page's center rule, payment box, carousel frames. Lighter variants (0.03 to 0.15 alpha black) appear in card outlines and chip borders.

### Functional
- **Copied Green** (`copied-green`): only copy confirmations on the Contact page ("Copied" with a check icon), never color alone. It is feedback, not decoration; #047857 keeps it above 4.5:1 on white.

### Named Rules
**The Art Owns the Color Rule.** No UI element carries a hue. Color on screen comes from the artwork, the hero painting, or a third-party logo; any new accent, tint, or colored button breaks the wall.

**The Gray Ladder Rule.** Text hierarchy is expressed by stepping down the grays (ink, graphite, ash, mist), not by adding color or weight.

## Typography

**Display Font:** Adlery Swash (with cursive fallback), the signature
**Heading Font:** The Seasons (with serif fallback), Regular 400 and Bold 700, Bold Italic available
**Body / Label Font:** Inter (self-hosted via next/font, exposed as `--font-inter`; system sans fallback). Buttons and form controls inherit it.

**Character:** A handwritten signature over a refined fashion-magazine serif, with a neutral sans carrying the reading and UI load. The script appears only as the artist's name, so it reads as a signature on the wall rather than a style.

### Hierarchy
- **Display** (Adlery Swash 400, clamp(3.5rem, 10vw, 5rem), line-height 0.8): the hero name, the loading-screen name (clamp(3rem, 10vw, 6rem)), and the navbar wordmark (2rem, 1.75rem on mobile). Nothing else.
- **Headline** (The Seasons, clamp(2.5rem, 8vw, 3.5rem)): page titles such as Gallery and "Get in Touch" (Contact runs larger, clamp(3rem, 8vw, 4.5rem)). The artist name in the bio uses 400 at clamp(2rem, 5vw, 2.5rem) with 0.03em tracking.
- **Title** (The Seasons, 1.2rem, uppercase, 0.1em tracking, hairline rule beneath): section titles on the Commission page; the bio's "About the Artist" uses weight 300 at clamp(1.4rem, 4vw, 1.8rem) with 0.12em tracking; commission type labels use 0.2em tracking.
- **Artwork Title** (The Seasons, clamp(1.1rem, 2.5vw, 1.3rem)): artwork names on gallery cards, active category heading, contact handles.
- **Body** (Inter 400, clamp(1.05rem, 2.5vw, 1.2rem), line-height 1.8, graphite): bio paragraphs, max width 800px. Site default line-height is 1.6; terms lists run at 0.9rem.
- **Label** (Inter 500, 0.75 to 0.85rem, uppercase, 0.05 to 0.15em tracking; the nav status badge drops to 0.65rem): nav links, artwork medium and year, platform names on contact cards, "Illustrator & Animator" subtitle (0.15em).

### Named Rules
**The Signature Rule.** The script face is the artist's signature. Use it only for the name **chilovesyuu**, never for headings, buttons, or decoration.

**The Spaced Caps Rule.** Every uppercase string gets positive tracking (0.05em minimum, 0.1 to 0.2em for serif titles). Uppercase without tracking does not appear in this system.

## Layout

Pages are centered single columns sized to their content: 1200px for the navbar, commission page, and contact page; 1400px for the gallery; 800px for the bio and contact card grid; 600px for short messages. Every page except the home hero starts with 8rem of top padding (6rem under 900 to 768px, 5rem under 600px) so content clears the floating navbar. Side padding is 2rem on desktop, 1 to 1.5rem on mobile.

- **Home:** a full-viewport hero (100dvh) with centered profile photo, name, subtitle, and two text links; then, when she has picked Selected Work, a "Selected work" strip at 1200px (an asymmetric two-column masonry, 7fr lead column beside a 5fr column, one column under 700px, ending in a "See all work" label link); then a centered bio section with generous vertical padding (clamp(4rem, 10vw, 8rem)).
- **Gallery:** a single row of pill chips (centered when it fits, scrolling sideways with an edge fade when it does not), a status line (serif label, count, "Show all work" when a tag is active) over a hairline, then the masonry wall: 3 equal columns from 1000px, 2 from 600px, a single centered column of max 450px below. Items are placed into the shortest column in her order, so the order reads left to right across the top (not down the first column as CSS columns would); gutters clamp(1.25rem, 2vw, 1.75rem).
- **Commission:** a centered header ("Commissions" headline plus an Open/Closed status pill and optional reopening note) over two equal columns with a 4rem gap. The left column holds the carousel and the all-tier price sheet; the right column, separated by a hairline rule, holds the numbered "How to order" steps (request button under step 2, PayPal details under the payment step), then do's and don'ts and the terms. Nothing is sticky. Collapses to one column under 968px. When closed, everything stays visible and the request button is replaced by a closed notice.
- **Contact:** centered title and message over two doors side by side (Commissions: status, what to send, a ready-to-copy request, Discord and X cards; Work inquiries: email, CV and portfolio links when set), single column under 900px. A hairline-separated sign-off closes the page: the signature, the developer credit line, and a compact Instagram pill.

Fluid `clamp()` sizing is used throughout for type, gaps, and media so most scaling is continuous rather than stepped.

## Elevation & Depth

Depth is soft and layered. Surfaces float on white through stacked, very low-opacity black shadows: a near-invisible 1px ring, a short close shadow, and a long diffuse one. Elevation responds to interaction: hovered cards and chips rise and their shadows deepen. The navbar uses frosted glass (backdrop blur with saturation) instead of a solid fill.

### Shadow Vocabulary
- **Card Rest** (`box-shadow: 0 0 0 1px rgba(0,0,0,.03), 0 2px 4px rgba(0,0,0,.05), 0 12px 24px rgba(0,0,0,.05)`): artwork and contact cards at rest.
- **Card Lifted** (`box-shadow: 0 0 0 1px rgba(0,0,0,.03), 0 10px 20px rgba(0,0,0,.05), 0 20px 40px rgba(0,0,0,.1)`): the same cards on hover.
- **Glass Float** (`box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1)`): the navbar, paired with `backdrop-filter: blur(15px) saturate(180%)`.
- **Chip Rest / Chip Hover / Chip Active** (`0 2px 10px rgba(0,0,0,0.04)` / `0 8px 20px rgba(0,0,0,0.08)` / `0 4px 15px rgba(0,0,0,0.2)`): gallery filter chips.
- **Spotlight** (`box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2)`): the focused center image of the commission carousel.
- **Portrait** (`box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1)`): the circular hero profile photo.

### Named Rules
**The Whisper Shadow Rule.** No single shadow layer exceeds 0.2 alpha black. Depth is built by stacking faint layers, never by one hard drop shadow.

**The Lift on Touch Rule.** Elevation increases only in response to interaction (hover lifts, scale-ups, deeper shadows). At rest, surfaces sit low.

## Shapes

Soft geometry everywhere the visitor touches: pills for navigation and filters, 16px corners on cards, 12px on icon wells, 20px on larger panels and the mobile menu, full circles for the profile photo and lightbox arrows. Artwork images inside cards are clipped by the card's radius and shown at their natural aspect ratio (masonry), never cropped to a uniform shape. Square corners are the exception and appear on the commission carousel frames, payment box, and the request button, giving the commission area a slightly more formal, framed character. Dashed borders are used only for placeholders and empty states.

## Components

### Navigation
A floating frosted-glass pill, the most distinctive UI element.
- **Style:** fixed 20px from the top, centered, `min(1200px, 90%)` wide, 20% white with blur and saturation, a 30% white hairline border, full pill radius (50px), Glass Float shadow.
- **Wordmark:** the signature **chilovesyuu** in Adlery Swash at 2rem (1.75rem on mobile), ink, line-height 1, linking home. It is the only home link; there is no separate "Home" item. On the home page it carries `aria-current="page"`.
- **Links:** Gallery, Commission, Contact in Label style, graphite, 2.5rem apart.
- **States:** hover darkens the link to black and draws a 2px black underline from left to right (0.4s). The current page keeps that underline drawn and its link black, marked with `aria-current="page"`. Keyboard focus shows a 2px ink outline (3px offset on the wordmark and menu button, 6px on links so it clears the underline, 4px corner radius). The bar tucks away upward (slides up and fades) when scrolling down, with a 0.5s ease-out, and returns on scroll up or when keyboard focus enters it.
- **Commission status:** the Commission link is always present. When the Sanity toggle is off (or settings are missing), a quiet **Closed** badge follows the label: 0.65rem Inter 500, uppercase with 0.1em tracking, graphite on 6% black, pill radius. When open, nothing is added.
- **Mobile (under 768px):** 25px radius, a three-line icon in a 44px button labelled "Menu" (`aria-expanded`, `aria-controls`) that morphs into an X, and a dropdown panel of 95% white glass, 20px radius, with centered 1.1rem links in 48px rows (the Closed badge hangs right of the centered label). The panel fades and drops 10px in (0.3s) and is `visibility: hidden` when closed. Esc or a press outside the bar closes it, and Esc returns focus to the menu button.
- **Reduced motion:** the tuck becomes a fade in place, the menu panel fades without moving, and the underline and icon morph switch instantly.

### Buttons and Links
- **Hero Links:** plain black text links with no box ("View Gallery", "Commission Me"). On hover they slide right 8px, fade to #767676, and reveal a serif arrow.
- **Request Button:** square, filled ink, serif uppercase text at 0.9rem with 0.15em tracking, 1rem by 3rem padding; on hover it empties to transparent with an ink outline. Used for "Request Commission" and "Back to Home".
- **Clear Filter:** a small outlined pill (2rem radius, hairline border, 0.85rem, ash gray) that turns black-bordered on hover.
- **Lightbox Arrows:** 50px circles of 10% white with a 20% white border on the dark overlay; brighten and scale to 1.1 on hover.

### Chips
- **Filter Chips:** white pills (3rem radius) with a 1.5px faint border, Inter 500 at 0.875rem, a mist-weight count (0.75rem, #666, tabular numerals; 72% white on the active chip), Chip Rest shadow. Hover lifts 2px with a black border. The active chip inverts to solid black with white text. One chip is active at a time.
- **Tag Badges:** small passive pills on artwork cards, 5% black fill, 0.75rem graphite text.

### Cards / Containers
- **Artwork Card:** white, 16px radius, image on top at natural ratio (LQIP blur while loading), info block below (serif title, uppercase "medium · year · Animation / N pages" label, optional tag badges; the active tag and the home strip omit badges). Card Rest shadow; on hover it lifts 4px and takes Card Lifted. The title is a button whose hit area covers the card; keyboard focus draws a 2px black ring around the card. Videos are muted loops that load nothing until on screen and play only while visible (never under reduced motion).
- **Contact Card:** white, 16px radius, 1.5rem by 2rem padding, a 60px shell-gray icon well beside an uppercase platform label and a serif handle. Hover scales to 1.03, lifts its shadow, and inverts the icon well to ink with a white icon.
- **Terms Panel:** white, 20px radius, hairline border, 1.5rem by 1.75rem padding. Static: it is not interactive, so it does not react to hover.

### Commission Carousel (signature component)
Three framed images in a row: the outer two are small, 40% opacity, and scaled to 0.9 (hidden when there are fewer than three tiers), and clicking them navigates; the center one is larger, outlined in ink, with the Spotlight shadow, and opens the full image in the lightbox. Frames hug each example at its natural aspect ratio on a shell-gray ground; nothing is cropped. Items animate in (sides slide in from their edge, center rises and scales). Beneath it: 44px round prev/next buttons around the tier name in widely tracked serif caps and an "n / total" position; arrow keys and swipe also navigate. Below that, the price sheet lists every tier as a selectable row (serif name, label and value), the current tier tinted shell-gray and underlined.

### Lightbox
A native modal dialog over a 90% black backdrop with a zoom-out cursor (focus moves in, Escape closes, focus returns to the card, page scroll locks); the artwork is contained within 90vw by 85vh, a 44px white close icon sits above it, and storybook entries add round prev/next arrows and an uppercase page indicator below. Shared by Home and Gallery.

### Loading Screen
A full white overlay that shows the signature (Adlery Swash, clamp(3rem, 10vw, 6rem), ink) and fades out over 0.5s.

### Motion
One easing defines the system: a long, soft ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`). Entrances fade up 20px over 0.8 to 1s, staggered by 0.1 to 0.2s; hover transitions run 0.25 to 0.4s on the same curve. Gallery cards rise 28px from a 4px blur in a 45ms stagger whenever the filter changes; Home's strip cards make the same rise tied to scroll (scroll-driven, visible by default where unsupported). Reduced motion turns both off.

## Do's and Don'ts

### Do:
- **Do** keep every UI surface white and every UI text color on the gray ladder (ink, graphite, ash, mist); let the artwork supply all color.
- **Do** use Adlery Swash only for the name **chilovesyuu**.
- **Do** use The Seasons for headings, titles, artwork names, and handles, and Inter for reading text and labels.
- **Do** track uppercase text (0.05em minimum; 0.1 to 0.2em on serif titles).
- **Do** build elevation from stacked faint shadows (Card Rest, Card Lifted) and raise it on hover.
- **Do** use the `cubic-bezier(0.16, 1, 0.3, 1)` ease-out for entrances and hover transitions.
- **Do** round interactive surfaces: pills for navigation and filters, 16px for cards, 20px for panels.
- **Do** show artwork at its natural aspect ratio.
- **Do** reserve 8rem of top space on interior pages for the floating navbar.

### Don't:
- **Don't** introduce a brand accent color, colored buttons, or tinted backgrounds; loud colored UI is ruled out.
- **Don't** drift toward a corporate, SaaS, or stock portfolio template look.
- **Don't** use the script face for headings, buttons, or ornament.
- **Don't** use a single dark, hard drop shadow; no shadow layer above 0.2 alpha black.
- **Don't** crop artwork to uniform tiles or overlay text and UI on the art itself (the hero painting, faded into white, is the one exception).
- **Don't** reference CSS variables that `:root` does not define; an undefined variable silently drops the whole declaration. Use `--text-color`, `--background-color`, `--accent-color`, `--font-family`, `--font-serif`, and `--font-cursive-swash`.
