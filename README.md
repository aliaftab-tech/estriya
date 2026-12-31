# Estriya

Single-property concept for Lake Como. The architecture, location, amenities, sizes and schematic plans are illustrative. Images are AI-generated. Replace with approved marketing material before launch. The enquiry panel creates a local draft only. No client data is stored or submitted.

Run with Node 22.12+ and `npm ci`, then `npm run dev`. Use `npm run build` for a root-hosted static site and `npm run preview` to inspect it.

## Design and implementation notes

1. [Pyzhevsky](https://www.awwwards.com/sites/pyzhevsky) pairs small navigation with large chapter titles and a change of photographic scale. Estriya uses a full-width opening view, a custom arched mark, then paired copy and architectural details. [Mandarin Oriental Residences](https://www.mandarinoriental.com/en/residences) informed the direct enquiry path.
2. [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) ties restrained image movement to native scrolling. Reduced motion skips parallax and animated entrances. The [WAI carousel pattern](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/) informed named controls and manual slide changes.
3. [Native dialogs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) support keyboard dismissal. Plan enquiries carry the selected residence into the draft.
4. [LCP guidance](https://web.dev/articles/optimize-lcp) informed early hero discovery, high fetch priority, compressed WebP and locally bundled type. Check [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) again after photography changes.

## Release checks

Test gallery arrows, touch and keyboard, navigation, each plan and draft creation. Check reduced motion, real devices and field performance before going live. Connect an approved sales destination with validation and privacy disclosures before accepting enquiries.
