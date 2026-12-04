# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences with equal weight:

- **Commission clients** - individuals, mostly from her online community, who want a commissioned piece (character art in tiers such as head, half body, full body). They need to see her style, the prices, the terms, and whether commissions are currently open, then reach out.
- **Studios and employers** - recruiters, animation studios, and art directors judging whether to hire her or bring her onto a project. They need to see the range and quality of her illustration and animation work, her training, and her software skills.

The artist herself is a third user: she keeps the site's content current through Sanity Studio, not through code.

## Product Purpose

chilovesyuu is the personal portfolio of Jillianne Sibal, an illustrator and animator based in NCR, Philippines. It shows her work, takes commission inquiries, and presents her professionally to people who might hire her. Success means a commission client knows what they can order and how to ask for it, and a studio visitor leaves convinced of her range and skill.

## Positioning

A single artist's own site, covering both sides of her practice: still illustration and motion. The gallery holds images, animation videos, and multi-page storybook sequences, which a social-media profile or a generic portfolio template does not present well together. Her background covers 2D and 3D animation, character and prop design, storyboarding, and visual storytelling (Multimedia Arts and Animation degree; Visual and Graphic Design in high school).

## Operating Context

- **Home** - hero with name and role ("Illustrator & Animator"), links to Gallery and, when open, Commission; a "Selected work" strip (the first 6 pieces of her Selected Work list, animations looping muted while on screen, each opening a lightbox in place, then "See all work"); an "About the Artist" bio with her software tools. The strip is hidden while the list is empty.
- **Gallery** (`/gallery`) - opens on her Selected Work (or on all work when she has not picked any). A single row of chips (Selected, All, then tags with counts) narrows the wall one tag at a time; the active chip is in the URL (`?tag=`, `?view=all`). Order is hers: the drag-and-drop Artworks list in the Studio; pieces she has not placed fall back to newest first with tattoo work last. Tag chip order comes from "Gallery Tag Order" in Site Settings, then alphabetical with Tattoo last. Each artwork has title, medium, year, optional description, and is one of three media types: image, video (MP4/MOV with poster image), or storybook (multiple pages viewed in sequence in the lightbox).
- **Commission** (`/commission`) - carousel of commission types with example images, an all-tier price sheet, a "How to order" sequence (request first, PayPal payment only after she confirms), do's and don'ts, and terms. Decided 2026-12-05: when closed, the tiers and prices stay visible under a clear "Closed" label (with an optional reopening note) so clients can plan. The request button carries the chosen tier to Contact (`/contact?tier=`).
- **Contact** (`/contact`) - two doors: Commissions (live open/closed status, what to send, a ready-to-copy request message, Discord and X) and Work inquiries (email, CV, ArtStation, LinkedIn, each shown only when set in Sanity). The developer credit and Instagram link sit in a quiet sign-off at the bottom.
- **Sanity Studio** (`/studio`) - where the artist edits artwork (and drags it into order), commission types, and Site Settings: the "Commissions Open" toggle, the reopening note, the Selected Work list and gallery tag order, terms, do's and don'ts, payment rules, PayPal handle, order steps and contact details. Empty fields fall back to the text the site shipped with. Videos must be MP4 or WebM (other formats do not play on iPhone or Safari). Changes go live without a redeploy (commission page within about a minute).

## Capabilities and Constraints

- Next.js 16 (App Router), TypeScript, CSS Modules, Sanity CMS, hosted on Vercel with Vercel Analytics and Speed Insights.
- All artwork, commission tiers, prices, and the commissions open/closed state must stay editable in Sanity Studio by a non-developer. Hardcoding content that she would need to change is not acceptable.
- Scope of work shown: digital illustration and animation are the highlight. Tattoo work is a secondary part of her practice: it may appear in the gallery (there is a Tattoo tag) and in the bio, but it should not lead the home page, the gallery's first impression, or the commission offering for now. Whether tattoos become a bookable service is undecided.
- Typefaces in the repo are trial files (Adlery Pro / Adlery Swash trial, Adlery under a CC BY-NC license, plus The Seasons). Whether they are licensed for a site that sells commissions is unresolved.
- Open decision: how commission requests arrive. Today "Request Commission" links to the Contact page (Discord / X DMs). An on-site request form has not been ruled in or out; deliberately deferred on 2026-12-05.
- The bio's profile picture is still a placeholder icon.

## Brand Commitments

- The brand name is **chilovesyuu**, written in lowercase. It is the site name and the handle on Discord and X. (The navbar currently reads "ARTFOLIO", which does not match.)
- Her real name, Jillianne Sibal, appears in the bio.
- Voice in existing copy is first person, warm, and friendly ("I'm always happy to connect for collaborations or just to say hello!").
- The Contact page keeps the developer credit and the developer's Instagram card.

## Evidence on Hand

- Artwork, commission examples, and prices live in Sanity (not in the repo).
- `public/hero-bg.jpg`, `public/hero-pfp.jpg`, `public/paypal-logo.png`.
- `reference/` holds the artist photo (`jilliane.png`) and earlier hero and navbar design references.
- The bio copy on the home page is her own text: education, tools (Krita, Photoshop, Clip Studio Paint, Maya, Blender, Toon Boom Harmony, DaVinci Resolve, After Effects), and work habits.
- No testimonials, client list, reviews, or past studio credits exist in the repo. Do not invent them.

## Product Principles

1. **The work leads.** Every page exists to show her art or to help someone act on it; interface stays in service of the pieces.
2. **Two doors, one site.** Commission buyers and hiring professionals both need a clear path; neither should have to dig through the other's content.
3. **She owns the content.** Anything she may need to change belongs in Sanity, editable without a developer.
4. **Honest status.** Prices, terms, and whether commissions are open must always reflect the truth in the CMS.
5. **Motion is first-class.** Animation and storybook sequences are presented as well as still images, not as an afterthought.
