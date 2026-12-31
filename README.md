# SEA Primary and Higher Secondary School

Affiliated to Karnataka State Board

The school website runs on Next.js App Router with React, TypeScript, Tailwind CSS, Motion for React, Lucide React and Next Image. The Node entry point uses the Next request handler and checks hostnames before serving requests.

## Running the site

Use Node.js 22.14 or newer. The project was tested with Node.js 24. On a fresh checkout, copy .env.example to .env. The real .env is ignored by Git. Set PORT, BIND_ADDRESS and ALLOWED_HOSTS there. The host list accepts comma-separated hostnames without schemes or ports.

```sh
npm install
npm run build
npm start
```

Keep the production server running and use a second terminal to run `npm test` and `npm audit`. The built-in checks use the configured port, test each configured hostname and a rejected hostname, follow the sitemap, check canonical links, headings, Open Graph images, unique descriptions, navigation targets, redirects and local image metadata. For development, stop the production server and run `npm run dev`.

## Hosting and integrations

- Use HTTPS at the public reverse proxy. Preserve the public Host header and include each public hostname in ALLOWED_HOSTS. Read the upstream port from .env. Apply request throttling to the enquiry endpoints at the proxy.
- Keep the existing school mail handler available over HTTPS. FORM_ORIGIN selects the upstream host for the original /mail.php actions country and pagecontact. If the new server replaces seaschool.edu.in, route /mail.php to the existing PHP service or set FORM_ORIGIN to its separate origin. The Node service forwards the original field names, checks the returned status and stores no form database.
- The browser tests used simulated form responses. Confirm real mail delivery with the school before cutover.
- Preserve the 21 magazine PDFs under /pdf/ on seaschool.edu.in. Videos use the school's YouTube embeds. The contact map uses the school's Google Maps location. WhatsApp opens the published office number. The old site had no working targets for the other social, login, FAQ or payment labels.
- Canonical and Open Graph URLs, sitemap and robots use the official domain. Change the origin in src/lib/identity.ts if the canonical public domain changes.

## Content and maintenance

The institutional information, imagery, news, awards and testimonials come from https://seaschool.edu.in/ and its public archive. The newer homepage intake notice for 2027–28 was used where the older procedure page differed. Calendar entries are labelled as an archive. The site uses the official crest paired with the complete school name. It uses genuine school photography throughout.

- src/app contains the homepage, shared layout, responsive styles, metadata routes and the static route for inner pages.
- src/components contains shared site sections, galleries, staff and article templates, and interactive controls.
- src/lib/identity.ts holds contact details, navigation and site identity. src/lib/content.ts builds the page index and metadata.
- src/lib/catalog.json, src/lib/learning.json and src/school.json hold the school content. The archive is a snapshot. Preserve existing news URLs when updating it. For articles without a legacy link, keep the original array order or assign the existing news-N.html address explicitly before reordering.
- public/media contains WebP files referenced by numeric ID. The site self-hosts DM Sans, Newsreader, Lato and Montserrat with licences in public.
- The original school paths are preserved, including case-sensitive names. Old results paths redirect to the relevant academic year. Rebuild after content changes.


## Updating the header

- Edit `src/lib/announcements.json` to change the marquee. Each item has a title and a destination slug without the .html extension. Items are displayed in array order. Use a unique destination for each item. SchoolBrandHeader passes the array to NewsMarquee, so a future CMS can supply the same fields on the server. An empty list hides the strip.
- The group order and links live in `src/lib/identity.ts`. The navigation model in `src/lib/navigation.ts` includes direct links, leadership profiles and archive links grouped by the years in the school data. Changes to the school archive update those menus during the build.
- `public/crest.png` is the supplied original PNG. The header and footer use Next Image to serve proportional display sizes. The header uses the published navigation colour #202C45. The marquee scrolls away, leaving a sticky 72-pixel identity bar. The three contact shortcuts move into the full-screen menu below the desktop breakpoint.
- Test after a rebuild. Use the Menu button to open the panel, select a section, then press Escape to return to the button. Reduced-motion mode leaves the announcement list available for manual scrolling.
