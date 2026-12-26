# Evertrail animated footer

React 19, Tailwind CSS 4, GSAP. Built from the Figma file "Recall-rough", page "footer".

    npm install
    npm run dev

## Use it in your site

Copy `src/components`, `src/hooks`, `src/lib`, `src/content` and `src/assets`, plus the font, token and scene rules from `src/index.css`. Then:

    import EvertrailFooter from "./components/footer/EvertrailFooter";

    <EvertrailFooter defaultTheme="day" onThemeChange={(theme) => {}} />

Two layouts:

- `<EvertrailFooter />` follows the Figma frame (1024px tall at 1440px wide).
- `<EvertrailFooter fit="screen" />` always fits one screen. Sizes ease down with the window height in `src/lib/fitToScreen.js`; its text layout is `components/footer/FooterContentCompact.jsx`.

`npm run dev` shows the one-screen version. Run `VITE_FIT=figma npm run dev` for the other.

It uses Vite's `import.meta.glob` in `src/lib/scene.js`. In Next.js or webpack, replace that one line with your own image map.

## Set before launch

`src/content/footer.config.js` holds all copy and links. The Figma file has no destinations, so page links are `#anchors` and the social icons open each network's home page. Put your real routes and profiles there.

## Where things are

| Part | File |
| --- | --- |
| Text, links, contact | `components/footer/FooterContent.jsx` |
| Day/night timeline | `hooks/useThemeTransition.js` |
| Train movement, wheels, click | `components/scene/Train.jsx`, `TrainArt.jsx` |
| Smoke and steam (only on click) | `lib/steam.js` |
| Whistle and engine sound | `lib/steamAudio.js`, `assets/audio` |
| Clouds, birds, stars, sun/moon, land | `components/scene/*` |
| Train speed, phone crop | `lib/scene.js` |
| Layer positions | `assets/scene.json` |

## Artwork

Both Figma illustrations are single flattened images. The layers in `assets/art` were cut out of them. The hills and field hidden behind the train were rebuilt from the visible parts of the same paintings.

## Sound

Both MP3s were synthesized for this project, so there is no licence to clear. To use recordings, replace `whistle.mp3` and `engine.mp3` with files of the same names.

## Font

Switzer Light, Regular and Medium (Indian Type Foundry, via Fontshare). Check its licence covers your use.
