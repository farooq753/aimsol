# AIM Solution

Static multi-page corporate website for AIM Solution, written in HTML, CSS, and JavaScript.

## Open the site

The pages use relative links, so the site can be opened directly from the files:

1. Open `index.html` in a browser.
2. Use the navigation to move through the other pages.
3. Open `404.html` directly to view the not-found page.

A local static server also works:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080/index.html](http://localhost:8080/index.html).

Opening `404.html` is the reliable way to view the not-found page. A generic static server does not automatically send unknown addresses to `404.html`.

## Pages

- `index.html` — Home
- `about/index.html` — About Us
- `services/index.html` — Services
- `services/atm-maintenance/index.html` — ATM Maintenance
- `services/atm-sales-supply/index.html` — ATM Sales & Supply
- `services/atm-site-renovation/index.html` — ATM Site Renovation
- `services/cash-handling-machines/index.html` — Cash Handling Machines
- `services/mobile-assembling-unit/index.html` — Mobile Assembling Unit, a labeled forthcoming placeholder
- `industries/index.html` — Industries
- `projects/index.html` — Projects
- `projects/placeholder-atm-installation/index.html`
- `projects/placeholder-atm-maintenance/index.html`
- `projects/placeholder-atm-booth-renovation/index.html`
- `projects/placeholder-banking-site-development/index.html`
- `projects/placeholder-cash-handling-installation/index.html`
- `expertise/index.html` — Our Expertise
- `contact/index.html` — Contact Us
- `request-a-quote/index.html` — Request a Quote
- `404.html` — Page not found

Shared files are `css/styles.css`, `js/site.js`, `images/`, and `favicon.ico`.

`tools/build_static.py` regenerates the HTML pages. The committed HTML is the website and does not need a build step to open.

## Notes

- Contact email, phone, address, map location, and social profiles are labeled placeholders until real details are supplied.
- Project pages are placeholders and are marked `noindex`.
- Photography is illustrative and is not presented as completed AIM Solution projects.
- Contact and quote forms validate in the browser. No mailbox is connected, so a successful check confirms the details on the page and does not send the message to a real inbox.
- Mobile Assembling Unit is listed as a service page. Its service details have not been supplied yet.
