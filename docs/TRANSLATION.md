# Translation and language maintenance

The React site supports eight locale identifiers: `en`, `es`, `pt`, `fr`, `ar`, `de`, `ru`, and `it`. Their labels, writing directions and interface copy are maintained in `src/i18n.ts`. This implements the supplied brief’s proposed language set; it is not a verified ranking of Huidong export destinations.

## Dictionary contract

- `locales` is the complete ordered locale list. English is the default.
- `Locale` is derived from that list; `isLocale(value)` validates untrusted route segments.
- `languages[locale]` provides the native language name and `dir`. Arabic uses `rtl`; all other configured languages use `ltr`.
- `TranslationKey` is derived from the English dictionary. Each other dictionary implements `Record<TranslationKey, string>`, so TypeScript reports missing or unknown keys.
- `t(locale, key)` returns the translated string. It deliberately does not hide missing translations with an English fallback.

All eight dictionaries include the navigation, page introductions, product categories, procurement steps, form labels and states, preview notices, privacy text, error pages and accessibility labels. Manufacturer names, trademarks and model identifiers should remain unchanged across languages. Product-specific names and attributes belong in the content dataset rather than this shared interface dictionary.

## Routing and presentation

Use locale-prefixed routes and preserve the current content path when switching language. Set the document’s `lang` and `dir` attributes from the current locale. Prefer logical CSS properties (`margin-inline`, `padding-inline`, `text-align: start`) so Arabic layouts mirror correctly. Isolate mixed-direction identifiers, emails and model codes where necessary.

The Portuguese interface uses broadly understandable Brazilian Portuguese wording under the requested `pt` route. If the audience requires a specific regional variant, review terminology and update language metadata and SEO together. Do not introduce an extra locale silently.

English-only editorial articles should visibly display `englishFallback` when viewed from another language route, mark their article body `lang="en"` and keep navigation translated. Do not present an untranslated article body as a completed translation.

## Content review before public launch

The translations are implementation drafts, not certified commercial or legal translations. A footwear specialist should review material names, shoe-category terminology and sizing. A language reviewer should inspect typography, mobile line wrapping and Arabic punctuation in the running interface.

The demo copy explicitly labels illustrative manufacturers, products and brand stories. Replace those notices only after real records, imagery and display permissions have been verified. The shared narrative must not imply that every supplier has the same certifications, lead times or manufacturing capabilities.

Privacy copy intentionally discloses that the operating entity, privacy contact and retention period are not configured in this preview. Before production, the operator must supply these details, review the actual email provider and security services, and approve jurisdiction-appropriate notices. An inquiry is not a marketing subscription. The optional manufacturer-sharing consent must follow the actual backend sharing policy.

## Update workflow

1. Add or edit the English key and update all seven other dictionaries.
2. Preserve product facts, quantities, currencies, units, model codes and brand names.
3. Run the project TypeScript check to verify dictionary completeness.
4. Check that no translated value is empty and the locale count remains eight.
5. Open the affected page in English, a longer-text language and Arabic. Verify labels, errors, buttons and phone-width layout.
6. Rebuild static pages so their HTML, titles, descriptions and language links reflect the changes.

No external translation API, runtime network request or translation library is required.
