# Fastlink Technology website

**To put it online:** upload everything inside the `public` folder to your hosting. Nothing needs installing.

## What is where

| Path | What it is |
|---|---|
| `public/*.html` and page folders | The pages (HTML). Texts and prices are here |
| `public/js/main.js` | Form, menu, animations |
| `public/js/theme.js` | Dark/light look, runs before the page shows |
| `public/css/style.css` | Finished styling, made by Tailwind. Do not edit |
| `src/input.css` | Styling source. Edit this one |
| `tailwind.config.js` | Brand colours, fonts and screen sizes |
| `public/fonts`, `public/images` | Fonts, logo and router photos |

## Changing the styling

Needs [Node.js](https://nodejs.org).

    npm install
    npm run dev      # rebuilds while you edit
    npm run build    # final, small file before uploading

A text or price change needs no build. A new Tailwind class in the HTML does.

## Good to know

- A price appears on more than one page, and in the hidden search data (`application/ld+json`) at the top of those pages. Search all of `public` for the old price.
- The web address `https://fastlinktech.vercel.app` is written in the pages, `robots.txt` and `sitemap.xml`. Replace it everywhere when the final address is known.
- `max-lg:` and similar classes mean "this size and smaller". The sizes are in `tailwind.config.js`.
