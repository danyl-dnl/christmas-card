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

## Illustration credits

The card illustrations are by [OpenMoji](https://openmoji.org/) and are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
The original PNGs are included without modification and displayed at different sizes in the card scene.

| Illustration | Source |
| --- | --- |
| Christmas tree | [1F384](https://github.com/hfg-gmuend/openmoji/blob/master/color/618x618/1F384.png) |
| Santa | [1F385](https://github.com/hfg-gmuend/openmoji/blob/master/color/618x618/1F385.png) |
| Gift | [1F381](https://github.com/hfg-gmuend/openmoji/blob/master/color/618x618/1F381.png) |
| Star | [2B50](https://github.com/hfg-gmuend/openmoji/blob/master/color/618x618/2B50.png) |
| Snowflake | [2744](https://github.com/hfg-gmuend/openmoji/blob/master/color/618x618/2744.png) |
