# Naveen Kumar & Anusha — Wedding Invitation

A responsive, static wedding invitation built with React, Vite, Framer Motion, and Lucide.

## Personalize the invitation

Edit [`src/data/weddingData.js`](./src/data/weddingData.js) to update the couple, wedding details, event dates and times, venue, messages, and gallery image paths. The centralized `venue.mapUrl` is used by the Venue section and event details.

`wedding.dateTimeLocal` drives the countdown and client-generated calendar event using local time.

The photo gallery currently uses abstract placeholders, not couple photos. Add real photos in `public/images/` and update `gallery` paths in `weddingData.js`. The couple portrait uses the built-in `public/images/couple-placeholder.svg` illustration and can be replaced by updating `couple.image`.

The Add to Calendar button creates an `.ics` file in the browser. Share Invitation uses Web Share where supported and otherwise copies the invitation link.

Edit the color variables in [`src/styles/variables.css`](./src/styles/variables.css) to change the palette. Responsive layout and component styles are in `src/styles/`.

## Run locally

Install dependencies once with `npm install`, then start the development server:

```sh
npm run dev
```

Create and locally preview a production build:

```sh
npm run build
npm run preview
```

## Deploy to Netlify

Create a new Netlify site from this project directory (or connect its Git repository) and use:

- Build command: `npm run build`
- Publish directory: `dist`

No backend or environment variables are required.
