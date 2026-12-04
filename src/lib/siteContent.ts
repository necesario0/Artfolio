/**
 * Commission and contact content that the artist owns in Sanity (Site Settings).
 *
 * Every editable list or string has a default below. The defaults are the text the
 * site rendered before these fields existed, so the live site looks the same until
 * she fills the fields in Studio. `migrations/seed-commission-content` copies these
 * same defaults into Sanity, so keep this module free of app-only imports.
 *
 * Optional fields (currency, turnaround, email, CV, portfolio links, payment account
 * name, reopening note) have no default on purpose: they render only when set.
 */

export interface ListItemWithNote {
  label: string;
  /** Short plain-language gloss shown next to the label. */
  note?: string;
}

export interface OrderStep {
  title: string;
  body: string;
}

export interface TermsSection {
  heading: string;
  items: string[];
}

export interface CommissionContent {
  dos: ListItemWithNote[];
  donts: ListItemWithNote[];
  generalTerms: string[];
  paymentNonAnimated: string[];
  paymentAnimated: string[];
  revisions: string[];
  deadlines: string[];
  intellectualProperty: string[];
  orderSteps: OrderStep[];
  paypalHandle: string;
}

export interface ContactContent {
  discordUsername: string;
  xHandle: string;
  contactIntro: string;
  requestChecklist: string[];
  workIntro: string;
}

export const DEFAULT_COMMISSION_CONTENT: CommissionContent = {
  dos: [
    { label: 'Original Characters' },
    { label: 'Fanart' },
    { label: 'Kemonomimi', note: 'human characters with animal ears or tails' },
    { label: 'Ships', note: 'two characters as a couple' },
    { label: 'Yumeship', note: 'you paired with a character' },
    { label: 'Semi-NSFW' },
  ],
  donts: [
    { label: 'Full NSFW' },
    { label: 'Gore' },
    { label: 'Furry', note: 'anthropomorphic animal characters' },
    { label: 'Mecha', note: 'giant robots and mech suits' },
    { label: 'Overly complicated designs' },
  ],
  generalTerms: [
    'No refunds once the sketch phase has started.',
    'Redistributing or claiming my work as your own is prohibited.',
    'My artwork may not be used for AI training or NFTs.',
    'Please credit me as the artist when posting online.',
    'I reserve the right to decline commissions for any reason.',
  ],
  paymentNonAnimated: ['Full payment is required before I start the commission.'],
  paymentAnimated: [
    '50% upfront before rough animation',
    'Remaining 50% before coloring/rendering/compositing',
  ],
  revisions: [
    'Revisions are limited to minor adjustments only.',
    'Up to 3 free revisions during the sketch phase.',
    'Up to 2 free color correction revisions.',
    'Major changes or requests for unspecified elements will not be accepted.',
  ],
  deadlines: [
    'Delivery times may vary depending on the commission type, complexity, content, and queue order.',
  ],
  intellectualProperty: [
    'I retain full copyright ownership of the artwork.',
    'Finished commissions may be displayed in my portfolio and on my social media pages.',
  ],
  orderSteps: [
    {
      title: 'Choose a tier',
      body: 'Pick the piece you want from the examples and price sheet, and read my terms.',
    },
    {
      title: 'Send me a request',
      body: 'Message me on Discord or X with the tier, references for your character, and any details you have in mind.',
    },
    {
      title: 'Wait for my reply',
      body: 'I will let you know whether I can take your commission.',
    },
    {
      title: 'Pay once I confirm',
      body: 'Send payment through PayPal after I confirm, before I start: full payment for non-animated pieces, 50% upfront for animated ones.',
    },
  ],
  paypalHandle: '@epicswagcat',
};

export const DEFAULT_CONTACT_CONTENT: ContactContent = {
  discordUsername: 'chilovesyuu',
  xHandle: 'chilovesyuu',
  contactIntro:
    "Whether you'd like a commission or want to work together, here is where to find me. I'm always happy to connect for collaborations or just to say hello!",
  requestChecklist: [
    'The tier you would like',
    'Reference images of your character',
    'Pose, expression, or any other details',
  ],
  workIntro: 'For studio, freelance, or collaboration work.',
};

export interface ToolGroup {
  label: string;
  tools: string[];
}

export interface AboutContent {
  name: string;
  location: string;
  /** Her bio, one string per paragraph. */
  bio: string[];
  training: string[];
  toolGroups: ToolGroup[];
}

/**
 * The home page "About the Artist" text as it shipped. The paragraphs are her own
 * words, unchanged; only their order puts illustration and animation first.
 */
export const DEFAULT_ABOUT_CONTENT: AboutContent = {
  name: 'Jillianne Sibal',
  location: 'Philippines, NCR',
  bio: [
    'I’ve been drawing for as long as I can remember. I took Visual and Graphic Design in high school and pursued Multimedia Arts and Animation in college, where I developed my skills in 2D and 3D animation, character and prop design, storyboarding, and visual storytelling.',
    'Ever since I was a child, I’ve always enjoyed exploring and learning new things. I like continuously expanding my skills especially when it comes to drawing and other forms of art, which is why I became really interested in multimedia arts. Right now, I’ve been working on improving my tattooing skills while continuing to create digital artwork.',
    'I mainly use Krita as my drawing software but lately, I’ve been exploring Adobe Photoshop and Clip Studio Paint as alternatives. For 3D modeling, I’m more proficient in Maya while I use Blender primarily for sculpting. For rigging and other animation-related tasks, I’m still learning Toon Boom Harmony and currently exploring other software and alternatives to expand my skills.',
    'I work very efficiently while maintaining quality in my work. I always make sure to meet deadlines and submit on time. Besides that I’m really friendly and easy to work with!',
  ],
  training: ['Multimedia Arts and Animation (college)', 'Visual and Graphic Design (high school)'],
  toolGroups: [
    { label: 'Drawing', tools: ['Krita', 'Photoshop', 'Clip Studio Paint'] },
    { label: '3D', tools: ['Autodesk Maya', 'Blender'] },
    { label: 'Animation and video', tools: ['Toon Boom Harmony', 'After Effects', 'DaVinci Resolve'] },
  ],
};

