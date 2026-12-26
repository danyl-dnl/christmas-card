# Christmas Card Maker

A frontend-only Christmas greeting card maker built with React, Vite and plain CSS.

## Features

- Classic Red, Snowy Blue and Forest Green templates
- Background and text colour pickers that reset when a template is selected
- Editable recipient, greeting and sender
- Toggleable tree, stars, snowflakes, Santa and gifts
- CSS falling snow and an instant, responsive card preview
- High resolution PNG downloads of the card using html-to-image
- Five ready-made greetings that remain editable
- Elegant, handwritten and modern card fonts

Use **Download Card** to save the current preview as a PNG. Choose a greeting or font in the card settings to update the preview immediately.

## Run locally

Install Node.js 20.19+ or 22.12+, then run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Production build

```sh
npm run build
npm run preview
```

The build is written to `dist/`. The preview command serves that build locally.
