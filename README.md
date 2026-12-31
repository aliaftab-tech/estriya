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

## Phase 2 — The approach

Reference review used ten evenly spaced frames each from four public Vide Infra clips on Awwwards. The [chapter transition](https://www.awwwards.com/inspiration/transitions-pyzhevsky) carries one photograph through a change in scale. The [courtyard](https://www.awwwards.com/inspiration/gallery-pyzhevsky-2) alternates full-width views with offset photography. The [amenities gallery](https://www.awwwards.com/inspiration/gallery-pyzhevsky-1) opens rectangular panels at different times. The [apartments sequence](https://www.awwwards.com/inspiration/gallery-pyzhevsky) lets the lettering leave while the interior remains visible. These observations informed an original sequence with generated lake and courtyard images. Reference footage is excluded from the build.

In journey.js, a native sticky stage holds the composition. ScrollTrigger maps scroll distance to 100 timeline units. The lake expands during units 1–37, its title enters at 24 and leaves from 49, the three courtyard masks start at 52, 58 and 63, and Arrival starts at 74. Scroll up to reverse the sequence. These are Estriya timings. CSS shortens the journey on mobile. Reduced motion and short landscape screens show a still instead.

For regression testing, check the first visit, scroll back, then skip directly to architecture. At 0%, 46%, 99% and 0% of the sticky range, expect respectively neither animated heading, Lake Como, Arrival, then neither. Toggle reduced motion and verify the sticky sequence collapses. Test the navigation links, floor plan selection and enquiry draft after changes.

## Estate interaction

[Published interaction reference](https://www.awwwards.com/inspiration/interactive-3d-map-pyzhevsky). The recording shows a change in viewing angle and a right-hand story panel. The implementation uses an independent orthographic Canvas projection, procedural concept buildings and four keyboard-accessible locations. The site plan does not represent surveyed geography. Drag horizontally to orbit, or use the rotation and zoom controls. Escape closes location details.

Set VITE_SALES_EMAIL and VITE_WHATSAPP (international number) to approved public values before building. The form creates a local draft and has no submission endpoint.

## Phase 4 — Apartment selection

The project domain returned HTTP 403. The [Awwwards case](https://www.awwwards.com/sites/pyzhevsky) and its [apartments recording](https://www.awwwards.com/inspiration/gallery-pyzhevsky) show a persistent apartment shortcut, a widely spaced title, paired area figures and a change of interior through a rectangular mask. The [details recording](https://www.awwwards.com/inspiration/details-view-pyzhevsky) pairs photography with a contrasting information column. The [1000M floor plan page](https://www.1000mchicago.com/floor-plans/) organizes its description by bedroom count. These are visual and navigation references. The live Pyzhevsky selector behavior and underlying code could not be verified.

Estriya keeps the apartment shortcut on the opening screen and in navigation. Scroll through Interiors to reveal 88–231 m². The selector uses an original generated elevation. CSS perspective separates four independently selectable textured levels and rotates them together. This illustrative model has no surveyed dimensions or rear elevation. Drag horizontally or use the turn buttons. Filter by bedroom count, save units, compare dimensions and open a schematic plan. Saved IDs use localStorage when available. Only a browser-local draft is created. Replace the sample inventory, facade and schematic plans before marketing real units.

The filter and floor state live in finder.js. Unit numbers 101–102, 201–202, 301–302 and 401 are examples. The earlier estate overview is a separate neighbourhood illustration. All images depict concepts.

## Phase 5 — Cinematic scroll

The supplied 86.6-second recording informed these scene changes. The opening (0–7 seconds) uses a portrait at the left third with the wordmark crossing its top edge. A separate moving mask reveals the exterior so camera scale can change independently of the reveal width. The three adjoining architectural crops around 13 seconds informed the entrance to the lake sequence. The courtyard around 40 seconds informed the edge-to-edge photography and ivory copy rail. The interior sequence around 46–54 seconds uses a moving horizontal seam. The incoming terrace moves up inside a clipped layer with an opposing image offset. The landscape inset and lettering near 73 seconds inspired the Lakeside chapter.

The recording is a visual reference. All chapter timings in the browser depend on native scroll distance. The portrait loop runs independently and pauses beyond the opening. The stills are local WebP renders. The site uses neither the recording nor the reference project's media.

For QA, scroll slowly and then reverse across each seam. Test the Architecture and Life at Estriya menu links on narrow and wide screens. The text should be visible after scrolling settles. When editing panorama duration, adjust the matching scroll margins in cinema.css. Reduced motion keeps the content and manual controls while removing the scroll timelines.

## Phase 6 — Motion and closing sequence

[Lenis](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger) runs from the GSAP ticker. The wheel multiplier is 0.67 and interpolation is 0.068. A 500 CSS pixel wheel gesture settles at 335 pixels away from the boundaries. Touch retains native inertia. Modal dialogs suspend page motion. Reduced motion bypasses Lenis and scroll timelines. The [ScrollTrigger scrub setting](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) delays the visual layers slightly behind the scroll position.

The reference recording around 44–53 seconds informed the interior wipes and expandable material descriptions. The final 76–86 seconds informed a parking panorama, four editorial columns and the ivory footer rising over the cars. The photography and property descriptions are illustrative. Check menu destinations, reverse motion, independently scrolling dialogs, the material summaries and the footer link after timing changes.