/** Raw Site Settings fields as stored in Sanity. Every field may be missing. */
export interface SiteSettingsDoc {
  commissionsOpen?: boolean | null;
  reopeningNote?: string | null;
  currency?: string | null;
  turnaround?: string | null;
  paypalHandle?: string | null;
  paymentAccountName?: string | null;
  dos?: ListItemWithNote[] | null;
  donts?: ListItemWithNote[] | null;
  generalTerms?: string[] | null;
  paymentNonAnimated?: string[] | null;
  paymentAnimated?: string[] | null;
  revisions?: string[] | null;
  deadlines?: string[] | null;
  intellectualProperty?: string[] | null;
  orderSteps?: OrderStep[] | null;
  discordUsername?: string | null;
  xHandle?: string | null;
  contactIntro?: string | null;
  requestChecklist?: string[] | null;
  workIntro?: string | null;
  email?: string | null;
  cvUrl?: string | null;
  artstationUrl?: string | null;
  linkedinUrl?: string | null;
  artistName?: string | null;
  location?: string | null;
  bio?: string[] | null;
  training?: string[] | null;
  toolGroups?: { label?: string | null; tools?: string[] | null }[] | null;
  heroCaption?: string | null;
}

/** Trimmed string, or undefined when missing or blank. */
export function optionalText(value: string | null | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function textOr(value: string | null | undefined, fallback: string): string {
  return optionalText(value) ?? fallback;
}

function stringsOr(value: string[] | null | undefined, fallback: string[]): string[] {
  const cleaned = (value ?? []).map((item) => item?.trim()).filter((item): item is string => !!item);
  return cleaned.length ? cleaned : fallback;
}

function notedOr(
  value: ListItemWithNote[] | null | undefined,
  fallback: ListItemWithNote[],
): ListItemWithNote[] {
  const cleaned = (value ?? [])
    .filter((item) => optionalText(item?.label))
    .map((item) => ({ label: item.label.trim(), note: optionalText(item.note) }));
  return cleaned.length ? cleaned : fallback;
}

function stepsOr(value: OrderStep[] | null | undefined, fallback: OrderStep[]): OrderStep[] {
  const cleaned = (value ?? [])
    .filter((step) => optionalText(step?.title))
    .map((step) => ({ title: step.title.trim(), body: optionalText(step.body) ?? '' }));
  return cleaned.length ? cleaned : fallback;
}

/** "@handle" for display, whether or not she typed the @. */
export function atHandle(handle: string): string {
  return handle.startsWith('@') ? handle : `@${handle}`;
}

export function resolveCommissionContent(doc: SiteSettingsDoc | null | undefined): CommissionContent {
  const d = DEFAULT_COMMISSION_CONTENT;
  return {
    dos: notedOr(doc?.dos, d.dos),
    donts: notedOr(doc?.donts, d.donts),
    generalTerms: stringsOr(doc?.generalTerms, d.generalTerms),
    paymentNonAnimated: stringsOr(doc?.paymentNonAnimated, d.paymentNonAnimated),
    paymentAnimated: stringsOr(doc?.paymentAnimated, d.paymentAnimated),
    revisions: stringsOr(doc?.revisions, d.revisions),
    deadlines: stringsOr(doc?.deadlines, d.deadlines),
    intellectualProperty: stringsOr(doc?.intellectualProperty, d.intellectualProperty),
    orderSteps: stepsOr(doc?.orderSteps, d.orderSteps),
    paypalHandle: atHandle(textOr(doc?.paypalHandle, d.paypalHandle)),
  };
}

export function resolveContactContent(doc: SiteSettingsDoc | null | undefined): ContactContent {
  const d = DEFAULT_CONTACT_CONTENT;
  return {
    discordUsername: textOr(doc?.discordUsername, d.discordUsername).replace(/^@/, ''),
    xHandle: textOr(doc?.xHandle, d.xHandle).replace(/^@/, ''),
    contactIntro: textOr(doc?.contactIntro, d.contactIntro),
    requestChecklist: stringsOr(doc?.requestChecklist, d.requestChecklist),
    workIntro: textOr(doc?.workIntro, d.workIntro),
  };
}

export function resolveAboutContent(doc: SiteSettingsDoc | null | undefined): AboutContent {
  const d = DEFAULT_ABOUT_CONTENT;
  const groups = (doc?.toolGroups ?? [])
    .map((group) => ({ label: optionalText(group?.label) ?? '', tools: stringsOr(group?.tools, []) }))
    .filter((group) => group.tools.length > 0);
  return {
    name: textOr(doc?.artistName, d.name),
    location: textOr(doc?.location, d.location),
    bio: stringsOr(doc?.bio, d.bio),
    training: stringsOr(doc?.training, d.training),
    toolGroups: groups.length ? groups : d.toolGroups,
  };
}
