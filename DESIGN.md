# Design

## Source of truth
Status: Active. Date: 2026-12-01. Surfaces: eight-language React footwear sourcing portal. Evidence: supplied 惠东女鞋产业海外营销网站功能说明书.md.md and existing README. No prior UI, assets, or application exists. The latest attachment supersedes the earlier broader CRM specification.

## Brand
Huidong Shoes Global. Quiet editorial confidence, precise sourcing information, warm fashion photography. Avoid marketplace clutter, invented industry numbers, fake certifications, and unsupported supplier claims. Preview content must be visibly identified.

## Product goals
Discover footwear, compare supplier capabilities, follow a product to its supplier, and submit an attributed inquiry. No shopping cart, payments, accounts, AI, or complex admin. Success: working discovery and correctly attributed inquiry submission.

## Personas and jobs
International importers, brand buyers and wholesale buyers on mobile and desktop. Operators maintain approved structured files through Git.

## Information architecture
Eight locale prefixes: en es pt fr ar de ru it. Home, about, manufacturers and details, products and categories/details, brands and details, OEM/ODM, news and articles, contact, privacy, cookies, search and 404. Language switch retains route and query context.

## Design principles
Photography first, generous whitespace, editorial typography, progressive disclosure of technical sourcing detail. Always separate sample catalog content from verified production facts.

## Visual language
Ivory #faf8f4, warm gray #ece8e1, dark olive #253c33, ink #242922, muted #697267, brass #a58a62. Display Georgia serif, interface system sans serif. 8px-based spacing; broad desktop margins, fine rules, small uppercase eyebrow labels, minimal corner rounding. No ornamental gradients. Local optimized editorial photographs have documented sources and are illustrative, never factory evidence. Small original SVG interface icons.

## Components
Header, language selector, accessible mobile menu, breadcrumbs, editorial hero, category rail, product card/grid, supplier card, service steps, filter toolbar, inquiry form, consent control, footer, empty and feedback states. Tokens in src/styles.css.

## Accessibility
Target WCAG 2.2 AA. Visible focus, skip link, semantic headings, form labels, inline and summary errors, keyboard operability, accessible menu state, text alternatives, reduced-motion respect. Never convey state through color alone.

## Responsive behavior
Desktop max-width 1320px. At 1000px use compact header and menu. At 700px stack hero and detail layouts, use two product columns and one supplier column. At 390px controls wrap naturally. RTL uses logical spacing and Arabic document direction.

## Interaction states
Search and filters share URL state. Clear filters and empty state; load more resets after filtering. Inquiry validates before request, disables duplicate submissions, retains data on failure and confirms only after server success. Missing credentials is an honest service-unavailable response. Missing translations display an explicit English fallback.

## Content voice
Concise, knowledgeable, calm. Products are sourced, not purchased through this portal. No invented Best Seller labels. Demo supplier and product records are explicitly marked. Real source leads remain unpublished pending permission.

## Implementation constraints
React, TypeScript, Vite and build-time React server rendering for crawlable HTML. Client hydration adds filters and form interactions. Cloudflare Pages static output plus inquiry Function. Eight-language dictionary; source content in structured files. Test search, locale switching, product attribution, form outcomes and responsive/RTL layouts. Production indexing stays disabled for demonstration data.

## Open questions
- [ ] Operator: provide approved suppliers, actual product images, translations and brand rights before public marketing.
- [ ] Operator: provide domain, authorized contact details and Cloudflare/Resend/Turnstile configuration for live delivery.
- [ ] Operator: confirm privacy retention and target-market language priority before production.
