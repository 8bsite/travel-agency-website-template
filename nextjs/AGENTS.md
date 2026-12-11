# AGENTS.md: travel agency website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a small group tour operator that sells fixed-date journeys with local hosts. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animations plus a small motion kit. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-off` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavMenu.tsx`: `#nav`, `#nav-panel`, the `is-hidden` class (CSS)
  - `components/ui/OpeningSection.tsx`: `.op__band`, the `is-view-off` and `is-band-off` classes (CSS)
  - `components/ui/ContactForm.tsx`: the `data-sent` text of `.ct__status`
  - `lib/motion/scenes.js`: opening `.op__view` `.op__photo` `.op__still` `.op__two`; route `.rt__stops` `.rt__stop` `.rt__line` `.rt__marker`; journeys `.jr__table` `.jr__ticket`; included `.in__main` `.in__stub`; private `.pv__band` `.pv__ribbon`
- `style={{ '--len': '12' }}` on the h1 and `'11'` on the footer wordmark = characters in the longer title line ("Slow trains." and "Three stops." are 12 each) and in "Binario Tre"; update them when the words change, or the type overflows or leaves gaps.
- The opening photo exists twice, once full-bleed and once in the carriage window; the opening scene clips the full-bleed layer to the window photo's moving box, so change both images together and keep the window photo's box and rounded corners in the CSS.
- Counts the CSS times by position: three stops on the route (each gets eight slats; the stop grid is also three columns, so a fourth stop wraps under the rail), exactly four journey tickets, three entries and three window photos in the day section, and the first six holes on the included ticket. Another count needs new CSS rules. The day ground runs from `--color-1` through `--color-5` to `--color-3`.
- The departures table is a real table with header cells and a visually hidden caption; keep that markup when adding rows.
- Colours and fonts are variables in `styles/` (the tokens file): `--color-1` #465016 (olive: page ground, nav bar, opening plate, route, hosts, what-is-included, private hire and footer grounds, first ground of the day section), `--color-2` #e6dcbf (cream: body text on dark grounds, ticket and form surfaces, filled part of the route rail, cream sleeper bars), `--color-3` #1d2209 (near-black: journeys and FAQ grounds, text on cream tickets, dark buttons, hard offset shadows, last ground of the day section), `--color-4` #5f6834 (lighter olive: route rail, FAQ dividers, sleeper bars), `--color-5` #4a2f14 (brown: carriage screen, departures and contact grounds, middle ground of the day section), `--color-6` #d49a3a (amber: filled buttons, window frames, the route marker, entry times, rules, focus outlines). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Ask for a seat button in the nav (`components/ui/NavMenu.tsx`), the link in the first screen and the Contact link in the menu: now `#contact`; owner's target: the booking or enquiry page, or keep `#contact` once the form is connected.
- See the 2027 lines button in the first screen (`Opening.tsx`): now `#journeys`; owner's target: keep, or the full tour catalogue.
- Dates buttons on the four journey tickets (`Journeys.tsx`): now `#departures`; owner's target: the journey's own page or booking page.
- Reserve links in the departures table (`Departures.tsx`, seven rows): now `#contact`; owner's target: a booking link per departure.
- Plan a private line button (`Private.tsx`): now `#contact`; owner's target: the group enquiry page.
- Booking terms link in the footer (`Footer.tsx`): now `#faq`; owner's target: the booking terms page.
- The enquiry form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `line`, `month`, `travellers`, `message`) sends nothing: it checks the fields and shows a thank-you line. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms) or booking system inside `submit()`, or delete the form.
- The name Binario Tre (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (16, Unsplash: opening 1, route 3, journeys 4, hosts 3, day 3, private 1, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Company: "Binario Tre Viaggi S.r.l.", Florence, "Licensed tour operator, Regione Toscana" and a VAT number (footer).
- Journeys: four lines for 2027 with their towns, studios and per-person prices from €2,390 to €2,720 (journeys, departures, included).
- Itinerary details: stop times, the 1890 mill, forty thousand swatches, a jeep to the quarry, twenty pairs of shoes a year (opening, route, hosts).
- Hosts: Elena Mati, Marco Bertozzi and Giulia Ferro with roles, towns and quotes; photos show hands only.
- Group and format: twelve seats, one host, three studios, a Monday to Friday programme from Florence, regional trains, four nights.
- Departures: seven dates in 2027 with seats left out of twelve.
- Price terms: single room +€340, a 20% deposit, the balance sixty days before departure, a full refund on cancellation until then, groups of eight or more on their own dates.
- What is covered: trains, rooms, studio mornings, eight meals with wine (four lunches, four dinners), luggage by van; what is not: getting to Florence, insurance, two free evenings.
- Daily programme: 07:52 platform three, 10:00 studio, 20:30 dinner, three hours at the bench, a trattoria known for twenty years.
- FAQ promises: walks under five kilometres a day, one case each, about half of travellers come alone, no pairing of strangers, a minibus on call for strike days, two of three studios step-free.
- Private hire: eight to twenty people on chosen dates.
- Office: address, hours Monday to Friday, phone and email, and "We answer within one working day" (contact, footer).

## Known limits
- Without JavaScript the menu button cannot open the panel (on wide screens the nav links are visible), the enquiry form reloads the page instead of showing the thank-you line, and the day section shows only its first photo.
- The enquiry form sends nothing: connect a form service or your booking system before publishing.
- The opening clips a full-screen layer on every scroll update to land on the window photo; it is the heaviest effect on the page.
- Without scroll-driven animation support (Firefox today) the page shows its finished layout: the tickets in place, the stops open, the day section olive on its first photo; only the opening load-in, the landscape drift and the sleeper-bar loop still play. With reduced motion on, nothing moves on its own; the nav still hides on scroll down.
- The seats-left column is plain text; it does not update from a booking system.
- The opening photo is one 1600 px wide image with no srcset, used for both the full-bleed layer and the window, so phones load the large file.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Binario Tre left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` #465016, `neutral` or `surface` or `on-primary` #e6dcbf, `on-surface` or `night` #1d2209, `secondary` or `olive-light` #5f6834, `brown` #4a2f14, `tertiary` or `accent-amber` #d49a3a. Fonts: `font-tiktok-sans`, `font-schibsted-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface` (inside: `.m-surface__body`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
