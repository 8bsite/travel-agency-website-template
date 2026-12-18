# Free HTML travel agency website template with scroll animations and no libraries

This travel agency website template is a single page for a small group tour operator selling dated rail journeys: a three-stop route, four priced lines, a departures table showing seats left, a FAQ and an enquiry form, all in olive and cream with amber as the accent. The scroll motion is plain CSS, and no JavaScript library is involved.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/travel-agency-website-template/)** · **[Use this template](https://github.com/new?template_name=travel-agency-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/travel-agency-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/binario-tre/)**

<a href="https://8bsite.github.io/travel-agency-website-template/"><img src="previews/desktop.png" alt="Travel agency website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/travel-agency-website-template/"><img src="previews/phone.png" alt="Travel agency website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/travel-agency-website-template/"><img src="previews/scroll.gif" alt="Travel agency website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/travel-agency-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/travel-agency-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/travel-agency-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/travel-agency-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. This is a one-page site for <your tour or travel business: the journeys, stops and local hosts, price per person and what is included, departure dates with seats left, group size, office and how to book>. Replace the company, journeys, hosts, departures, prices and contacts first, then the photos. Keep every id, the gate script, the data-8b-section, data-8b-motion and data-8b-items attributes and four tickets; change both --len values with the words. Add no animation library. Never invent prices, dates, licences or contacts; ask me.
```

With Claude Code, Cursor or Codex, this travel agency website template gives the agent index.html and AGENTS.md; for Codex, the page on a [Codex template](https://8b.com/templates/for-codex/) shows how the CLI picks up AGENTS.md. In vibe coding, feed it the company, the four lines, the three hosts, the seven departures, prices and office details, then the photos and alt text. The agent leaves the ids, the selectors AGENTS.md lists and the data-8b-part, data-8b-motion and data-8b-section attributes alone, and asks you for dates, seats, terms and the licence line.

No agent? Click **[Use this template](https://github.com/new?template_name=travel-agency-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed bar: numbered badge and name, six links, Ask for a seat button and a menu button; a menu panel with seven links; hides on scroll down. The bar slides up out of sight once you have scrolled down about 24 px, and comes back when you scroll up or when keyboard focus lands in it; this keeps running with reduced motion.
- **Slow trains. Three stops.**: two screens: a full-bleed landscape under a two-line title, intro and buttons, then a carriage screen with a window photo and three facts. On load (CSS keyframes) the landscape settles and the title lines rise, then the photo drifts sideways and the sleeper bars run in loops; as the carriage screen rises the landscape narrows by clip path into the window photo while the title lines slide apart.
- **The Tuscan line**: a rail with a marker that travels past three stops, each stop opening from behind slats. On scroll a marker travels along the rail past three stops, across on wide screens and down the left edge on narrow ones, filling the rail behind it, and eight slats over each stop fall away as it arrives.
- **Four lines for 2027**: four ticket cards with photo, stops, description, price and a Dates button. The four tickets begin stacked at the centre of the top row and fan out to their places while you scroll; on narrow screens each ticket drops from the one above.
- **Who waits at each stop**: three hosts with a photo of their hands at work, name, role and a quote. The heading glides in from the left, and each host photo frame opens upward from its bottom edge while the image settles from a zoom, once on arrival.
- **A day on the line**: a sticky window that changes its view beside three timed entries, on a ground that turns from olive to brown to dark. The window stays sticky beside three entries; as you scroll, the amber rule under each entry draws across, the ground moves from olive to brown to near-black and the window wipes to the next photo.
- **Departures 2027**: a table of seven 2027 departures with seats left and price, under a band of sleeper bars. The band of sleeper bars above the table slides sideways with scroll and the heading glides in from the left.
- **One ticket covers it**: a ticket listing what is covered and a stub listing what is not. Six hole punches scale in one by one on the covered ticket, then the stub, which starts flush against its edge, swings away and tilts to its resting angle.
- **Before you book**: six questions as native details in two columns under a heading. The heading glides in; each question opens as a native details element and its plus turns into a cross.
- **Hire the whole carriage**: a photo of a long table with a crossed paper band and ribbon offering a private line. As the section arrives the cream paper band rotates into its tilt, the notched ribbon swings across it and the photo eases down from a zoom.
- **Ask for a seat**: office details and an enquiry form with line, month and number of travellers. The heading glides in and the carriage photo opens upward from its bottom edge.
- **Footer**: a band of sleeper bars, the large wordmark, three columns and a legal line with the Design: 8B credit. The sleeper bars above the large wordmark slide sideways with scroll.

## Design

![#465016](https://img.shields.io/badge/-%23465016-465016?style=flat-square) olive: page ground, nav bar, opening plate, route, hosts, what-is-included section, private hire and footer grounds, and the first ground of the day section  
![#e6dcbf](https://img.shields.io/badge/-%23e6dcbf-e6dcbf?style=flat-square) cream: body text on dark grounds, ticket and form surfaces, the filled part of the route rail, cream sleeper bars  
![#1d2209](https://img.shields.io/badge/-%231d2209-1d2209?style=flat-square) near-black: journeys and FAQ grounds, text on cream tickets, dark buttons, hard offset shadows, the last ground of the day section  
![#5f6834](https://img.shields.io/badge/-%235f6834-5f6834?style=flat-square) lighter olive: route rail, FAQ dividers, and sleeper bars  
![#4a2f14](https://img.shields.io/badge/-%234a2f14-4a2f14?style=flat-square) brown: carriage screen, departures and contact grounds, and the middle ground of the day section  
![#d49a3a](https://img.shields.io/badge/-%23d49a3a-d49a3a?style=flat-square) amber: filled buttons, window frames, the route marker, entry times in the day section, rules, focus outlines

**TikTok Sans**: display face: wide (140% stretch), uppercase, weight 800 headings, buttons, ticket prices and the footer wordmark. **Schibsted Grotesk**: body text at weight 400, subheads at 500, small uppercase labels at 700 (Google Fonts). A fixed bar over ten sections. The opening is two screens: a landscape under a two-line title in an olive plate, then a carriage screen with a rounded window photo and three facts. Below come a rail with three stops, four ticket cards in two columns, three hosts in staggered columns, a sticky window beside three timed entries, a departures table, a ticket with a stub, a two-column FAQ, a tilted private hire band and an enquiry form.

## Questions

**Does the enquiry form send emails or take bookings?**  
No. The form as delivered only validates the fields and displays a thank-you line; nothing leaves the page. Before publishing, send its data to your booking system or to Formspree or Netlify Forms. The seats-left column in the departures table is plain text too, so edit it by hand.

**What has to stay when I change the text?**  
Leave alone every id, the gate script, the class names AGENTS.md lists and the data-8b-part, data-8b-motion, data-8b-section and data-8b-items attributes. The two --len values count the characters of the longer title line and the wordmark. The CSS times exactly four tickets, three stops and six ticket holes; departure rows may be added to a table that stays a real table.

**What do I see in older browsers, when motion is reduced, or when JavaScript is off?**  
Lacking CSS scroll-driven animations (older browsers), or if reduced motion is on, the scroll motion of this [animated website](https://8b.com/templates/animated/) for a tour operator and smooth wheel stop, and the route, tickets and departures appear laid out, the day window on its first photo. Older browsers keep the opening load-in and loops, and the nav hides on scroll. With JavaScript off, the narrow-screen menu button opens nothing.

## Is it the right base?

Choose it for dated departures at a price per person; there is no booking engine in it. For a product with a model range and a test ride, the [electric moped](https://8b.com/templates/arco/) template suits better. Its motion is CSS, with no library and nothing fetched from a CDN, and the page weighs about 25 KB gzipped, all in one file. The GSAP variant costs 70 KB and three more requests. The opening is its weakest point: a full-screen layer gets clipped on every scroll update.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/travel-agency-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 102 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 113+ (it uses color-mix(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 85 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
