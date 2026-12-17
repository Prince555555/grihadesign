# Griha Design & Construction — Website

Single-page site built with React, Vite and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev          # development
npm run build        # production build → dist/
```

## Adding projects (file-system database)

```
src/projects/
  commercial/  modern/  mixed-residential/  classical/  interior-design/
src/ongoing/                      ← the "Ongoing Projects" section
```

**One photo = one project:** drop `karanjit-complex.jpg` into a category folder.
**Several photos = one project:** make a sub-folder and put the photos inside, e.g.
`src/projects/interior-design/luxury-residence-interior/01-living.jpg, 02-bar.jpg …`
(the first photo by name is the cover; the card shows a photo count; clicking opens them all).

Then run `npm run images` (converts .jpg/.png to optimised .webp at any depth, and removes the originals —
keep your own backups). Done — no code to edit. The file / folder name becomes the title
(`luxury-residence-interior` → "Luxury Residence Interior"). Prefix with numbers to control order.

- **Selected Work** and **Ongoing Projects** both show 3 cards on desktop, 2 on tablet, 1 on mobile; extra projects slide.
- **Ongoing Projects:** until you add your own to `src/ongoing/`, it shows the three ongoing sites from the old website (hotlinked).
  As soon as `src/ongoing/` has any image, only your files are used.
- New category? Create a folder; add a label/blurb in `CATEGORY_META` in `src/lib/projects.js` (optional).

## Contact form

Enquiries are emailed to **grihadesign.info@gmail.com** via [Web3Forms](https://web3forms.com) (free, no server).

1. Go to web3forms.com, enter `grihadesign.info@gmail.com` — an access key is emailed to you.
2. Locally: copy `.env.example` to `.env` and paste the key after `VITE_WEB3FORMS_KEY=`.
3. On Vercel/Netlify: add the same `VITE_WEB3FORMS_KEY` under Environment Variables, then redeploy.
   (The key is baked in at build time, so rebuild after changing it.)

Until a key is set, the form falls back to opening the visitor's email app with the message pre-filled.

## Deploying

- **Vercel / Netlify:** `vercel.json` and `netlify.toml` are included (single-page-app rewrites set up).
- **cPanel / shared hosting:** run `npm run build`, upload the *contents* of `dist/` to `public_html`, and add an
  `.htaccess` so refreshing `/work/classical` doesn't 404:

  ```
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
  ```

## Brand

All colours come from the logo: blue `#243F99`, orange `#DF7E31`, plus shades/tints of the blue.
Tokens live at the top of `src/index.css`.
